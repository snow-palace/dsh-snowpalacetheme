/**
 * dsh-snowpalacetheme — real-GUI verifier for the global-font feature.
 *
 * Drives the running dsh Web GUI in headless Edge over the DevTools protocol
 * (mints the loopback session cookie from this machine's credential record, the
 * same cookie the user's browser holds) and checks the feature where it
 * actually has to work:
 *
 *   - the resident stylesheet and the html gate are live on the real page;
 *   - getComputedStyle on real UI nodes (body, a button, an input, code)
 *     resolves to the JetBrains Maple Mono stack;
 *   - the family really is installed on this machine (canvas metrics vs the
 *     generic baselines), so the page is not silently rendering a fallback;
 *   - Plugins → Snow Palace themes → Settings exposes the global-font switch,
 *     and that switch turns the whole layer off and back on (computed font
 *     follows); the picker and per-preset color editor live in the same tab;
 *   - a screenshot is written for the record.
 *
 * Usage: node tools/verify-gui.mjs [--url http://127.0.0.1:19387] [--out shot.png] [--keep-open]
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash, createHmac } from 'node:crypto'
import { spawn } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const argv = process.argv.slice(2)
const flag = (name, fallback) => {
  const at = argv.indexOf(`--${name}`)
  return at === -1 ? fallback : argv[at + 1] ?? true
}
const url = new URL(String(flag('url', 'http://127.0.0.1:19387')))
const output = String(flag('out', join(here, 'gui-font.png')))
const keepOpen = argv.includes('--keep-open')
const port = Number(flag('port', 9334))

/** First existing Chromium-based browser, or null. */
function findBrowser() {
  const candidates = [
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ]
  for (const candidate of candidates) if (existsSync(candidate)) return candidate
  return null
}

/** This machine's dsh home, as the running server sees it. */
function dshHome() {
  return process.env.DSH_HOME ?? join(process.env.USERPROFILE ?? process.env.HOME ?? '.', '.dsh')
}

/** Mint the loopback browser-session cookie the web server's auth guard accepts. */
async function sessionCookie() {
  const home = dshHome()
  const credentials = join(home, '.credentials.yaml')
  if (!existsSync(credentials)) throw new Error(`no credential record at ${credentials}; open the GUI once from a browser instead`)
  const source = readFileSync(credentials, 'utf8')
  const yamlUrl = [
    join(home, 'profiles', 'node_modules', 'js-yaml', 'index.js'),
    join(home, 'profiles', 'web', 'node_modules', 'js-yaml', 'index.js'),
    join(home, 'profiles', 'desktop', 'node_modules', 'js-yaml', 'index.js'),
  ].find((candidate) => existsSync(candidate))
  let secret
  if (yamlUrl !== undefined) {
    const yaml = (await import(pathToFileURL(yamlUrl).href)).default
    const doc = yaml.load(source)
    secret = doc?.records?.['client-connection/browser-session']?.payload?.secret
  } else {
    // DSH does not ship js-yaml in every profile layout. This record is a
    // simple block mapping, so read only the browser-session secret locally
    // without printing the credential file.
    const record = source.match(/client-connection\/browser-session:[\s\S]*?payload:\s*\n(?:\s+\w+: [^\n]*\n)*?\s+secret:\s*['"]?([^'"\r\n]+)/u)
    secret = record?.[1]?.trim()
  }
  if (typeof secret !== 'string') throw new Error('no browser-session secret in the credential record')
  const decode = (value) => Buffer.from(value.replaceAll('-', '+').replaceAll('_', '/') + '='.repeat((4 - (value.length % 4)) % 4), 'base64')
  const encode = (value) => Buffer.from(value).toString('base64').replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/u, '')
  const authority = url.host
  const now = Date.now()
  const body = encode(Buffer.from(JSON.stringify({ version: 1, authority, issuedAt: now, expiresAt: now + 3_600_000 }), 'utf8'))
  const name = 'dsh-auth-' + encode(createHash('sha256').update(authority).digest())
  const value = `v1.${body}.${encode(createHmac('sha256', decode(secret)).update(body).digest())}`
  return { name, value }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const failures = []
const report = (label, ok, detail = '') => {
  if (!ok) failures.push(label)
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail === '' ? '' : ` — ${detail}`}`)
}
/** Informational line: a machine fact, not a pass/fail of the plugin. */
const info = (label, detail = '') => console.log(`note ${label}${detail === '' ? '' : ` — ${detail}`}`)

const browser = findBrowser()
if (browser === null) throw new Error('no Chromium-based browser found')
const profileDir = join(process.env.TEMP ?? '/tmp', `dsh-font-check-${process.pid}`)
const child = spawn(browser, [
  '--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars',
  `--remote-debugging-port=${port}`, `--user-data-dir=${profileDir}`, '--window-size=1400,1100', 'about:blank',
], { stdio: 'ignore' })

/** Wait for the page target this browser exposes. */
async function pageTarget() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()
      const page = list.find((target) => target.type === 'page' && target.webSocketDebuggerUrl !== undefined)
      if (page !== undefined) return page
    } catch {
      // not listening yet
    }
    await sleep(250)
  }
  throw new Error('the browser exposed no page target')
}

const target = await pageTarget()
const socket = new WebSocket(target.webSocketDebuggerUrl)
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true })
  socket.addEventListener('error', reject, { once: true })
})
let nextId = 1
const pending = new Map()
socket.addEventListener('message', (event) => {
  const message = JSON.parse(event.data)
  const entry = pending.get(message.id)
  if (entry === undefined) return
  pending.delete(message.id)
  if (message.error !== undefined) entry.reject(new Error(JSON.stringify(message.error)))
  else entry.resolve(message.result)
})
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = nextId++
  pending.set(id, { resolve, reject })
  socket.send(JSON.stringify({ id, method, params }))
})
const evaluate = async (expression) => {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (result.exceptionDetails !== undefined) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text)
  return result.result.value
}

/** Measure the live page's font resolution. */
const probeExpression = `(() => {
  const probeTags = ['body', 'button', 'input', 'textarea', 'code', 'pre', 'h1', 'kbd', 'span'];
  const computed = {};
  const scratch = document.createElement('div');
  scratch.setAttribute('data-dsh-verify-probe', '');
  scratch.style.position = 'fixed';
  scratch.style.opacity = '0';
  scratch.style.pointerEvents = 'none';
  document.body.appendChild(scratch);
  for (const tag of probeTags) {
    const node = tag === 'body' ? document.body : scratch.appendChild(document.createElement(tag));
    computed[tag] = getComputedStyle(node).fontFamily;
  }
  scratch.remove();

  const context = document.createElement('canvas').getContext('2d');
  const sample = 'mmmwwwiiiWWW0123中文字形';
  const widthOf = (font) => { context.font = font; return context.measureText(sample).width; };
  const baselines = ['monospace', 'serif', 'sans-serif'].map((generic) => widthOf('72px ' + generic));
  const families = ['JetBrains Maple Mono', 'Maple Mono', 'Maple Mono NF', 'Maple Mono Normal NF CN'];
  const installed = {};
  for (const family of families) {
    const width = widthOf('72px "' + family + '", monospace');
    installed[family] = baselines.every((baseline) => Math.abs(width - baseline) > 0.5);
  }
  const adopted = [...document.adoptedStyleSheets];
  const diagRaw = localStorage.getItem('dsh-snowpalacetheme:font-diag');
  return {
    gate: document.documentElement.dataset.dshFont ?? null,
    adoptedSheets: adopted.length,
    sheetRules: adopted.reduce((total, sheet) => total + sheet.cssRules.length, 0),
    styleTag: document.getElementById('dsh-snowpalacetheme-font') !== null,
    tokenInline: document.documentElement.style.getPropertyValue('--dsw-font-family'),
    tokenPriority: document.documentElement.style.getPropertyPriority('--dsw-font-family'),
    tokenComputed: getComputedStyle(document.documentElement).getPropertyValue('--dsw-font-family'),
    diag: diagRaw === null ? null : JSON.parse(diagRaw),
    computed,
    installed,
    baselines,
  };
})()`

try {
  const cookie = await sessionCookie()
  await send('Network.enable')
  await send('Page.enable')
  await send('Network.setCookie', { name: cookie.name, value: cookie.value, domain: url.hostname, path: '/' })
  await send('Page.navigate', { url: url.href })

  let probe = null
  for (let attempt = 0; attempt < 40; attempt += 1) {
    await sleep(500)
    try {
      probe = await evaluate(probeExpression)
    } catch {
      continue
    }
    if (probe !== null && probe.sheetRules >= 2) break
  }

  report('the GUI opened', (await evaluate('document.title')) !== '', await evaluate('document.title'))
  report('the font rules are live in the page through the CSSOM', probe !== null && probe.adoptedSheets === 1 && probe.sheetRules >= 2, probe === null ? '' : `adopted=${probe.adoptedSheets} rules=${probe.sheetRules} styleElement=${probe.styleTag}`)
  report('the html gate is on by default', probe !== null && probe.gate === 'on', String(probe === null ? null : probe.gate))
  report('the family tokens are written on :root as inline !important properties', probe !== null && probe.tokenPriority === 'important' && String(probe.tokenInline).startsWith('"JetBrains Maple Mono"'), probe === null ? '' : `${probe.tokenPriority} ${String(probe.tokenInline).slice(0, 70)}`)
  report('the plugin reports its own computed state (desktop-window channel)', probe !== null && probe.diag !== null && probe.diag.gate === 'on' && probe.diag.constructed === true && probe.diag.rules >= 2 && probe.diag.tokenPriority === 'important', probe === null || probe.diag === null ? '' : JSON.stringify(probe.diag).slice(0, 200))
  if (probe !== null && probe.diag !== null) {
    info('the layer\'s own report', `inlineStyleTakesEffect=${probe.diag.inlineStyleTakesEffect} tokenTakebacks=${probe.diag.tokenTakebacks} lastForeignToken=${JSON.stringify(probe.diag.lastForeignToken)} shadowRoots=${probe.diag.shadowRoots} frames=${probe.diag.frames} frameFont=${JSON.stringify(probe.diag.frameFont)} sidebarFont=${JSON.stringify(probe.diag.sidebarFont)}`)
  }
  report('an inline <style> element still takes effect here (no CSP refusal in this window)', probe !== null && probe.diag !== null && probe.diag.inlineStyleTakesEffect === true, probe === null || probe.diag === null ? '' : String(probe.diag.inlineStyleTakesEffect))
  report('the frame and sidebar compute the stack too', probe !== null && probe.diag !== null && [probe.diag.frameFont, probe.diag.sidebarFont].every((value) => value === null || String(value).startsWith('"JetBrains Maple Mono"')))
  const stack = probe === null ? '' : String(probe.computed.body)
  report('body computes to the requested stack', stack.startsWith('"JetBrains Maple Mono", "Maple Mono"'), stack.slice(0, 120))
  for (const tag of ['body', 'button', 'input', 'textarea', 'code', 'pre', 'h1', 'kbd', 'span']) {
    const value = probe === null ? '' : String(probe.computed[tag])
    report(`<${tag}> follows the stack`, value.startsWith('"JetBrains Maple Mono"'), value.slice(0, 90))
  }
  report('JetBrains Maple Mono resolves to an installed face (not a fallback)', probe !== null && probe.installed['JetBrains Maple Mono'] === true, probe === null ? '' : `probed=${JSON.stringify(probe.installed)} baselines=${JSON.stringify(probe.baselines)}`)
  const mapleAliases = ['Maple Mono', 'Maple Mono NF', 'Maple Mono Normal NF CN']
  const installedAliases = probe === null ? [] : mapleAliases.filter((family) => probe.installed[family] === true)
  report('at least one Maple Mono build is installed as the fallback', installedAliases.length > 0, `installed=${JSON.stringify(installedAliases)}`)
  info(`the typed fallback name "Maple Mono" is ${probe !== null && probe.installed['Maple Mono'] === true ? 'registered' : 'not a registered family name on this machine'}`, `registered Maple builds=${JSON.stringify(installedAliases)} — the row shows the same per-name status, and the stack tail keeps the chain working`)

  // The plugin must leave the built-in design alone: no glass/glow gate or
  // seam marker anywhere, no second stylesheet, no material override on the
  // shell. This is the live counterpart of the offline "minimal surface"
  // section.
  const surface = await evaluate(`(() => {
    const root = document.documentElement;
    const markers = ['data-dsh-glass', 'data-dsh-glass-frame', 'data-dsh-glass-sidebar-root', 'data-dsh-glass-surface', 'data-dsh-glass-trajectory', 'data-dsh-glass-details', 'data-dsh-glass-inputbar', 'data-dsh-glass-add', 'data-dsh-glass-stats', 'data-dsh-glass-fade', 'data-dsh-glow', 'data-diff-kind'];
    const residueAttrs = markers.filter((name) => root.hasAttribute(name) || document.querySelector('[' + name + ']') !== null);
    const sheets = [...document.querySelectorAll('style')].map((el) => el.textContent ?? '');
    const frame = document.querySelector('[class$="_frame"]');
    const bubble = document.querySelector('[class$="_userStack"] [class$="_bubble"]');
    return {
      residueAttrs,
      pluginSheets: sheets.filter((text) => text.includes('data-dsh-font') || text.includes('dsh-snowpalacetheme')).length,
      fontStyleElements: document.getElementById('dsh-snowpalacetheme-font') !== null ? 1 : 0,
      adoptedSheets: document.adoptedStyleSheets.length,
      effectSheets: sheets.filter((text) => text.includes('data-dsh-glass') || text.includes('data-dsh-glow') || text.includes(':not(#dsh-snowpalacetheme)')).length,
      frameImage: frame === null ? 'no-frame' : getComputedStyle(frame).backgroundImage,
      bubbleShadow: bubble === null ? 'no-bubble' : getComputedStyle(bubble).boxShadow
    };
  })()`)
  report('no glass / glow gate or seam marker survives in the live DOM', surface.residueAttrs.length === 0, JSON.stringify(surface.residueAttrs))
  report('the font layer rides the CSSOM, with no injected <style> element', surface.pluginSheets === 0 && surface.fontStyleElements === 0 && surface.adoptedSheets === 1, `plugin stylesheets=${surface.pluginSheets} font elements=${surface.fontStyleElements} adopted=${surface.adoptedSheets}`)
  report('no effect stylesheet (glass / glow / surface tint) is present', surface.effectSheets === 0, `effect stylesheets=${surface.effectSheets}`)
  report('the frame keeps the stock background (no glow gradient)', !String(surface.frameImage).includes('radial-gradient'), String(surface.frameImage).slice(0, 110))
  report('user bubbles carry no injected glow shadow', !String(surface.bubbleShadow).includes('color-mix'), String(surface.bubbleShadow).slice(0, 110))

  // A fresh session can open with the "preview build" notice (or another
  // first-run modal) on top of the shell; its backdrop swallows the settings
  // click. Dismiss anything with a plain continue-style button first.
  const dismissOverlays = async () => {
    const labels = ['继续', 'Continue', '知道了', 'Got it', '确定', 'OK', '关闭', 'Close']
    return evaluate(`(() => {
      const labels = ${JSON.stringify(labels)};
      const buttons = [...document.querySelectorAll('button, [role="button"]')];
      const hit = buttons.find((el) => labels.includes((el.textContent ?? '').trim()));
      if (hit === undefined) return 'none';
      hit.click();
      return 'clicked:' + (hit.textContent ?? '').trim();
    })()`)
  }
  const dismissed = await dismissOverlays()
  if (dismissed !== 'none') {
    info('dismissed a first-run overlay', String(dismissed))
    await sleep(800)
  }

  // The controls live in the plugin's own Settings tab under Plugins, not in
  // DSH's global Settings. Open that tab on every fresh page load.
  const clickPlugins = `(() => {
    const hit = [...document.querySelectorAll('button, [role="button"], a')].find((el) => ['插件', 'Plugins'].includes((el.textContent ?? '').trim()));
    if (hit === undefined) return false;
    hit.click();
    return true;
  })()`
  const clickSnowPalace = `(() => {
    const hit = [...document.querySelectorAll('button, [role="button"], a')].find((el) => ['Snow Palace 主题', 'Snow Palace themes'].includes((el.textContent ?? '').trim()));
    if (hit === undefined) return false;
    hit.click();
    return true;
  })()`
  const clickPluginSettings = `(() => {
    const hit = [...document.querySelectorAll('[role="tab"], button')].find((el) => ['设置', 'Settings'].includes((el.textContent ?? '').trim()));
    if (hit === undefined) return false;
    hit.click();
    return true;
  })()`
  const actionState = async () => evaluate(`(() => {
    const tabs = [...document.querySelectorAll('[role="tab"]')];
    return {
      title: document.title,
      selectedTab: tabs.find((tab) => tab.getAttribute('aria-selected') === 'true' && ['设置', 'Settings'].includes((tab.textContent ?? '').trim()))?.textContent.trim() ?? null,
      hasSnowPalaceTitle: document.body.innerText.includes('Snow Palace 主题') || document.body.innerText.includes('Snow Palace themes'),
      hasFontSwitch: [...document.querySelectorAll('[role="switch"]')].some((el) => ['启用全局字体', 'Enable global font'].includes(el.getAttribute('aria-label'))),
    };
  })()`)
  const openThemeSettings = async () => {
    for (let attempt = 0; attempt < 15; attempt += 1) {
      await dismissOverlays()
      await evaluate(clickPlugins)
      await sleep(500)
      if (await evaluate(clickSnowPalace)) break
    }
    await sleep(700)
    for (let attempt = 0; attempt < 10; attempt += 1) {
      await evaluate(clickPluginSettings)
      await sleep(500)
      const state = await actionState()
      if (state.hasSnowPalaceTitle && state.hasFontSwitch) return state
    }
    return actionState()
  }

  const findSwitch = `(() => {
    const hit = [...document.querySelectorAll('[role="switch"]')].find((el) => ['启用全局字体', 'Enable global font'].includes(el.getAttribute('aria-label')));
    if (hit === undefined) return null;
    hit.scrollIntoView({ block: 'center' });
    const block = hit.parentElement?.parentElement ?? hit;
    return {
      checked: hit.getAttribute('aria-checked'),
      text: block.textContent ?? '',
      hint: (block.textContent ?? '').includes('回退链实际命中'),
      alias: (block.textContent ?? '').includes('Maple Mono Normal NF CN')
    };
  })()`

  let openSettings = null
  let switchState = null
  for (let attempt = 0; attempt < 4 && switchState === null; attempt += 1) {
    if (attempt > 0) {
      await dismissOverlays()
      await sleep(700)
    }
    openSettings = await openThemeSettings()
    switchState = await evaluate(findSwitch)
  }
  report('the Snow Palace plugin Settings tab exposes the global-font switch', switchState !== null && ['设置', 'Settings'].includes(openSettings?.selectedTab), `page=${JSON.stringify(openSettings)} state=${JSON.stringify(switchState)}`)
  report('the plugin Settings page reports the layer as on', switchState !== null && switchState.checked === 'true')
  const rowText = switchState === null ? '' : String(switchState.text)
  report('the plugin Settings tab renders the requested families', rowText.includes('JetBrains Maple Mono') && rowText.includes('Maple Mono'))
  report('the plugin Settings tab names the family the fallback chain actually hits', switchState !== null && switchState.hint === true && switchState.alias === true, rowText.slice(-200))
  report('the plugin Settings tab no longer offers the glow / glass / update sections', switchState !== null && ['粉彩光效', '玻璃拟态', '磨砂', '检查更新'].every((label) => !rowText.includes(label)), rowText.slice(-160))

  if (switchState !== null) {
    await evaluate(`(() => { [...document.querySelectorAll('[role="switch"]')].find((el) => el.getAttribute('aria-label') === '启用全局字体').click(); return true; })()`)
    await sleep(900)
    const off = await evaluate(`(() => ({ gate: document.documentElement.dataset.dshFont ?? null, body: getComputedStyle(document.body).fontFamily }))()`)
    report('the switch turns the layer off', off.gate === null && !String(off.body).startsWith('"JetBrains Maple Mono"'), JSON.stringify(off).slice(0, 160))
    await evaluate(`(() => { [...document.querySelectorAll('[role="switch"]')].find((el) => el.getAttribute('aria-label') === '启用全局字体').click(); return true; })()`)
    await sleep(900)
    const on = await evaluate(`(() => ({ gate: document.documentElement.dataset.dshFont ?? null, body: getComputedStyle(document.body).fontFamily }))()`)
    report('the switch turns the layer back on', on.gate === 'on' && String(on.body).startsWith('"JetBrains Maple Mono"'), JSON.stringify(on).slice(0, 160))
  }

  // Custom colors: the panel's two-layer promise (preset + override) is only
  // true if the real ThemeRuntime applies the derived layer and a preset
  // switch drops/reapplies it per preset.
  const findColorPanel = `(() => {
    const sel = [...document.querySelectorAll('select')].find((el) => el.getAttribute('aria-label') === '选择 Snow Palace 主题');
    if (sel === undefined) return { found: false, text: document.body.innerText.slice(0, 300) };
    sel.scrollIntoView({ block: 'center' });
    const rowText = sel.parentElement?.parentElement?.parentElement?.textContent ?? '';
    return {
      found: true,
      value: sel.value,
      text: rowText,
      colorInputs: document.querySelectorAll('input[type="color"]').length,
      hexInputs: [...document.querySelectorAll('input[type="text"]')].filter((el) => el.id.startsWith('dsh-snowpalace-color-')).length
    };
  })()`
  const colorPanel = await evaluate(findColorPanel)
  const colorPanelReady = colorPanel.found === true && colorPanel.colorInputs === 3 && colorPanel.hexInputs === 3
  report('the plugin Settings tab exposes the preset selector and color editor', colorPanel.found === true && (colorPanelReady || String(colorPanel.text).includes('选择一个 Snow Palace 预设后即可单独调色')), JSON.stringify(colorPanel).slice(0, 300))

  const chooseTheme = (id) => evaluate(`(() => {
    const sel = [...document.querySelectorAll('select')].find((el) => el.getAttribute('aria-label') === '选择 Snow Palace 主题');
    if (sel === undefined) return 'not-found';
    const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set;
    setter.call(sel, ${JSON.stringify(id)});
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    return sel.value;
  })()`)
  const setColor = (role, value) => evaluate(`(() => {
    const input = document.getElementById('dsh-snowpalace-color-${role}');
    if (input === null) return 'not-found';
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    setter.call(input, ${JSON.stringify(value)});
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    return input.value;
  })()`)
  const readTokens = () => evaluate(`(() => {
    const body = getComputedStyle(document.body);
    const read = (name) => body.getPropertyValue(name).trim();
    return {
      brand: read('--dsw-alias-brand-primary'),
      background: read('--dsw-alias-bg-base'),
      foreground: read('--dsw-alias-label-primary'),
      layer1: read('--dsw-alias-bg-layer-1'),
      onColor: read('--dsw-alias-label-on-color'),
      customized: document.body.innerText.includes('已自定义'),
      lowContrast: document.body.innerText.includes('低于 AA')
    };
  })()`)

  if (colorPanel.found === true) {
    await chooseTheme('snowpalace-mocha')
    await sleep(900)
    const mocha = await readTokens()
    report('choosing a preset applies its base tokens live', mocha.brand === '#cba6f7' && mocha.background === '#1e1e2e' && mocha.foreground === '#f8f8f2' && mocha.customized === false, JSON.stringify(mocha))
    const editor = await evaluate(`(() => ({
      colors: document.querySelectorAll('input[type="color"]').length,
      hexes: [...document.querySelectorAll('input[type="text"]')].filter((el) => el.id.startsWith('dsh-snowpalace-color-')).length,
      labels: ['强调色', '背景', '前景'].every((label) => document.body.innerText.includes(label))
    }))()`)
    report('choosing a preset opens the accent/background/foreground editor', editor.colors === 3 && editor.hexes === 3 && editor.labels === true, JSON.stringify(editor))

    await setColor('accent', '#FF0000')
    await sleep(900)
    const accent = await readTokens()
    report('editing the accent applies a derived override layer live', accent.brand === '#ff0000' && accent.onColor === '#000000' && accent.customized === true, JSON.stringify(accent))
    report('editing only the accent leaves the preset background untouched', accent.background === '#1e1e2e' && accent.layer1 === '#181825', JSON.stringify(accent))

    await chooseTheme('snowpalace-dracula')
    await sleep(900)
    const dracula = await readTokens()
    report('a preset switch leaves the previous preset custom colors behind', dracula.brand === '#bd93f9' && dracula.background === '#282a36' && dracula.customized === false, JSON.stringify(dracula))

    await chooseTheme('snowpalace-mocha')
    await sleep(900)
    const restored = await readTokens()
    report('returning to the customized preset restores its layer', restored.brand === '#ff0000' && restored.customized === true, JSON.stringify(restored))

    await setColor('background', '#101010')
    await sleep(900)
    const dark = await readTokens()
    report('editing the background derives the surface layers live', dark.background === '#101010' && dark.layer1 === '#1a1a1a' && dark.foreground === '#f8f8f2', JSON.stringify(dark))
    await setColor('foreground', '#F0F0F0')
    await sleep(900)
    const lightText = await readTokens()
    report('editing the foreground derives the text ramp live', lightText.foreground === '#f0f0f0' && lightText.layer1 === '#1a1a1a', JSON.stringify(lightText))
    report('a readable pair reports AA', lightText.lowContrast === false, JSON.stringify(lightText))
    await setColor('foreground', '#111111')
    await sleep(900)
    const lowContrast = await readTokens()
    report('an unreadable pair surfaces the AA warning', lowContrast.foreground === '#111111' && lowContrast.lowContrast === true, JSON.stringify(lowContrast))

    await evaluate(`(() => { const button = [...document.querySelectorAll('button')].find((el) => el.textContent.trim() === '恢复预设'); if (button === undefined) return false; button.click(); return true; })()`)
    await sleep(900)
    const reset = await readTokens()
    report('restoring the preset removes the custom layer', reset.brand === '#cba6f7' && reset.customized === false, JSON.stringify(reset))

    const colorShot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true })
    writeFileSync(output.replace(/\.png$/u, '-colors.png'), Buffer.from(colorShot.data, 'base64'))

    // An explicit Default must be stored as a real choice, not mistaken for
    // "never picked anything" and replaced by Mocha on the next page load.
    await chooseTheme('system')
    await sleep(900)
    const chosenDefault = await evaluate(findColorPanel)
    report('Default can be selected after the preset editor', chosenDefault.found === true && chosenDefault.value === '', JSON.stringify(chosenDefault).slice(0, 200))
    await send('Page.reload', { ignoreCache: true })
    for (let attempt = 0; attempt < 20; attempt += 1) {
      await sleep(500)
      try {
        if ((await evaluate('document.readyState')) === 'complete') break
      } catch {
        // navigation still in progress
      }
    }
    await sleep(1500)
    await dismissOverlays()
    await openThemeSettings()
    const afterReload = await evaluate(findColorPanel)
    report('an explicit Default survives a reload instead of reverting to Mocha', afterReload.found === true && afterReload.value === '', JSON.stringify(afterReload).slice(0, 200))

    // Leave the scratch/user profile as it was before this verification.
    if (afterReload.found === true) {
      await chooseTheme(colorPanel.value)
      await sleep(500)
    }
  }

  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true })
  writeFileSync(output, Buffer.from(shot.data, 'base64'))
  console.log(`screenshot: ${output}`)
} finally {
  if (!keepOpen) {
    socket.close()
    child.kill()
  }
}

console.log(failures.length === 0 ? '\nGUI verified: the plugin Settings tab owns the theme and font controls, the global font is live, and the theme panel switches presets and applies per-preset custom colors' : `\n${failures.length} check(s) failed`)
process.exitCode = failures.length === 0 ? 0 : 1
