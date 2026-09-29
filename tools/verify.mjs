/**
 * dsh-catppuccin — offline verifier (no browser needed).
 *
 * Runs the GENERATED browser bundle (lib/client.js) inside a minimal fake
 * DOM + fake cordis context, then exercises the real code paths of the two
 * features this plugin ships — the Catppuccin palettes and the global font:
 *
 *   - boot: the html gate attribute and the resident stylesheet;
 *   - the generated CSS: both layers, the !important enforcement, the
 *     excluded subtrees and the "JetBrains Maple Mono" → "Maple Mono" stack;
 *   - minimal surface: the bundle injects exactly one <style>, its only
 *     declarations are font families, and no shell component CSS, shadow,
 *     gradient, blur or material rule exists anywhere in the artifact;
 *   - the settings row's inject face: set/get/subscribe, snapshot stability,
 *     persistence to localStorage, debounced host-state PUT;
 *   - hydration from the host state file when localStorage is empty;
 *   - the glass/glow residue migration for a session the old build touched;
 *   - rendering the row component tree (fake hooks) without throwing;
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

function makeElement(tag) {
  const element = {
    tagName: String(tag).toUpperCase(),
    children: [],
    attributes: {},
    dataset: {},
    style: {
      setProperty() {},
      removeProperty() {},
    },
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

  const document = {
    documentElement,
    head,
    body,
    createElement: makeElement,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener() {},
  }

  class MutationObserver {
    observe() {}
    disconnect() {}
  }

  let nextTimerId = 1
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

  return { exports, dom, runTimers, document }
}

/** Minimal cordis client context with the three services the plugin injects. */
function makeContext(registrations) {
  const effects = []
  const listeners = new Map()
  const localeRegistrations = []
  const theme = {
    preference: 'system',
    register: () => () => {},
    getTheme: () => ({ preference: theme.preference, active: { colorScheme: 'dark' } }),
    setTheme(id) {
      theme.preference = id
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
      inject: (_name, register) => register(),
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
  return { ctx, effects, listeners, localeRegistrations }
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

const template = readFileSync(templatePath, 'utf8')
report('template no longer carries the __SKINS__ placeholder', !readFileSync(clientPath, 'utf8').includes('__SKINS__'))
report('template declares the font defaults', template.includes('const FONT_DEFAULT_PRIMARY = "JetBrains Maple Mono"') && template.includes('const FONT_DEFAULT_FALLBACK = "Maple Mono"'))

console.log('\n— boot (fake DOM)')
const registrations = []
const boot = loadBundle()
const env = makeContext(registrations)
report('exports apply + inject', typeof boot.exports.apply === 'function' && Array.isArray(boot.exports.inject))
report('inject list keeps slots/locale/theme', ['slots', 'locale', 'theme'].every((name) => boot.exports.inject.includes(name)))
boot.exports.apply(env.ctx)

const styleElement = boot.dom.head.children.find((child) => child.id === 'dsh-catppuccin-font')
report('boot injects the font stylesheet into <head>', styleElement !== undefined)
report('boot turns the html gate on', boot.dom.documentElement.dataset.dshFont === 'on', String(boot.dom.documentElement.dataset.dshFont))

const css = styleElement === undefined ? '' : styleElement.textContent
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
report('rules carry the id-level specificity boost', css.includes(':not(#dsh-catppuccin-font)'))
report('catppuccin skin registration still happens', registrations.length === 1)
report('the injected stylesheet declares nothing but font families', ['background', 'border', 'box-shadow', 'opacity', 'filter', 'transform', 'backdrop', 'transition'].every((token) => !css.includes(token)), css.split('\n').filter((line) => line.includes(':')).slice(0, 3).join(' '))

console.log('\n— minimal surface (palette + font only)')
const bundleSource = readFileSync(clientPath, 'utf8')
const styleCreations = (bundleSource.match(/createElement\("style"\)/g) ?? []).length
report('exactly one <style> element is ever created', styleCreations === 1, `${styleCreations} creation site(s)`)
report('only that one stylesheet reaches <head>', boot.dom.head.children.filter((child) => child.tagName === 'STYLE').length === 1)
report('no component-level CSS injection (surface tint / glow / glass)', !bundleSource.includes(':not(#dsh-catppuccin)') && !bundleSource.includes('SURFACE_RULES') && !bundleSource.includes('GLASS_SHEET'))
report('no shadow / gradient / blur / filter declaration anywhere', ['box-shadow:', 'backdrop-filter', 'radial-gradient', 'linear-gradient', 'filter:'].every((token) => !bundleSource.includes(token)))
report('the plugin never talks to the npm registry', !bundleSource.includes('registry.npmjs.org') && !bundleSource.includes('check-update') && !bundleSource.includes('dist-tags'))
report('only the font gate is ever written onto <html>', !bundleSource.includes('dataset.dshGlass') && !bundleSource.includes('dataset.dshGlow'))
report('the plugin requests nothing but its state route', boot.dom.requests.every((request) => request.url === '/catppuccin/state'), boot.dom.requests.map((request) => request.url).join(', '))

console.log('\n— settings row inject face')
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
report('setFont rewrites the stylesheet', styleElement.textContent.includes('"Fira Code"') && !styleElement.textContent.includes('font-family: "JetBrains Maple Mono"'))
report('setFont persists to localStorage', JSON.parse(boot.dom.storage.getItem('dsh-catppuccin:font')).primary === 'Fira Code')

const stableBefore = face.getFont()
face.setFont({ enabled: false })
report('disabling drops the html gate', boot.dom.documentElement.dataset.dshFont === undefined)
report('disabling keeps the stylesheet resident (attribute-gated)', boot.dom.head.children.some((child) => child.id === 'dsh-catppuccin-font'))
face.setFont({ enabled: true })
report('re-enabling restores the gate', boot.dom.documentElement.dataset.dshFont === 'on')

face.setFont({ primary: 'Maple Mono' })
const deduped = styleElement.textContent.split('font-family: ')[1].split('\n')[0]
report('duplicate families collapse case-insensitively', (deduped.match(/"Maple Mono"/g) ?? []).length === 1, deduped.slice(0, 120))
face.setFont({ primary: 'Foo "Bar"' })
report('quotes inside a family name are neutralised', styleElement.textContent.includes('"Foo Bar"') && !styleElement.textContent.includes('"Foo "Bar""'))
face.setFont({ primary: '' })
const emptyStack = styleElement.textContent.split('font-family: ')[1].split('\n')[0]
report('an emptied primary falls through to the fallback', emptyStack.startsWith('"Maple Mono"'), emptyStack.slice(0, 80))
face.setFont({ primary: 'JetBrains Maple Mono', fallback: 'Maple Mono' })
report('reset restores the requested stack', styleElement.textContent.includes('font-family: "JetBrains Maple Mono", "Maple Mono"'))
report('snapshot identity changed on write', face.getFont() !== stableBefore)

console.log('\n— host-state flush + hydration')
boot.runTimers()
const flush = boot.dom.requests.filter((request) => request.url === '/catppuccin/state').pop()
const flushBody = flush === undefined ? null : JSON.parse(flush.init.body)
report('debounced flush PUTs the font state alongside the skin', flushBody !== null && flushBody.font.primary === 'JetBrains Maple Mono', flush === undefined ? 'no request' : flush.init.body.slice(0, 120))
report('flush carries exactly version + skin + font', flushBody !== null && flushBody.version === 2 && 'skin' in flushBody && !('glass' in flushBody) && !('glow' in flushBody), flush === undefined ? 'no request' : Object.keys(flushBody).join(','))

const hydrated = loadBundle({
  fetchImpl: () =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ version: 2, skin: 'catppuccin-mocha', font: { enabled: true, primary: 'Maple Mono NF', fallback: 'Maple Mono' } }),
    }),
})
const hydratedRegistrations = []
hydrated.exports.apply(makeContext(hydratedRegistrations).ctx)
await new Promise((resolve) => setImmediate(resolve))
await new Promise((resolve) => setImmediate(resolve))
const hydratedStyle = hydrated.dom.head.children.find((child) => child.id === 'dsh-catppuccin-font')
report('host state hydrates the font layer at boot', hydrated.dom.documentElement.dataset.dshFont === 'on' && hydratedStyle.textContent.includes('font-family: "Maple Mono NF", "Maple Mono"'))
report('host state keeps feeding the row face', hydratedRegistrations[0].spec.inject().getFont().primary === 'Maple Mono NF')

console.log('\n— legacy residue migration')
const legacy = loadBundle({
  localStorageSeed: { 'dsh-catppuccin:glass': '{"enabled":true,"mode":"mica"}', 'dsh-catppuccin:glow': 'on' },
  rootAttributes: { 'data-dsh-glass': 'on', 'data-dsh-glass-float': '', 'data-dsh-glow': 'on' },
})
legacy.exports.apply(makeContext([]).ctx)
report('legacy html gates are removed', !legacy.dom.documentElement.hasAttribute('data-dsh-glass') && !legacy.dom.documentElement.hasAttribute('data-dsh-glass-float') && !legacy.dom.documentElement.hasAttribute('data-dsh-glow'))
report('legacy localStorage keys are cleared', legacy.dom.storage.getItem('dsh-catppuccin:glass') === null && legacy.dom.storage.getItem('dsh-catppuccin:glow') === null)
report('the font gate is untouched by the sweep', legacy.dom.documentElement.dataset.dshFont === 'on')

console.log('\n— settings row rendering (eager hooks)')
const zh = Object.fromEntries(Object.entries(env.localeRegistrations[0].dictionaries.zh))
const t = (key) => (Object.hasOwn(zh, key) ? zh[key] : key)
const tree = collect(jsx(registrations[0].component, { t, ...face }), { texts: [], nodes: [] }, t)
const texts = tree.texts.join('\n')
report('row renders the font section title', texts.includes('全局字体'))
report('row renders the requested families', texts.includes('JetBrains Maple Mono') && texts.includes('Maple Mono'))
report('row renders the font stack line', texts.includes('字体栈'))
report('row renders the live preview sample', texts.includes('中文字形'))
report('row reports the installed primary', texts.includes('✓ JetBrains Maple Mono · 已安装'))
report('row reports the missing bare fallback name', texts.includes('✕ Maple Mono · 未检测到'))
report('row names the family the fallback chain actually hits', texts.includes('回退链实际命中') && texts.includes('Maple Mono Normal NF CN'))
report('row renders a switch that is on', tree.nodes.some((node) => node.props.role === 'switch' && node.props['aria-checked'] === true))
report('row renders both editable family inputs', tree.nodes.filter((node) => node.type === 'input' && node.props.type === 'text').length === 2)
const preview = tree.nodes.find((node) => node.props.style !== undefined && typeof node.props.style.fontFamily === 'string' && node.props.style.fontFamily.includes('JetBrains Maple Mono'))
report('preview element is drawn in the live stack', preview !== undefined)
report('row keeps the skin picker', texts.includes('Catppuccin 主题'))
// The plugin's whole UI surface is the picker + the font block: the removed
// layers must not leave a trace in the rendered row.
report('row drops the glow / glass / update sections', ['粉彩光效', '玻璃拟态', '检查更新', '磨砂'].every((label) => !texts.includes(label)))
report('row is exactly two titled blocks', texts.split('\n').filter((line) => line === 'Catppuccin 主题' || line === '全局字体').length === 2)
const controlNodes = tree.nodes.filter((node) => (node.type === 'button' || node.type === 'input') && node.props.style !== undefined)
report('row adds no shadow / blur / filter to its controls', controlNodes.length >= 3 && controlNodes.every((node) => node.props.style.boxShadow === undefined && node.props.style.backdropFilter === undefined && node.props.style.filter === undefined))

console.log('\n— locale dictionaries')
const { zh: zhDict, en: enDict } = env.localeRegistrations[0].dictionaries
const zhKeys = Object.keys(zhDict).sort()
const enKeys = Object.keys(enDict).sort()
report('zh/en key sets match', JSON.stringify(zhKeys) === JSON.stringify(enKeys), `zh=${zhKeys.length} en=${enKeys.length}`)
const fontKeys = ['skin.fontTitle', 'skin.fontDesc', 'skin.fontEnable', 'skin.fontPrimary', 'skin.fontFallback', 'skin.fontDetect', 'skin.fontInstalled', 'skin.fontMissing', 'skin.fontChainHit', 'skin.fontPreview', 'skin.fontStack', 'skin.fontReset']
report('every font string is translated in both languages', fontKeys.every((key) => Object.hasOwn(zhDict, key) && Object.hasOwn(enDict, key)))
report('the dictionaries carry only skin + font strings', zhKeys.length === 18 && zhKeys.every((key) => key.startsWith('skin.') && !key.startsWith('skin.glass') && !key.startsWith('skin.glow') && !key.startsWith('skin.update') && key !== 'skin.checkUpdate'), zhKeys.join(','))

console.log('\n— teardown')
for (const dispose of env.effects) if (typeof dispose === 'function') dispose()
report('teardown removes the stylesheet', !boot.dom.head.children.some((child) => child.id === 'dsh-catppuccin-font'))
unsubscribe()

console.log('\n— host half state route')
const tempHome = mkdtempSync(join(tmpdir(), 'dsh-catppuccin-verify-'))
process.env.DSH_HOME = tempHome
try {
  const host = await import(pathToFileURL(join(root, 'lib', 'index.js')).href)
  const routes = new Map()
  const hostCtx = {
    get: (name) => (name === 'webServer' ? { register: (route) => { routes.set(route.path, route.handler); return () => {} } } : undefined),
    effect: () => {},
  }
  host.apply(hostCtx)
  const stateRoute = routes.get('/catppuccin/state')
  report('host registers the state route', typeof stateRoute === 'function')
  report('host registers no other route (no update check)', routes.size === 1 && !routes.has('/catppuccin/check-update'), [...routes.keys()].join(', '))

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

  const putResponse = makeResponse()
  await stateRoute(makeRequest('PUT', { version: 1, skin: 'catppuccin-latte', font: { enabled: true, primary: 'JetBrains Maple Mono', fallback: 'Maple Mono' } }), putResponse)
  report('host accepts a state PUT carrying the font block', putResponse.captured.status === 200 && JSON.parse(putResponse.captured.body).ok === true)
  report('host writes the state file under DSH_HOME', existsSync(join(tempHome, 'catppuccin-state.json')))

  const getResponse = makeResponse()
  await stateRoute(makeRequest('GET'), getResponse)
  const readBack = JSON.parse(getResponse.captured.body)
  report('host round-trips the font block verbatim', readBack.font?.primary === 'JetBrains Maple Mono' && readBack.font?.fallback === 'Maple Mono' && readBack.skin === 'catppuccin-latte', JSON.stringify(readBack.font))

  const legacyResponse = makeResponse()
  await stateRoute(makeRequest('PUT', { version: 1, skin: 'catppuccin-mocha', glass: { enabled: true, mode: 'mica', blur: 2 }, glow: 'on', junk: 1 }), legacyResponse)
  const onDisk = JSON.parse(readFileSync(join(tempHome, 'catppuccin-state.json'), 'utf8'))
  report('a legacy state file is rewritten without the removed blocks', legacyResponse.captured.status === 200 && onDisk.glass === undefined && onDisk.glow === undefined && onDisk.junk === undefined && onDisk.skin === 'catppuccin-mocha' && onDisk.version === 2, JSON.stringify(onDisk))
} finally {
  delete process.env.DSH_HOME
  rmSync(tempHome, { recursive: true, force: true })
}

console.log(failures.length === 0 ? `\nverified: ${failures.length} failures` : `\n${failures.length} check(s) failed`)
process.exitCode = failures.length === 0 ? 0 : 1
