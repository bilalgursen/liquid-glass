// Starts the built playground (.output) and checks the server-rendered HTML: every component is
// there with its plain CSS fallback, nothing claims the glass is drawn, and the stylesheet is linked.
import { spawn } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const port = 3000 + Math.floor(Math.random() * 2000)
const server = spawn(process.execPath, [resolve(root, '.output/server/index.mjs')], { env: { ...process.env, PORT: String(port) }, stdio: 'inherit' })
const fail = (msg) => {
  console.error(`ssr-smoke: ${msg}`)
  server.kill()
  process.exit(1)
}
let html = ''
for (let i = 0; i < 50 && !html; i++) {
  await new Promise((r) => setTimeout(r, 200))
  html = await fetch(`http://localhost:${port}/`).then((r) => (r.ok ? r.text() : ''), () => '')
}
if (!html) fail('server did not answer')
const count = (re) => (html.match(re) ?? []).length
const checks = {
  'glass hosts': count(/data-glass-host/g) >= 4,
  'switches (role=switch)': count(/role="switch"/g) === 2,
  'checkbox (role=checkbox)': count(/role="checkbox"/g) === 1,
  'range inputs': count(/type="range"/g) === 2,
  'CSS fallbacks': count(/data-glass-fallback/g) >= 8,
  'tabs (radiogroup)': count(/role="radiogroup"/g) === 1,
  'badge marquee': html.includes('data-glass-marquee'),
  'no glass drawn on the server': !html.includes('data-glass-ready'),
  'stylesheet linked': /<link[^>]+rel="stylesheet"[^>]+\.css/.test(html),
  'author credited': html.includes('Bilal Abdullah Gürşen'),
  'toolbar (button group)': /role="toolbar"/.test(html),
  'action button droplet': html.includes('data-glass-drop'),
  'dialog trigger': html.includes('data-testid="open-dialog"'),
  'search combobox': html.includes('role="combobox"'),
  'slide (role=slider)': count(/role="slider"/g) >= 1,
  'accordion trigger': html.includes('aria-expanded'),
  'select listbox trigger': html.includes('aria-haspopup="listbox"'),
  'toast live region on the server': html.includes('aria-live="polite"'),
}
const failed = Object.entries(checks).filter(([, ok]) => !ok)
for (const [name, ok] of Object.entries(checks)) console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`)
server.kill()
if (failed.length) process.exit(1)
