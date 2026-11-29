/**
 * dsh-snowpalacetheme — host half.
 *
 * One exact webServer route: `/snowpalacetheme/state` (GET / PUT) holds the
 * durable copy of the browser's choices — the selected Snow Palace flavor,
 * the global-font state, and per-preset custom colors — in a small JSON file
 * under `$DSH_HOME` (`snowpalacetheme-state.json`), written atomically (temp +
 * rename). The browser localStorage is the instant layer; this file survives
 * DSH Desktop's random per-launch loopback port, where localStorage (scoped
 * per origin, port included) always starts empty.
 *
 * Only owned values are persisted: an earlier build also stored a glass-layer
 * block, and the writer keeps just the known keys so a state file written back
 * then is rewritten clean on the next save.
 *
 * `webServer` is a hard inject dependency so this half only activates where
 * the service is live (headless profiles have none and stay inert).
 */
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'

export const name = 'dsh-snowpalacetheme'
export const inject = ['webServer']

const STATE_PATH = '/snowpalacetheme/state'
const STATE_FILENAME = 'snowpalacetheme-state.json'
/** Highest state schema this build understands. */
const STATE_VERSION = 3
const COLOR_ROLES = ['accent', 'background', 'foreground']
const COLOR_RE = /^#[0-9a-f]{6}$/i

function dshHome() {
  return process.env.DSH_HOME || join(homedir(), '.dsh')
}

function stateFilePath() {
  return join(dshHome(), STATE_FILENAME)
}

/** Keep only the fields this build owns (drops legacy/unknown blocks). */
function sanitizeState(parsed) {
  if (typeof parsed !== 'object' || parsed === null) return { version: STATE_VERSION }
  const state = { version: STATE_VERSION }
  if (typeof parsed.skin === 'string') state.skin = parsed.skin
  if (typeof parsed.font === 'object' && parsed.font !== null) state.font = parsed.font
  if (typeof parsed.colors === 'object' && parsed.colors !== null && !Array.isArray(parsed.colors)) {
    const colors = {}
    for (const [id, entry] of Object.entries(parsed.colors).slice(0, 32)) {
      if (!/^[a-z0-9-]+$/.test(id)) continue
      if (typeof entry !== 'object' || entry === null) continue
      const value = {}
      for (const role of COLOR_ROLES) {
        if (typeof entry[role] === 'string' && COLOR_RE.test(entry[role])) value[role] = entry[role].toLowerCase()
      }
      if (Object.keys(value).length === COLOR_ROLES.length) colors[id] = value
    }
    if (Object.keys(colors).length > 0) state.colors = colors
  }
  return state
}

/** Read the durable state; absent or unparseable means none yet. */
function readDurableState() {
  try {
    return sanitizeState(JSON.parse(readFileSync(stateFilePath(), 'utf8')))
  } catch {
    return null
  }
}

/** Write atomically: temp file + rename over the target (mode 0600 keeps
 *  the preference private; a failed rename leaves the previous file). */
function writeDurableState(state) {
  const path = stateFilePath()
  mkdirSync(dirname(path), { recursive: true })
  const tmp = `${path}.tmp`
  writeFileSync(tmp, `${JSON.stringify(state, null, 2)}\n`, { mode: 0o600 })
  renameSync(tmp, path)
}

function json(res, status, payload) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(payload))
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (chunk) => {
      data += chunk
    })
    req.on('end', () => resolve(data))
    req.on('error', reject)
  })
}

/** Cordis entry: register the route and release it on teardown. */
export function apply(ctx) {
  const webServer = ctx.get('webServer')
  if (webServer === undefined) return
  const disposers = [
    webServer.register({
      kind: 'exact',
      path: STATE_PATH,
      handler: async (req, res) => {
        if (req.method === 'GET') {
          const state = readDurableState()
          json(res, 200, state === null ? { version: STATE_VERSION, initialized: false } : { ...state, initialized: true })
          return
        }
        if (req.method === 'PUT') {
          try {
            const parsed = JSON.parse(await readBody(req))
            if (typeof parsed !== 'object' || parsed === null) throw new Error('bad body')
            writeDurableState(sanitizeState(parsed))
            json(res, 200, { ok: true })
          } catch (error) {
            json(res, 400, { ok: false, error: error instanceof Error ? error.message : String(error) })
          }
          return
        }
        json(res, 405, { ok: false, error: 'method not allowed' })
      },
    }),
  ]
  ctx.effect(() => () => {
    for (const dispose of disposers) dispose()
  }, 'dsh-snowpalacetheme: host routes')
}
