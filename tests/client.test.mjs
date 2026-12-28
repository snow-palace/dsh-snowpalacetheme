import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'

const root = new URL('../', import.meta.url)
const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'))
const source = readFileSync(new URL('lib/client.js', root), 'utf8')
const storageKey = 'dsh-snowpalacetheme:skin'
const colorsKey = 'dsh-snowpalacetheme:colors'
const flavors = ['latte', 'frappe', 'macchiato', 'mocha', 'dracula', 'dracula-light'].map((name) => `snowpalace-${name}`)

function loadBundle(code, modules, globals = {}) {
  let entry
  runInNewContext(code, {
    ...globals,
    window: { ...globals.window, __ModuleLoader__: { load: (value) => { entry = value } } },
  })
  assert.ok(entry, 'bundle registers with the DSH lazy-CJS loader')
  return entry.factory((id) => {
    assert.ok(Object.hasOwn(modules, id), `module unavailable in the host: ${id}`)
    return modules[id]
  })
}

// The optional integration run loads the published DSH ThemeRuntime itself.
// Its UI components and settings transport are outside these lifecycle tests.
const realThemePath = process.env.DSH_THEME_CLIENT_PATH
const RealThemeRuntime = realThemePath && loadBundle(readFileSync(realThemePath, 'utf8'), {
  react: {},
  'react/jsx-runtime': {},
  '@deepseek-ai/dsh-client-ui-primitives': {},
  '@deepseek-ai/dsh-client-store': {},
}).ThemeRuntime

class ThemeRuntime {
  constructor(ctx, host) {
    this.ctx = ctx
    this.host = host
    this.themes = [{ id: 'light', colorScheme: 'light' }, { id: 'dark', colorScheme: 'dark' }]
    this.preference = 'system'
    this.overrides = new Map()
    this.publish()
  }
  getTheme() { return this.snapshot }
  publish() {
    this.snapshot = {
      preference: this.preference,
      active: this.themes.find(({ id }) => id === (this.preference === 'system' ? 'light' : this.preference)),
    }
    this.ctx.emit('theme/change', this.snapshot)
  }
  overrideTokens(source, tokens) {
    const layer = { tokens }
    this.overrides.set(source, layer)
    this.publish()
    return () => {
      if (this.overrides.get(source) !== layer) return
      this.overrides.delete(source)
      this.publish()
    }
  }
  register(definition) {
    this.themes.push(definition)
    this.publish()
    return () => {
      this.themes = this.themes.filter(({ id }) => id !== definition.id)
      if (this.preference === definition.id) this.preference = 'system'
      this.publish()
    }
  }
  setTheme(id) {
    assert.ok(id === 'system' || this.themes.some((theme) => theme.id === id))
    if (this.preference === id) return
    this.preference = id
    if (['light', 'dark', 'system'].includes(id)) this.host.set('preference', id)
    this.publish()
  }
  adopt() {
    this.preference = this.host.getSnapshot().value.preference
    this.publish()
  }
}

function boot(saved = null, builtin = 'system', durableState = Promise.resolve({})) {
  const storage = new Map(saved ? [[storageKey, saved]] : [])
  const timers = new Map()
  const listeners = new Map()
  const disposers = []
  const elements = new Set()
  let nextTimer = 0
  let row
  let requestedSlot
  const registrations = []
  const makeElement = () => ({
    dataset: {},
    style: { setProperty() {}, removeProperty() {}, getPropertyValue: () => '', getPropertyPriority: () => '' },
    isConnected: false,
    hasAttribute: () => false,
    toggleAttribute() {}, setAttribute() {}, removeAttribute() {},
    remove() { this.isConnected = false; elements.delete(this) },
    appendChild(child) { child.isConnected = true; elements.add(child) },
  })
  const globals = {
    window: { localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
      removeItem: (key) => storage.delete(key),
    } },
    document: {
      body: makeElement(), head: makeElement(), documentElement: makeElement(),
      createElement: makeElement, querySelectorAll: () => [], querySelector: () => null,
    },
    MutationObserver: class { observe() {} disconnect() {} },
    fetch: async (_url, options) => ({ ok: true, json: async () => options ? {} : await durableState }),
    setTimeout: (callback, delay) => { const id = ++nextTimer; timers.set(id, { callback, delay }); return id },
    clearTimeout: (id) => timers.delete(id),
  }
  const plugin = loadBundle(source, {
    'react/jsx-runtime': { jsx: (type, props) => ({ type, props }), jsxs: (type, props) => ({ type, props }) },
    react: {
      useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot(),
      useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
      useEffect: () => {},
    },
  }, globals)
  const ctx = {
    inject() {},
    emit(event, snapshot) { for (const listener of [...(listeners.get(event) ?? [])]) listener(snapshot) },
    on(event, listener) {
      if (!listeners.has(event)) listeners.set(event, new Set())
      listeners.get(event).add(listener)
      disposers.push(() => listeners.get(event).delete(listener))
    },
    effect: (effect) => { const dispose = effect(); if (dispose) disposers.push(dispose) },
    locale: { register: () => () => {} },
    slots: {
      inject: (slot, callback) => {
        requestedSlot = slot
        return callback()
      },
      register: (definition, component) => {
        row = { props: definition.inject(), component }
        registrations.push({ definition, component })
        return () => {}
      },
    },
  }
  const hostState = {
    preference: builtin, fontSize: 14,
    codeFontSize: 13, terminalFontSize: 13,
    textFontFamily: '', codeFontFamily: '', terminalFontFamily: '',
  }
  const host = {
    getSnapshot: () => ({ value: hostState }),
    subscribe: () => () => {},
    set: async (field, value) => { hostState[field] = value },
  }
  ctx.theme = new (RealThemeRuntime || ThemeRuntime)(ctx, host)
  const originalSetTheme = ctx.theme.setTheme
  plugin.apply(ctx)
  const settle = () => {
    for (let attempts = 0; attempts < 20; attempts++) {
      const tasks = [...timers].filter(([, task]) => task.delay === 0)
      if (tasks.length === 0) return
      for (const [id, task] of tasks) { timers.delete(id); task.callback() }
    }
    assert.fail('theme restoration did not settle')
  }
  return {
    plugin, ctx, storage, row, registrations, requestedSlot, settle, originalSetTheme,
    reload(preference) { hostState.preference = preference; ctx.theme.adopt(); settle() },
    dispose() { for (const dispose of disposers.reverse()) dispose() },
  }
}

test('client boots without the removed dsh-client-runtime module (#3)', () => {
  const app = boot()
  assert.deepEqual(Array.from(app.plugin.SKINS, ({ id }) => id), flavors)
  assert.deepEqual(Array.from(app.plugin.inject), ['slots', 'locale', 'theme'])
  assert.equal(app.row.props.getSkin(), 'system')
  app.dispose()
})

test('manifest requests the current renderer and plugin manager providers', () => {
  assert.deepEqual(pkg.dsh.client.inject, [
    '@deepseek-ai/dsh-client-ui-renderer', '@deepseek-ai/dsh-client-locale',
    '@deepseek-ai/dsh-client-ui-theme', '@deepseek-ai/dsh-client-ui-plugin-manager',
  ])
  assert.equal(pkg.engines.dsh, '^0.4.0-rc.1')
})

test('settings register in the plugin own Settings tab, not global Settings', () => {
  const app = boot()
  assert.equal(app.registrations.length, 1)
  assert.equal(app.requestedSlot, 'plugins.bundle.settings')
  assert.equal(app.registrations[0].definition.name, 'plugins.bundle.settings')
  assert.equal(app.registrations[0].definition.id, 'snowpalacetheme')
  assert.equal(app.registrations[0].definition.locale, 'settings.snowpalacetheme')
  app.dispose()
})

test('bundle settings render only for the Snow Palace bundle', () => {
  const app = boot()
  const snowPalace = {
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
  const render = (subject) => app.row.component({ t: (key) => key, ...app.row.props, subject })
  assert.notEqual(render(snowPalace), null, 'the Snow Palace bundle page receives the settings panel')
  assert.equal(render({ ...snowPalace, pkg: { ...snowPalace.pkg, name: 'other-theme' } }), null)
  assert.equal(render({ kind: 'bundle', pkg: { ...snowPalace.pkg, rows: [{ rowId: 'other', moduleName: 'other-theme', enabled: true }] } }), null)
  assert.equal(render({ kind: 'row', pkg: snowPalace.pkg, row: snowPalace.pkg.rows[0] }), null)
  assert.equal(render({ kind: 'item', id: 'other' }), null)
  assert.equal(render(undefined), null)
  app.dispose()
})

test('shipped bundle and theme JSONs match the template', () => {
  const template = readFileSync(new URL('lib/client.tpl.js', root), 'utf8')
  const skins = flavors.map((id) => JSON.parse(readFileSync(new URL(`themes/${id}.json`, root), 'utf8')))
  const normalize = (text) => text.replaceAll('\r\n', '\n')
  assert.equal(normalize(source), normalize(template.replace('__SKINS__', JSON.stringify(skins, null, 2))))
})

for (const builtin of ['system', 'light', 'dark']) {
  test(`saved skin survives repeated settings reloads adopting ${builtin} (#2)`, () => {
    const app = boot('snowpalace-mocha', builtin)
    for (let i = 0; i < 8; i++) app.reload(builtin)
    assert.equal(app.row.props.getSkin(), 'snowpalace-mocha')
    app.dispose()
  })
}

test('picker notifies subscribers and Default stays off after a synchronous theme event (#2)', () => {
  const app = boot()
  let updates = 0
  const unsubscribe = app.row.props.subscribeSkin(() => updates++)
  app.row.props.setSkin('snowpalace-frappe')
  app.settle()
  assert.equal(app.storage.get(storageKey), 'snowpalace-frappe')
  assert.equal(app.row.props.getSkin(), 'snowpalace-frappe')
  assert.equal(updates, 1)
  app.row.props.setSkin('system')
  app.settle()
  assert.equal(app.storage.get(storageKey), 'system')
  assert.equal(app.row.props.getSkin(), 'system')
  unsubscribe()
  const before = updates
  app.ctx.theme.setTheme('dark')
  assert.equal(updates, before)
  app.dispose()
})

for (const builtin of ['light', 'dark', 'system']) {
  test(`explicit Appearance choice ${builtin} takes priority over the saved skin`, () => {
    const app = boot('snowpalace-mocha')
    app.ctx.theme.setTheme(builtin)
    app.settle()
    assert.equal(app.row.props.getSkin(), builtin)
    assert.equal(app.storage.get(storageKey), 'system', 'an explicit built-in choice is remembered as Default')
    app.dispose()
  })
}

test('another plugin theme stays selected', () => {
  const app = boot('snowpalace-mocha')
  const unregister = app.ctx.theme.register({ id: 'other-theme', colorScheme: 'dark', tokens: {} })
  app.ctx.theme.setTheme('other-theme')
  app.settle()
  assert.equal(app.row.props.getSkin(), 'other-theme')
  assert.equal(app.storage.get(storageKey), 'system')
  unregister()
  app.dispose()
})

test('delayed durable hydration respects an explicit System choice', async () => {
  let resolveState
  const durableState = new Promise((resolve) => { resolveState = resolve })
  const app = boot(null, 'system', durableState)
  app.ctx.theme.setTheme('system')
  resolveState({ skin: 'snowpalace-mocha' })
  await new Promise((resolve) => setImmediate(resolve))
  app.settle()
  assert.equal(app.row.props.getSkin(), 'system')
  assert.equal(app.storage.get(storageKey), 'system')
  app.dispose()
})

test('durable skin hydrates when no theme has been selected', async () => {
  const app = boot(null, 'system', Promise.resolve({ skin: 'snowpalace-mocha' }))
  await new Promise((resolve) => setImmediate(resolve))
  app.settle()
  assert.equal(app.row.props.getSkin(), 'snowpalace-mocha')
  assert.equal(app.storage.get(storageKey), 'snowpalace-mocha')
  app.dispose()
})

test('a brand-new profile starts on Mocha', async () => {
  const app = boot(null, 'system', Promise.resolve({ version: 3, initialized: false }))
  await new Promise((resolve) => setImmediate(resolve))
  await new Promise((resolve) => setImmediate(resolve))
  app.settle()
  assert.equal(app.row.props.getSkin(), 'snowpalace-mocha')
  assert.equal(app.storage.get(storageKey), 'snowpalace-mocha')
  app.dispose()
})

test('an existing state file without a skin preserves the explicit Default', async () => {
  const app = boot(null, 'system', Promise.resolve({ version: 3, initialized: true }))
  await new Promise((resolve) => setImmediate(resolve))
  await new Promise((resolve) => setImmediate(resolve))
  app.settle()
  assert.equal(app.row.props.getSkin(), 'system')
  assert.equal(app.storage.has(storageKey), false)
  app.dispose()
})

test('Mocha uses the Codex-style primary foreground', () => {
  const mocha = JSON.parse(readFileSync(new URL('themes/snowpalace-mocha.json', root), 'utf8'))
  assert.equal(mocha.tokens['--dsw-alias-label-primary'], '#f8f8f2')
  assert.equal(mocha.tokens['--dsw-alias-label-primary-bluish'], '#f8f8f2')
  assert.equal(mocha.tokens['--shiki-foreground'], '#f8f8f2')
  assert.equal(mocha.tokens['--dsw-alias-bg-base'], '#1e1e2e')
  const tui = JSON.parse(readFileSync(new URL('themes/tui/snowpalace-mocha.json', root), 'utf8'))
  assert.equal(tui.colors.text, '#f8f8f2')
  assert.equal(tui.colors.syntaxVariable, '#f8f8f2')
})

test('delayed durable hydration does not revive a skin after choosing another plugin', async () => {
  let resolveState
  const durableState = new Promise((resolve) => { resolveState = resolve })
  const app = boot(null, 'system', durableState)
  const unregister = app.ctx.theme.register({ id: 'other-theme', colorScheme: 'dark', tokens: {} })
  app.ctx.theme.setTheme('other-theme')
  resolveState({ skin: 'snowpalace-mocha' })
  await new Promise((resolve) => setImmediate(resolve))
  app.settle()
  assert.equal(app.row.props.getSkin(), 'other-theme')
  assert.equal(app.storage.get(storageKey), 'system')
  app.reload('system')
  assert.equal(app.row.props.getSkin(), 'system')
  unregister()
  app.dispose()
})

test('custom colors are a per-preset override layer that resets to the preset', () => {
  const app = boot('snowpalace-dracula')
  app.row.props.setColor('accent', '#ff0000')
  app.settle()
  const layer = app.ctx.theme.overrides.get('snowpalacetheme:colors')
  assert.ok(layer, 'the custom layer is installed')
  assert.equal(layer.tokens['--dsw-alias-brand-primary'].dark, '#ff0000')
  assert.equal(layer.tokens['--dsw-alias-label-on-color'].dark, '#000000')
  assert.equal(JSON.parse(app.storage.get(colorsKey))['snowpalace-dracula'].accent, '#ff0000')
  assert.equal(app.row.props.getColors()['snowpalace-dracula'].accent, '#ff0000')
  app.row.props.setSkin('system')
  app.settle()
  assert.equal(app.ctx.theme.overrides.size, 0, 'Default drops the layer')
  app.row.props.setSkin('snowpalace-dracula')
  app.settle()
  assert.equal(app.ctx.theme.overrides.get('snowpalacetheme:colors').tokens['--dsw-alias-brand-primary'].dark, '#ff0000')
  app.row.props.resetColors()
  app.settle()
  assert.equal(app.ctx.theme.overrides.size, 0)
  assert.equal(app.storage.has(colorsKey), false)
  app.dispose()
})

test('custom colors do not leak between presets', () => {
  const app = boot('snowpalace-mocha')
  app.row.props.setColor('background', '#101010')
  app.settle()
  app.row.props.setSkin('snowpalace-latte')
  app.settle()
  assert.equal(app.ctx.theme.overrides.size, 0, 'Latte has no custom entry')
  app.row.props.setColor('foreground', '#f0f0f0')
  app.settle()
  assert.equal(JSON.parse(app.storage.get(colorsKey))['snowpalace-latte'].foreground, '#f0f0f0')
  app.row.props.setSkin('snowpalace-mocha')
  app.settle()
  assert.equal(app.ctx.theme.overrides.get('snowpalacetheme:colors').tokens['--dsw-alias-bg-base'].dark, '#101010')
  app.dispose()
})

test('derived custom tokens stay readable and cover the editable roles', () => {
  const app = boot()
  const skin = app.plugin.SKINS.find(({ id }) => id === 'snowpalace-dracula')
  const tokens = app.plugin.deriveCustomTokens(skin, { accent: '#ff0000', background: '#101010', foreground: '#f0f0f0' })
  assert.equal(tokens['--dsw-alias-bg-base'].dark, '#101010')
  assert.equal(tokens['--dsw-alias-label-primary'].dark, '#f0f0f0')
  assert.equal(tokens['--dsw-alias-brand-primary'].dark, '#ff0000')
  assert.ok(tokens['--dsw-alias-bg-layer-1'], 'surface layers follow the background')
  assert.ok(tokens['--dsw-alias-label-secondary'], 'muted text follows the foreground')
  assert.ok(app.plugin.contrastRatio('#f0f0f0', '#101010') > 7)
  assert.equal(JSON.stringify(app.plugin.sanitizeColorState({ 'snowpalace-mocha': { accent: '#ABCDEF', background: '#101010', foreground: '#ffffff' }, junk: {} })), JSON.stringify({ 'snowpalace-mocha': { accent: '#abcdef', background: '#101010', foreground: '#ffffff' } }))
  app.dispose()
})

test('durable state hydrates custom colors for the selected preset', async () => {
  const app = boot(null, 'system', Promise.resolve({
    skin: 'snowpalace-mocha',
    colors: { 'snowpalace-mocha': { accent: '#ff0000', background: '#101010', foreground: '#f0f0f0' } },
  }))
  await new Promise((resolve) => setImmediate(resolve))
  await new Promise((resolve) => setImmediate(resolve))
  app.settle()
  assert.equal(app.row.props.getSkin(), 'snowpalace-mocha')
  assert.equal(app.ctx.theme.overrides.get('snowpalacetheme:colors').tokens['--dsw-alias-brand-primary'].dark, '#ff0000')
  assert.equal(JSON.parse(app.storage.get(colorsKey))['snowpalace-mocha'].background, '#101010')
  app.dispose()
})

test('teardown restores the original theme setter', () => {
  const app = boot()
  app.dispose()
  assert.equal(app.ctx.theme.setTheme, app.originalSetTheme)
})
