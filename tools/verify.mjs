/**
 * dsh-snowpalacetheme — offline verifier (no browser needed).
 *
 * Runs the GENERATED browser bundle (lib/client.js) inside a minimal fake
 * DOM + fake cordis context, then exercises the real code paths of the two
 * features this plugin ships — the Snow Palace starter palettes and the global font:
 *
 *   - boot: the html gate attribute and the resident stylesheet;
 *   - the generated CSS: both layers, the !important enforcement, the
 *     excluded subtrees and the "JetBrains Maple Mono" → "Maple Mono" stack;
 *   - minimal surface: the bundle injects exactly one <style>, its only
 *     declarations are font families, and no shell component CSS, shadow,
 *     gradient, blur or material rule exists anywhere in the artifact;
 *   - the plugin settings panel's inject face: set/get/subscribe, snapshot stability,
 *     persistence to localStorage, debounced host-state PUT;
 *   - hydration from the host state file when localStorage is empty;
 *   - the glass/glow residue migration for a session the old build touched;
 *   - rendering the plugin settings panel (fake hooks) only for its bundle;
 *   - locale dictionaries (zh/en key parity, font keys present);
 *   - the host half's durable state route round-trip (temp DSH_HOME),
 *     including the write-side drop of legacy glass blocks;
 *   - `node scripts/gen-themes.mjs` idempotence + `node --check`.
 *
 * Usage: node tools/verify.mjs
 */
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import vm from 'node:vm'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const clientPath = join(root, 'lib', 'client.js')
const templatePath = join(root, 'lib', 'client.tpl.js')

const failures = []
const report = (label, ok, detail = '') => {
  if (!ok) failures.push(label)
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail === '' ? '' : ` — ${detail}`}`)
}

/* ------------------------------ fake DOM ------------------------------ */

function makeStorage() {
  const map = new Map()
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
    clear: () => map.clear(),
    get size() {
      return map.size
    },
  }
}

/**
 * Canvas stand-in used by the fake DOM: metrics depend on the requested
 * family, so the plugin's local-installation probe can be exercised offline.
 * The simulated machine registers the merged JetBrains build and the Windows
 * Maple Mono package name, but NOT the bare "Maple Mono" family.
 */
const FAKE_INSTALLED_FAMILIES = ['JetBrains Maple Mono', 'Maple Mono Normal NF CN']
const FAKE_GENERIC_WIDTH = { monospace: 864, serif: 1131.32, 'sans-serif': 1070.14 }
const FAKE_INSTALLED_WIDTH = 1036.8

function makeCanvasContext() {
  const context = {
    font: '10px monospace',
    measureText() {
      const quoted = /"([^"]+)"/.exec(this.font)
      const generic = (/\b(monospace|serif|sans-serif)\b/.exec(this.font) ?? [])[1] ?? 'monospace'
      const installed = quoted !== null && FAKE_INSTALLED_FAMILIES.includes(quoted[1])
      return { width: installed ? FAKE_INSTALLED_WIDTH : FAKE_GENERIC_WIDTH[generic] }
    },
  }
  return context
}

/** Split a stylesheet's text into rule-shaped entries (backs .cssRules.length). */
function splitCssRules(css) {
  return String(css)
    .split('}')
    .map((chunk) => chunk.trim())
    .filter((chunk) => chunk !== '')
    .map((chunk) => ({ cssText: `${chunk}}` }))
}

function makeElement(tag) {
  const declarations = new Map()
  const element = {
    tagName: String(tag).toUpperCase(),
    children: [],
    attributes: {},
    dataset: {},
    // CSSStyleDeclaration stand-in: the font layer writes the shell's family
    // tokens on :root through this and reads them back on teardown.
    style: {
      setProperty(name, value, priority = '') {
        declarations.set(name, { value: String(value), priority: String(priority) })
      },
      removeProperty(name) {
        declarations.delete(name)
        return ''
      },
      getPropertyValue(name) {
        return declarations.has(name) ? declarations.get(name).value : ''
      },
      getPropertyPriority(name) {
        return declarations.has(name) ? declarations.get(name).priority : ''
      },
    },
    // A <style> element's parsed sheet. A refused inline style (style-src
    // without 'unsafe-inline') leaves it null — exactly how the Desktop
    // window's refusal of the old element-only implementation would look.
    sheet: null,
    shadowRoot: null,
    textContent: '',
    id: '',
    isConnected: true,
    parentNode: null,
    setAttribute(name, value) {
      this.attributes[name] = value
    },
    getAttribute(name) {
      return Object.hasOwn(this.attributes, name) ? this.attributes[name] : null
    },
    hasAttribute(name) {
      return Object.hasOwn(this.attributes, name)
    },
    removeAttribute(name) {
      delete this.attributes[name]
    },
    toggleAttribute(name, on) {
      if (on) this.attributes[name] = ''
      else delete this.attributes[name]
    },
    appendChild(child) {
      this.children.push(child)
      child.parentNode = this
      return child
    },
    remove() {
      this.removed = true
      if (this.parentNode !== null) {
        this.parentNode.children = this.parentNode.children.filter((item) => item !== this)
      }
    },
    querySelector() {
      return null
    },
    querySelectorAll() {
      return []
    },
    addEventListener() {},
    blur() {},
    getContext(kind) {
      return kind === '2d' ? makeCanvasContext() : null
    },
  }
  return element
}

/** A React-element-shaped tree node (the jsx runtime stub). */
const jsx = (type, props) => ({ type, props: props ?? {} })
const jsxRuntime = { jsx, jsxs: jsx, Fragment: Symbol('Fragment') }

/** react stub: hooks run eagerly, so a component function can be called once. */
function makeReact() {
  return {
    useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
    useMemo: (factory) => factory(),
    useEffect: () => {},
    useRef: (initial) => ({ current: initial }),
    useCallback: (fn) => fn,
    useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot(),
    createElement: (type, props, ...children) => jsx(type, { ...(props ?? {}), children }),
    Fragment: Symbol('Fragment'),
  }
}

/**
 * Load the generated bundle and return { exports, dom, env }.
 * @param options.localStorageSeed - entries pre-seeded into localStorage.
 * @param options.rootAttributes - attributes pre-set on <html>.
 * @param options.fetchImpl - fetch stub.
 */
function loadBundle(options = {}) {
  const source = readFileSync(clientPath, 'utf8')
  const head = makeElement('head')
  const documentElement = makeElement('html')
  for (const [name, value] of Object.entries(options.rootAttributes ?? {})) documentElement.setAttribute(name, value)
  const body = makeElement('body')
  body.hasAttribute = (name) => name === 'data-ds-dark-theme'
  const storage = makeStorage()
  for (const [key, value] of Object.entries(options.localStorageSeed ?? {})) storage.setItem(key, value)

  const timers = []
  const requests = []
  const dom = { head, documentElement, body, storage, timers, requests }

  const refuseStyles = options.refuseStyleElements === true
  const createElement = (tag) => {
    const element = makeElement(tag)
    if (element.tagName === 'STYLE') {
      Object.defineProperty(element, 'sheet', {
        configurable: true,
        get: () => (refuseStyles ? null : { cssRules: splitCssRules(element.textContent) }),
      })
    }
    return element
  }
  const findById = (id) => {
    const walk = (node) => {
      for (const child of node.children) {
        if (child.id === id) return child
        const found = walk(child)
        if (found !== null) return found
      }
      return null
    }
    return walk(documentElement) ?? walk(head) ?? walk(body)
  }

  const document = {
    documentElement,
    head,
    body,
    createElement,
    adoptedStyleSheets: [],
    styleSheets: [],
    getElementById: findById,
    querySelector: (selector) => (selector === 'body' ? body : null),
    querySelectorAll: () => [],
    addEventListener() {},
  }

  const observers = []
  class MutationObserver {
    constructor(callback) {
      this.callback = callback
      this.observed = []
      observers.push(this)
    }
    observe(target, options) {
      this.observed.push({ target, options })
    }
    disconnect() {
      this.disconnected = true
    }
  }

  let nextTimerId = 1
  /** Custom properties a <style> element actually applied to the document. */
  const appliedCustomProperties = new Map()
  const appendToHead = head.appendChild.bind(head)
  head.appendChild = (child) => {
    const result = appendToHead(child)
    // A style element whose sheet is null was refused (style-src without
    // 'unsafe-inline'): its declarations never reach the document.
    if (child.tagName === 'STYLE' && child.sheet !== null) {
      for (const match of String(child.textContent).matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g)) appliedCustomProperties.set(match[1], match[2].trim())
    }
    return result
  }
  /** Constructable stylesheets, as the browser exposes them (CSSOM, no style-src). */
  class CSSStyleSheet {
    constructor() {
      this.cssText = ''
      this.cssRules = []
    }
    replaceSync(css) {
      this.cssText = String(css)
      this.cssRules = splitCssRules(this.cssText)
    }
  }
  const getComputedStyle = (node) => ({
    fontFamily: (node?.style?.getPropertyValue('font-family') ?? '') || 'var(--dsw-font-family)',
    getPropertyValue: (name) => node?.style?.getPropertyValue(name) || appliedCustomProperties.get(name) || '',
  })
  const sandbox = {
    window: {
      __ModuleLoader__: {
        load: (module) => {
          sandbox.__captured = module
        },
      },
      localStorage: storage,
      requestAnimationFrame: (callback) => {
        callback()
        return nextTimerId++
      },
      cancelAnimationFrame: () => {},
    },
    document,
    MutationObserver,
    getComputedStyle,
    location: { href: 'http://127.0.0.1:19387/' },
    fetch: (url, init) => {
      requests.push({ url, init })
      return options.fetchImpl !== undefined ? options.fetchImpl(url, init) : Promise.reject(new Error('offline'))
    },
    setTimeout: (callback, delay) => {
      timers.push({ id: nextTimerId, callback, delay })
      return nextTimerId++
    },
    clearTimeout: (id) => {
      const index = timers.findIndex((timer) => timer.id === id)
      if (index >= 0) timers.splice(index, 1)
    },
    console: { log() {}, warn() {}, error() {} },
    Promise,
    JSON,
    Date,
    Math,
    Object,
    Array,
    Set,
    Map,
    Number,
    String,
    Boolean,
    Symbol,
    RegExp,
    Error,
    TypeError,
    isNaN,
    parseInt,
    parseFloat,
    // Omitted by noConstructedSheets to prove the element fallback.
    ...(options.noConstructedSheets === true ? {} : { CSSStyleSheet }),
  }
  sandbox.globalThis = sandbox
  vm.createContext(sandbox)
  new vm.Script(source, { filename: clientPath }).runInContext(sandbox)
  if (sandbox.__captured === undefined) throw new Error('the bundle did not call window.__ModuleLoader__.load')

  const require = (name) => {
    if (name === 'react') return makeReact()
    if (name === 'react/jsx-runtime') return jsxRuntime
    throw new Error(`unexpected require(${JSON.stringify(name)})`)
  }
  const exports = sandbox.__captured.factory(require)

  const runTimers = () => {
    while (timers.length > 0) {
      const timer = timers.shift()
      timer.callback()
    }
  }

  return { exports, dom, runTimers, document, observers }
}

/** Minimal cordis client context with the three services the plugin injects. */
function makeContext(registrations) {
  const effects = []
  const listeners = new Map()
  const localeRegistrations = []
  const slotInjections = []
  const theme = {
    preference: 'system',
    overrides: new Map(),
    register: () => () => {},
    getTheme: () => ({ preference: theme.preference, active: { colorScheme: 'dark' } }),
    setTheme(id) {
      theme.preference = id
    },
    overrideTokens(source, tokens) {
      const layer = { tokens }
      theme.overrides.set(source, layer)
      return () => {
        if (theme.overrides.get(source) === layer) theme.overrides.delete(source)
      }
    },
  }
  const ctx = {
    theme,
    locale: {
      register: (namespace, dictionaries) => {
        localeRegistrations.push({ namespace, dictionaries })
        return () => {}
      },
    },
    slots: {
      inject: (name, register) => {
        slotInjections.push(name)
        return register()
      },
      register: (spec, component) => {
        registrations.push({ spec, component })
        return () => {}
      },
    },
    get: () => undefined,
    on: (event, handler) => {
      if (!listeners.has(event)) listeners.set(event, [])
      listeners.get(event).push(handler)
    },
    effect: (factory) => {
      effects.push(factory())
    },
  }
  return { ctx, effects, listeners, localeRegistrations, slotInjections }
}

/** Walk a jsx tree, calling function components so their output is included. */
function collect(node, output = { texts: [], nodes: [] }, t) {
  if (node === null || node === undefined || typeof node === 'boolean') return output
  if (typeof node === 'string' || typeof node === 'number') {
    output.texts.push(String(node))
    return output
  }
  if (Array.isArray(node)) {
    for (const child of node) collect(child, output, t)
    return output
  }
  const { type, props } = node
  if (typeof type === 'function') {
    collect(type({ t, ...props }), output, t)
    return output
  }
  output.nodes.push({ type, props })
  if (props.children !== undefined) collect(props.children, output, t)
  return output
}

/* ------------------------------- checks ------------------------------- */

console.log('— generated artifact')
const regenerated = execFileSync(process.execPath, [join(root, 'scripts', 'gen-themes.mjs')], { cwd: root, encoding: 'utf8' })
const firstHash = createHash('sha256').update(readFileSync(clientPath)).digest('hex')
execFileSync(process.execPath, [join(root, 'scripts', 'gen-themes.mjs')], { cwd: root, encoding: 'utf8' })
const secondHash = createHash('sha256').update(readFileSync(clientPath)).digest('hex')
report('gen-themes.mjs regenerates lib/client.js', existsSync(clientPath) && firstHash === secondHash, regenerated.trim())
execFileSync(process.execPath, ['--check', clientPath], { cwd: root })
report('lib/client.js parses as a script', true)

console.log('\n— palette catalog')
const expectedSkins = [
  ['snowpalace-latte', 'Snow Palace Latte', 'light'],
  ['snowpalace-frappe', 'Snow Palace Frappé', 'dark'],
  ['snowpalace-macchiato', 'Snow Palace Macchiato', 'dark'],
  ['snowpalace-mocha', 'Snow Palace Mocha', 'dark'],
  ['snowpalace-dracula', 'Snow Palace Dracula', 'dark'],
  ['snowpalace-dracula-light', 'Snow Palace Dracula Light', 'light'],
]
const skins = expectedSkins.map(([id]) => JSON.parse(readFileSync(join(root, 'themes', `${id}.json`), 'utf8')))
report('ships the four Catppuccin starters plus the Dracula dark/light pair', skins.map(({ id }) => id).join(',') === expectedSkins.map(([id]) => id).join(','), skins.map(({ id }) => id).join(','))
report('skin names and schemes are the expected ones', skins.every((skin, index) => skin.name === expectedSkins[index][1] && skin.colorScheme === expectedSkins[index][2]), skins.map(({ name }) => name).join(' | '))
report('every skin covers the stock state-idle token', skins.every(({ tokens }) => typeof tokens['--dsw-alias-state-idle-primary'] === 'string'))

const hexLuminance = (hex) => {
  const value = hex.replace('#', '').slice(0, 6)
  const channels = [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16) / 255)
  const linear = channels.map((channel) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4))
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]
}
const contrast = (a, b) => {
  if (typeof a !== 'string' || typeof b !== 'string' || !a.startsWith('#') || !b.startsWith('#')) return 0
  const first = hexLuminance(a)
  const second = hexLuminance(b)
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05)
}

const contrastReport = skins.map(({ id, tokens }) => ({
  id,
  primaryInput: contrast(tokens['--dsw-alias-label-primary'], tokens['--dsw-specific-input-major']),
  buttonLabel: contrast(tokens['--dsw-alias-label-primary-foreground'], tokens['--dsw-alias-button-info-fill']),
  overlay: contrast(tokens['--dsw-alias-label-primary'], tokens['--dsw-alias-bg-overlay']),
}))
report('decision-dialog body text stays readable on the input surface', contrastReport.every(({ primaryInput }) => primaryInput >= 4.5), contrastReport.map(({ id, primaryInput }) => `${id}=${primaryInput.toFixed(2)}`).join(' '))
report('selected-option and primary-button labels stay readable on the accent', contrastReport.every(({ buttonLabel }) => buttonLabel >= 4.5), contrastReport.map(({ id, buttonLabel }) => `${id}=${buttonLabel.toFixed(2)}`).join(' '))
report('dialog text stays readable on the overlay surface', contrastReport.every(({ overlay }) => overlay >= 4.5), contrastReport.map(({ id, overlay }) => `${id}=${overlay.toFixed(2)}`).join(' '))

const deepDiving = skins.map(({ id, tokens }) => ({
  id,
  text: tokens['--dsw-alias-label-deep-diving'],
  shimmer: tokens['--dsw-alias-label-deep-diving-shimmer'],
  brand: tokens['--dsw-alias-brand-primary'],
  pink: tokens['--dsw-ctp-pink'],
}))
report('the live Deep diving label follows each skin brand color', deepDiving.every(({ text, brand }) => text === brand), deepDiving.map(({ id, text }) => `${id}=${text}`).join(' '))
report('the Deep diving sweep follows each skin pink accent (no stock blue)', deepDiving.every(({ shimmer, pink }) => shimmer === pink), deepDiving.map(({ id, shimmer }) => `${id}=${shimmer}`).join(' '))
report('the violet chart/tool ramp is themed too', skins.every(({ tokens }) => tokens['--dsw-static-violet-400'] === tokens['--dsw-alias-brand-primary'] && typeof tokens['--dsw-static-violet-600'] === 'string'))

const template = readFileSync(templatePath, 'utf8')
report('template no longer carries the __SKINS__ placeholder', !readFileSync(clientPath, 'utf8').includes('__SKINS__'))
report('template declares the font defaults', template.includes('const FONT_DEFAULT_PRIMARY = "JetBrains Maple Mono"') && template.includes('const FONT_DEFAULT_FALLBACK = "Maple Mono"'))

console.log('\n— dsh-TUI artifact')
execFileSync(process.execPath, [join(root, 'scripts', 'gen-tui-themes.mjs')], { cwd: root, encoding: 'utf8' })
const tuiIds = ['latte', 'frappe', 'macchiato', 'mocha', 'dracula', 'dracula-light']
report('dsh-TUI theme files cover the same six palettes', tuiIds.every((id) => existsSync(join(root, 'themes', 'tui', `snowpalace-${id}.json`))), tuiIds.join(','))
const tuiDracula = JSON.parse(readFileSync(join(root, 'themes', 'tui', 'snowpalace-dracula.json'), 'utf8'))
const tuiDraculaLight = JSON.parse(readFileSync(join(root, 'themes', 'tui', 'snowpalace-dracula-light.json'), 'utf8'))
report('dsh-TUI Dracula pair has the official scheme values', tuiDracula.base === 'dark' && tuiDracula.colors.text === '#f8f8f2' && tuiDraculaLight.base === 'light' && tuiDraculaLight.colors.text === '#1f1f1f', `${tuiDracula.base}/${tuiDracula.colors.text} ${tuiDraculaLight.base}/${tuiDraculaLight.colors.text}`)

/** The CSS the plugin currently has resident: constructed sheet first, element fallback second. */
function residentFontCss(bundle) {
  const adopted = bundle.document.adoptedStyleSheets
  if (adopted.length > 0) return adopted[adopted.length - 1].cssText ?? ''
  const element = bundle.dom.head.children.find((child) => child.id === 'dsh-snowpalacetheme-font')
  return element === undefined ? '' : element.textContent
}

console.log('\n— boot (fake DOM)')
const registrations = []
const boot = loadBundle()
const env = makeContext(registrations)
report('exports apply + inject', typeof boot.exports.apply === 'function' && Array.isArray(boot.exports.inject))
report('inject list keeps slots/locale/theme', ['slots', 'locale', 'theme'].every((name) => boot.exports.inject.includes(name)))
boot.exports.apply(env.ctx)

report('boot installs the resident sheet through the CSSOM (no <style> element)', boot.document.adoptedStyleSheets.length === 1 && boot.dom.head.children.every((child) => child.tagName !== 'STYLE'))
report('boot turns the html gate on', boot.dom.documentElement.dataset.dshFont === 'on', String(boot.dom.documentElement.dataset.dshFont))

const css = residentFontCss(boot)
const selectorChunks = css
  .replace(/\{[^}]*\}/g, '\n')
  .split(/[,\n]/)
  .map((chunk) => chunk.trim())
  .filter((chunk) => chunk !== '')
report('every selector is gated on html[data-dsh-font="on"]', selectorChunks.length >= 3 && selectorChunks.every((chunk) => chunk.startsWith('html[data-dsh-font="on"]')), selectorChunks.join(' | ').slice(0, 150))
report('css carries the primary family first', css.includes('font-family: "JetBrains Maple Mono", "Maple Mono"'))
report('css falls back to the Maple Mono aliases', css.includes('"Maple Mono Normal NF CN"') && css.includes('"Maple Mono NF"'))
report('css overrides every shell font token', ['--dsw-font-family:', '--dsw-font-family-brand:', '--ds-font-family-code:', '--dsw-font-mono:', '--dsw-font:'].every((token) => css.includes(token)))
report('token layer is !important (beats inline token writes)', /--dsw-font-family: .* !important;/.test(css))
report('enforcement layer is a !important universal rule', /\*\S* \{[\s\S]*font-family: [^;]+ !important;/.test(css))
report('enforcement keeps svg/canvas/pdf text layer native', ['svg', 'canvas', 'iframe', 'textLayer'].every((token) => css.includes(token)))
report('rules carry the id-level specificity boost', css.includes(':not(#dsh-snowpalacetheme-font)'))
report('the theme registers one plugin-settings contribution', registrations.length === 1 && registrations[0].spec.name === 'plugins.bundle.settings' && registrations[0].spec.id === 'snowpalacetheme')
report('the contribution waits for the bundle Settings slot, not global Settings', env.slotInjections.length === 1 && env.slotInjections[0] === 'plugins.bundle.settings')
report('the injected stylesheet declares nothing but font families', ['background', 'border', 'box-shadow', 'opacity', 'filter', 'transform', 'backdrop', 'transition'].every((token) => !css.includes(token)), css.split('\n').filter((line) => line.includes(':')).slice(0, 3).join(' '))

console.log('\n— font delivery channels (desktop-proof)')
const rootStyle = boot.dom.documentElement.style
report('the family tokens are written on :root as inline !important properties', ['--dsw-font-family', '--dsw-font-family-brand', '--ds-font-family-code', '--dsw-font-mono', '--dsw-font'].every((token) => rootStyle.getPropertyPriority(token) === 'important' && rootStyle.getPropertyValue(token).startsWith('"JetBrains Maple Mono"')))
report('the root tokens already carry the live family stack', rootStyle.getPropertyValue('--dsw-font-family') === '"JetBrains Maple Mono", "Maple Mono", "Maple Mono NF", "Maple Mono Normal NF CN", ui-monospace, "SFMono-Regular", "Consolas", "PingFang SC", "Microsoft YaHei", monospace', `got: ${rootStyle.getPropertyValue('--dsw-font-family')}`)
const diag = JSON.parse(boot.dom.storage.getItem('dsh-snowpalacetheme:font-diag'))
report('the layer reports its own computed state for the desktop window', diag.gate === 'on' && diag.constructed === true && diag.adoptedSheets === 1 && diag.styleElementPresent === false && diag.rules >= 2 && diag.tokenPriority === 'important' && diag.href === 'http://127.0.0.1:19387/')
report('the layer reports whether an inline <style> still takes effect here', diag.inlineStyleTakesEffect === true, `inlineStyleTakesEffect=${diag.inlineStyleTakesEffect}`)
report('the layer leaves no probe element behind', boot.dom.head.children.every((child) => child.id !== ''))

// The theme presenter owns those same inline custom properties. If it rewrites
// them after the layer applied (which is how a theme repaint would restore the
// stock font behind a working palette), the watcher must take them back.
report('the tokens are written on both <html> and <body>', [boot.dom.documentElement, boot.dom.body].every((node) => node.style.getPropertyPriority('--dsw-font-family') === 'important'))
const watcher = boot.observers[0]
report('the layer watches the shell for inline token rewrites', watcher !== undefined && watcher.observed.length >= 1 && watcher.observed.every((entry) => entry.options.attributes === true && entry.options.attributeFilter.includes('style')))
boot.dom.documentElement.style.setProperty('--dsw-font-family', 'Inter', 'important')
boot.dom.documentElement.style.setProperty('--dsw-font-mono', 'Inter', 'important')
if (watcher !== undefined) watcher.callback([])
report('a presenter rewrite is taken back on the next mutation', boot.dom.documentElement.style.getPropertyValue('--dsw-font-family').startsWith('"JetBrains Maple Mono"') && boot.dom.documentElement.style.getPropertyPriority('--dsw-font-family') === 'important', boot.dom.documentElement.style.getPropertyValue('--dsw-font-family').slice(0, 60))
if (watcher !== undefined) watcher.callback([])
report('the watcher is idempotent (it cannot loop on its own write)', boot.dom.documentElement.style.getPropertyValue('--dsw-font-family').startsWith('"JetBrains Maple Mono"'))

// A refused inline style is what the Desktop window did to the element-only
// implementation: the layer must survive it through the CSSOM channels.
const refused = loadBundle({ refuseStyleElements: true })
refused.exports.apply(makeContext([]).ctx)
const refusedDiag = JSON.parse(refused.dom.storage.getItem('dsh-snowpalacetheme:font-diag'))
report('a refused <style> element cannot take the layer down', refused.dom.documentElement.dataset.dshFont === 'on' && refused.document.adoptedStyleSheets.length === 1 && refused.dom.documentElement.style.getPropertyPriority('--dsw-font-family') === 'important')
report('the refusal is detected and reported (the CSP answer we never had)', refusedDiag.inlineStyleTakesEffect === false && refusedDiag.constructed === true && refusedDiag.tokenPriority === 'important')

// Engines without constructable stylesheets still get the element fallback.
const noCssom = loadBundle({ noConstructedSheets: true })
noCssom.exports.apply(makeContext([]).ctx)
const fallbackElement = noCssom.dom.head.children.find((child) => child.id === 'dsh-snowpalacetheme-font')
report('without constructable stylesheets the element fallback carries the rules', fallbackElement !== undefined && fallbackElement.textContent.includes('font-family: "JetBrains Maple Mono"'))
report('the fallback path still writes the root tokens', noCssom.dom.documentElement.style.getPropertyPriority('--dsw-font-family') === 'important')

// Teardown must leave the shell exactly as it was found.
const teardown = loadBundle()
const teardownEnv = makeContext([])
teardown.exports.apply(teardownEnv.ctx)
const beforeTeardown = teardown.dom.documentElement.style.getPropertyValue('--dsw-font-family')
for (const dispose of teardownEnv.effects) dispose()
report('teardown drops the sheet and hands the tokens back', teardown.document.adoptedStyleSheets.length === 0 && teardown.dom.documentElement.style.getPropertyValue('--dsw-font-family') === '' && beforeTeardown.startsWith('"JetBrains Maple Mono"'))

console.log('\n— minimal surface (palette + font only)')
const bundleSource = readFileSync(clientPath, 'utf8')
const styleCreations = (bundleSource.match(/createElement\("style"\)/g) ?? []).length
// Exactly two <style> creation sites: the no-CSSOM fallback and the one-shot
// CSP probe that asks whether an inline <style> still takes effect.
report('the only <style> elements are the no-CSSOM fallback and the CSP probe', styleCreations === 2, `${styleCreations} creation site(s)`)
report('no <style> element reaches <head> where constructable sheets exist', boot.dom.head.children.filter((child) => child.tagName === 'STYLE').length === 0)
report('no component-level CSS injection (surface tint / glow / glass)', !bundleSource.includes(':not(#dsh-snowpalacetheme)') && !bundleSource.includes('SURFACE_RULES') && !bundleSource.includes('GLASS_SHEET'))
report('no shadow / gradient / blur / filter declaration anywhere', ['box-shadow:', 'backdrop-filter', 'radial-gradient', 'linear-gradient', 'filter:'].every((token) => !bundleSource.includes(token)))
report('the plugin never talks to the npm registry', !bundleSource.includes('registry.npmjs.org') && !bundleSource.includes('check-update') && !bundleSource.includes('dist-tags'))
report('only the font gate is ever written onto <html>', !bundleSource.includes('dataset.dshGlass') && !bundleSource.includes('dataset.dshGlow'))
report('the plugin requests nothing but its state route', boot.dom.requests.every((request) => request.url === '/snowpalacetheme/state'), boot.dom.requests.map((request) => request.url).join(', '))
report('no global Settings contribution remains', !bundleSource.includes('settings.general.item') && !bundleSource.includes('settings.general'))

console.log('\n— plugin settings inject face')
const face = registrations[0].spec.inject()
report('face exposes the font API', ['setFont', 'getFont', 'subscribeFont'].every((key) => typeof face[key] === 'function'))
report('face keeps the skin API', ['setSkin', 'getSkin', 'subscribeSkin'].every((key) => typeof face[key] === 'function'))
report('default state is enabled with both families', face.getFont().enabled === true && face.getFont().primary === 'JetBrains Maple Mono' && face.getFont().fallback === 'Maple Mono')
report('getFont is referentially stable (useSyncExternalStore safe)', face.getFont() === face.getFont())

let notified = 0
const unsubscribe = face.subscribeFont(() => {
  notified += 1
})
face.setFont({ primary: 'Fira Code' })
report('setFont notifies subscribers', notified === 1, String(notified))
report('setFont applies to the DOM immediately', boot.dom.documentElement.dataset.dshFont === 'on')
report('setFont rewrites the sheet', residentFontCss(boot).includes('"Fira Code"') && !residentFontCss(boot).includes('font-family: "JetBrains Maple Mono"') && rootStyle.getPropertyValue('--dsw-font-family').startsWith('"Fira Code"'))
report('setFont persists to localStorage', JSON.parse(boot.dom.storage.getItem('dsh-snowpalacetheme:font')).primary === 'Fira Code')

const stableBefore = face.getFont()
face.setFont({ enabled: false })
report('disabling drops the html gate', boot.dom.documentElement.dataset.dshFont === undefined)
report('disabling keeps the sheet resident (attribute-gated)', boot.document.adoptedStyleSheets.length === 1)
report('disabling hands the root tokens back', rootStyle.getPropertyValue('--dsw-font-family') === '' && rootStyle.getPropertyPriority('--dsw-font-family') === '')
face.setFont({ enabled: true })
report('re-enabling restores the gate', boot.dom.documentElement.dataset.dshFont === 'on')
report('re-enabling re-writes the root tokens', rootStyle.getPropertyPriority('--dsw-font-family') === 'important')

face.setFont({ primary: 'Maple Mono' })
const deduped = residentFontCss(boot).split('font-family: ')[1].split('\n')[0]
report('duplicate families collapse case-insensitively', (deduped.match(/"Maple Mono"/g) ?? []).length === 1, deduped.slice(0, 120))
face.setFont({ primary: 'Foo "Bar"' })
report('quotes inside a family name are neutralised', residentFontCss(boot).includes('"Foo Bar"') && !residentFontCss(boot).includes('"Foo "Bar""'))
face.setFont({ primary: '' })
const emptyStack = residentFontCss(boot).split('font-family: ')[1].split('\n')[0]
report('an emptied primary falls through to the fallback', emptyStack.startsWith('"Maple Mono"'), emptyStack.slice(0, 80))
face.setFont({ primary: 'JetBrains Maple Mono', fallback: 'Maple Mono' })
report('reset restores the requested stack', residentFontCss(boot).includes('font-family: "JetBrains Maple Mono", "Maple Mono"'))
report('snapshot identity changed on write', face.getFont() !== stableBefore)

console.log('\n— custom-color face')
report('face exposes the color editor API', ['setColor', 'getColors', 'subscribeColors', 'resetColors'].every((key) => typeof face[key] === 'function'))
face.setSkin('snowpalace-mocha')
face.setColor('accent', '#ff0000')
const colorLayer = env.ctx.theme.overrides.get('snowpalacetheme:colors')
report('setColor installs one derived override layer', colorLayer !== undefined && colorLayer.tokens['--dsw-alias-brand-primary'].dark === '#ff0000' && colorLayer.tokens['--dsw-alias-label-on-color'].dark === '#000000')
report('setColor persists the per-preset trio', JSON.parse(boot.dom.storage.getItem('dsh-snowpalacetheme:colors'))['snowpalace-mocha'].accent === '#ff0000')
report('getColors is referentially stable', face.getColors() === face.getColors())
let colorNotified = 0
const unsubscribeColors = face.subscribeColors(() => { colorNotified += 1 })
face.setColor('background', '#101010')
report('setColor notifies subscribers', colorNotified === 1, String(colorNotified))
face.setColor('foreground', '#f0f0f0')
report('three custom colors stay in the same layer', env.ctx.theme.overrides.size === 1 && env.ctx.theme.overrides.get('snowpalacetheme:colors').tokens['--dsw-alias-bg-base'].dark === '#101010' && env.ctx.theme.overrides.get('snowpalacetheme:colors').tokens['--dsw-alias-label-primary'].dark === '#f0f0f0')
unsubscribeColors()

console.log('\n— host-state flush + hydration')
boot.runTimers()
const flush = boot.dom.requests.filter((request) => request.url === '/snowpalacetheme/state').pop()
const flushBody = flush === undefined ? null : JSON.parse(flush.init.body)
report('debounced flush PUTs the font state alongside the skin', flushBody !== null && flushBody.font.primary === 'JetBrains Maple Mono', flush === undefined ? 'no request' : flush.init.body.slice(0, 120))
report('flush carries exactly version + skin + font + colors', flushBody !== null && flushBody.version === 3 && 'skin' in flushBody && 'colors' in flushBody && !('glass' in flushBody) && !('glow' in flushBody), flush === undefined ? 'no request' : Object.keys(flushBody).join(','))

const hydrated = loadBundle({
  fetchImpl: () =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ version: 3, skin: 'snowpalace-mocha', colors: { 'snowpalace-mocha': { accent: '#abcdef', background: '#101010', foreground: '#f0f0f0' } }, font: { enabled: true, primary: 'Maple Mono NF', fallback: 'Maple Mono' } }),
    }),
})
const hydratedRegistrations = []
const hydratedEnv = makeContext(hydratedRegistrations)
hydrated.exports.apply(hydratedEnv.ctx)
await new Promise((resolve) => setImmediate(resolve))
await new Promise((resolve) => setImmediate(resolve))
report('host state hydrates the font layer at boot', hydrated.dom.documentElement.dataset.dshFont === 'on' && residentFontCss(hydrated).includes('font-family: "Maple Mono NF", "Maple Mono"'))
report('host state keeps feeding the settings panel face', hydratedRegistrations[0].spec.inject().getFont().primary === 'Maple Mono NF')
report('host state hydrates custom colors into the override layer', hydratedEnv.ctx.theme.overrides.get('snowpalacetheme:colors')?.tokens['--dsw-alias-brand-primary'].dark === '#abcdef')

console.log('\n— legacy residue migration')
const legacy = loadBundle({
  localStorageSeed: { 'dsh-snowpalacetheme:glass': '{"enabled":true,"mode":"mica"}', 'dsh-snowpalacetheme:glow': 'on' },
  rootAttributes: { 'data-dsh-glass': 'on', 'data-dsh-glass-float': '', 'data-dsh-glow': 'on' },
})
legacy.exports.apply(makeContext([]).ctx)
report('legacy html gates are removed', !legacy.dom.documentElement.hasAttribute('data-dsh-glass') && !legacy.dom.documentElement.hasAttribute('data-dsh-glass-float') && !legacy.dom.documentElement.hasAttribute('data-dsh-glow'))
report('legacy localStorage keys are cleared', legacy.dom.storage.getItem('dsh-snowpalacetheme:glass') === null && legacy.dom.storage.getItem('dsh-snowpalacetheme:glow') === null)
report('the font gate is untouched by the sweep', legacy.dom.documentElement.dataset.dshFont === 'on')

console.log('\n— plugin settings rendering (eager hooks)')
const zh = Object.fromEntries(Object.entries(env.localeRegistrations[0].dictionaries.zh))
const t = (key) => (Object.hasOwn(zh, key) ? zh[key] : key)
const snowPalaceBundle = {
  kind: 'bundle',
  pkg: {
    name: 'dsh-snowpalacetheme',
    version: '0.4.0',
    installed: true,
    availability: 'installed',
    official: false,
    enabled: true,
    rows: [{ rowId: 'snowpalacetheme', moduleName: 'dsh-snowpalacetheme', enabled: true }],
  },
}
const renderSettings = (subject) => collect(jsx(registrations[0].component, { t, ...face, subject }), { texts: [], nodes: [] }, t)
const tree = renderSettings(snowPalaceBundle)
const texts = tree.texts.join('\n')
const otherBundle = renderSettings({ ...snowPalaceBundle, pkg: { ...snowPalaceBundle.pkg, name: 'other-theme' } })
const rowPage = renderSettings({ kind: 'row', pkg: snowPalaceBundle.pkg, row: snowPalaceBundle.pkg.rows[0] })
const officialItem = renderSettings({ kind: 'item', id: 'other' })
report('settings render only for the Snow Palace bundle page', texts.includes('Snow Palace 主题') && otherBundle.texts.length === 0 && otherBundle.nodes.length === 0)
report('row and official-item detail pages receive no Snow Palace settings', rowPage.texts.length === 0 && rowPage.nodes.length === 0 && officialItem.texts.length === 0 && officialItem.nodes.length === 0)
report('the bucket matches by package and declared Snow Palace row', renderSettings({ ...snowPalaceBundle, pkg: { ...snowPalaceBundle.pkg, rows: [{ rowId: 'other', moduleName: 'other-theme', enabled: true }] } }).texts.length === 0)
report('row renders the font section title', texts.includes('全局字体'))
report('row renders the requested families', texts.includes('JetBrains Maple Mono') && texts.includes('Maple Mono'))
report('row renders the font stack line', texts.includes('字体栈'))
report('row renders the live preview sample', texts.includes('中文字形'))
report('row reports the installed primary', texts.includes('✓ JetBrains Maple Mono · 已安装'))
report('row reports the missing bare fallback name without alarming', texts.includes('✕ Maple Mono · 未安装（回退链已覆盖）') && !texts.includes('✕ Maple Mono · 未检测到'))
report('row names the family the fallback chain actually hits', texts.includes('回退链实际命中') && texts.includes('Maple Mono Normal NF CN'))
report('row renders a switch that is on', tree.nodes.some((node) => node.props.role === 'switch' && node.props['aria-checked'] === true))
report('row renders the two family inputs and three color fields', tree.nodes.filter((node) => node.type === 'input' && node.props.type === 'text').length === 5)
report('row renders three native color wells', tree.nodes.filter((node) => node.type === 'input' && node.props.type === 'color').length === 3)
report('row renders the preset selector', tree.nodes.some((node) => node.type === 'select' && node.props.value === 'snowpalace-mocha'))
report('row shows the custom badge and reset action', texts.includes('已自定义') && texts.includes('恢复预设'))
report('row shows the editable accent/background/foreground labels', ['强调色', '背景', '前景'].every((label) => texts.includes(label)))
const editableValues = tree.nodes.filter((node) => node.type === 'input' && node.props.type === 'text').map((node) => node.props.value)
report('row shows the hex values', ['#FF0000', '#101010', '#F0F0F0'].every((value) => editableValues.includes(value)), editableValues.join(','))
report('row shows the derived contrast readout', texts.includes('文字对比度') && texts.includes('达到 AA'))
const preview = tree.nodes.find((node) => node.props.style !== undefined && typeof node.props.style.fontFamily === 'string' && node.props.style.fontFamily.includes('JetBrains Maple Mono'))
report('preview element is drawn in the live stack', preview !== undefined)
report('row keeps the skin picker', texts.includes('Snow Palace 主题'))
// The plugin's whole UI surface is the picker + the font block: the removed
// layers must not leave a trace in the rendered row.
report('row drops the glow / glass / update sections', ['粉彩光效', '玻璃拟态', '检查更新', '磨砂'].every((label) => !texts.includes(label)))
report('row is exactly two titled blocks', texts.split('\n').filter((line) => line === 'Snow Palace 主题' || line === '全局字体').length === 2)
const controlNodes = tree.nodes.filter((node) => (node.type === 'button' || node.type === 'input') && node.props.style !== undefined)
report('row adds no shadow / blur / filter to its controls', controlNodes.length >= 3 && controlNodes.every((node) => node.props.style.boxShadow === undefined && node.props.style.backdropFilter === undefined && node.props.style.filter === undefined))
face.resetColors()
report('resetColors removes the layer and the stored trio', env.ctx.theme.overrides.size === 0 && boot.dom.storage.getItem('dsh-snowpalacetheme:colors') === null)

console.log('\n— locale dictionaries')
const { zh: zhDict, en: enDict } = env.localeRegistrations[0].dictionaries
const zhKeys = Object.keys(zhDict).sort()
const enKeys = Object.keys(enDict).sort()
report('zh/en key sets match', JSON.stringify(zhKeys) === JSON.stringify(enKeys), `zh=${zhKeys.length} en=${enKeys.length}`)
report('the picker names the Dracula dark/light pair', zhDict['skin.snowpalace-dracula'] === 'Dracula' && zhDict['skin.snowpalace-dracula-light'] === 'Dracula 亮色' && enDict['skin.snowpalace-dracula'] === 'Dracula' && enDict['skin.snowpalace-dracula-light'] === 'Dracula Light')
const fontKeys = ['skin.fontTitle', 'skin.fontDesc', 'skin.fontEnable', 'skin.fontPrimary', 'skin.fontFallback', 'skin.fontDetect', 'skin.fontInstalled', 'skin.fontMissing', 'skin.fontFallbackCovered', 'skin.fontChainHit', 'skin.fontPreview', 'skin.fontStack', 'skin.fontReset']
report('every font string is translated in both languages', fontKeys.every((key) => Object.hasOwn(zhDict, key) && Object.hasOwn(enDict, key)))
const colorKeys = ['skin.theme', 'skin.themeDesc', 'skin.selectTheme', 'skin.colorsTitle', 'skin.colorsDesc', 'skin.customBadge', 'skin.resetColors', 'skin.colorsNeedPreset', 'skin.accent', 'skin.accentDesc', 'skin.background', 'skin.backgroundDesc', 'skin.foreground', 'skin.foregroundDesc', 'skin.colorInvalid', 'skin.contrast', 'skin.contrastOk', 'skin.contrastLow', 'skin.schemeLight', 'skin.schemeDark']
report('every color-editor string is translated in both languages', colorKeys.every((key) => Object.hasOwn(zhDict, key) && Object.hasOwn(enDict, key)))
report('the dictionaries carry only skin-prefixed strings', zhKeys.length >= 41 && zhKeys.every((key) => key.startsWith('skin.') && !key.startsWith('skin.glass') && !key.startsWith('skin.glow') && !key.startsWith('skin.update') && key !== 'skin.checkUpdate'), zhKeys.join(','))

console.log('\n— teardown')
for (const dispose of env.effects) if (typeof dispose === 'function') dispose()
report('teardown removes the stylesheet', !boot.dom.head.children.some((child) => child.id === 'dsh-snowpalacetheme-font'))
unsubscribe()

console.log('\n— host half state route')
const tempHome = mkdtempSync(join(tmpdir(), 'dsh-snowpalacetheme-verify-'))
process.env.DSH_HOME = tempHome
try {
  const host = await import(pathToFileURL(join(root, 'lib', 'index.js')).href)
  const routes = new Map()
  const hostCtx = {
    get: (name) => (name === 'webServer' ? { register: (route) => { routes.set(route.path, route.handler); return () => {} } } : undefined),
    effect: () => {},
  }
  host.apply(hostCtx)
  const stateRoute = routes.get('/snowpalacetheme/state')
  report('host registers the state route', typeof stateRoute === 'function')
  report('host registers no other route (no update check)', routes.size === 1 && !routes.has('/snowpalacetheme/check-update'), [...routes.keys()].join(', '))

  const makeResponse = () => {
    const captured = { status: 0, body: '' }
    return {
      captured,
      writeHead(status) {
        captured.status = status
      },
      end(body) {
        captured.body = body
      },
    }
  }
  const makeRequest = (method, payload) => {
    const handlers = {}
    const request = {
      method,
      on: (event, handler) => {
        handlers[event] = handler
        return request
      },
    }
    queueMicrotask(() => {
      if (payload !== undefined && handlers.data !== undefined) handlers.data(JSON.stringify(payload))
      if (handlers.end !== undefined) handlers.end()
    })
    return request
  }

  const emptyResponse = makeResponse()
  await stateRoute(makeRequest('GET'), emptyResponse)
  const emptyState = JSON.parse(emptyResponse.captured.body)
  report('an absent state file is marked as a fresh profile', emptyResponse.captured.status === 200 && emptyState.initialized === false && emptyState.version === 3, JSON.stringify(emptyState))

  const putResponse = makeResponse()
  await stateRoute(makeRequest('PUT', {
    version: 1,
    skin: 'snowpalace-latte',
    font: { enabled: true, primary: 'JetBrains Maple Mono', fallback: 'Maple Mono' },
    colors: { 'snowpalace-latte': { accent: '#ABCDEF', background: '#101010', foreground: '#FFFFFF' } },
  }), putResponse)
  report('host accepts a state PUT carrying the font and colors blocks', putResponse.captured.status === 200 && JSON.parse(putResponse.captured.body).ok === true)
  report('host writes the state file under DSH_HOME', existsSync(join(tempHome, 'snowpalacetheme-state.json')))

  const getResponse = makeResponse()
  await stateRoute(makeRequest('GET'), getResponse)
  const readBack = JSON.parse(getResponse.captured.body)
  report('host marks an existing state file as initialized', readBack.initialized === true)
  report('host round-trips the font block verbatim', readBack.font?.primary === 'JetBrains Maple Mono' && readBack.font?.fallback === 'Maple Mono' && readBack.skin === 'snowpalace-latte', JSON.stringify(readBack.font))
  report('host round-trips normalized custom colors', readBack.colors?.['snowpalace-latte']?.accent === '#abcdef' && readBack.colors['snowpalace-latte'].foreground === '#ffffff')

  const legacyResponse = makeResponse()
  await stateRoute(makeRequest('PUT', { version: 1, skin: 'snowpalace-mocha', glass: { enabled: true, mode: 'mica', blur: 2 }, glow: 'on', junk: 1 }), legacyResponse)
  const onDisk = JSON.parse(readFileSync(join(tempHome, 'snowpalacetheme-state.json'), 'utf8'))
  report('a legacy state file is rewritten without the removed blocks', legacyResponse.captured.status === 200 && onDisk.glass === undefined && onDisk.glow === undefined && onDisk.junk === undefined && onDisk.skin === 'snowpalace-mocha' && onDisk.version === 3, JSON.stringify(onDisk))

  const malformedResponse = makeResponse()
  await stateRoute(makeRequest('PUT', { colors: { 'snowpalace-mocha': { accent: 'red', background: '#101010', foreground: '#ffffff' }, '../x': { accent: '#abcdef', background: '#101010', foreground: '#ffffff' } } }), malformedResponse)
  const malformed = JSON.parse(readFileSync(join(tempHome, 'snowpalacetheme-state.json'), 'utf8'))
  report('host drops malformed custom-color entries', malformedResponse.captured.status === 200 && malformed.colors === undefined && malformed.version === 3)
} finally {
  delete process.env.DSH_HOME
  rmSync(tempHome, { recursive: true, force: true })
}

console.log(failures.length === 0 ? `\nverified: ${failures.length} failures` : `\n${failures.length} check(s) failed`)
process.exitCode = failures.length === 0 ? 0 : 1
