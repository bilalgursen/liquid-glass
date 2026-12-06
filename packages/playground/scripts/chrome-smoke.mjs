// Headless Chrome check of the built playground: open dialog / menu / select / toast,
// confirm no hydration errors and that ARIA states update.
import { spawn } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const port = 3000 + Math.floor(Math.random() * 2000)
const server = spawn(process.execPath, [resolve(root, '.output/server/index.mjs')], { env: { ...process.env, PORT: String(port) }, stdio: 'inherit' })
const fail = (msg) => {
  console.error(`chrome-smoke: ${msg}`)
  server.kill()
  process.exit(1)
}
let html = ''
for (let i = 0; i < 50 && !html; i++) {
  await new Promise((r) => setTimeout(r, 200))
  html = await fetch(`http://localhost:${port}/`).then((r) => (r.ok ? r.text() : ''), () => '')
}
if (!html) fail('server did not answer')

const executablePath = process.env.CHROME_PATH || (existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined)
const browser = await chromium.launch({
  channel: executablePath ? undefined : process.env.CHROME_CHANNEL || 'chromium',
  executablePath,
  args: ['--use-gl=swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'],
})
const page = await browser.newPage()
const hydration = []
page.on('pageerror', (err) => hydration.push(String(err)))
page.on('console', (msg) => {
  if (/hydrat/i.test(msg.text())) hydration.push(msg.text())
})
await page.goto(`http://localhost:${port}/`, { waitUntil: 'networkidle' })
if (hydration.length) fail(`hydration/page errors: ${hydration.join(' | ')}`)

const clickAnd = async (testId, check) => {
  await page.locator(`[data-testid="${testId}"]`).first().click()
  await page.waitForTimeout(200)
  return check()
}

const dialogOpen = await clickAnd('open-dialog', () => page.locator('[role="dialog"]').isVisible())
if (!dialogOpen) fail('dialog did not open')
await page.keyboard.press('Escape')
await page.waitForTimeout(250)
if (await page.locator('[role="dialog"]').isVisible()) fail('dialog stayed open after Escape')

await page.locator('[data-testid="open-menu"]').first().click()
await page.waitForTimeout(200)
if (!(await page.locator('[role="menu"]').first().isVisible())) fail('menu did not open')
await page.keyboard.press('ArrowDown')
await page.keyboard.press('Escape')
await page.waitForTimeout(250)

await page.locator('[data-testid="select"] button[aria-haspopup="listbox"]').click()
await page.waitForTimeout(200)
if (!(await page.locator('[role="listbox"]').isVisible())) fail('select listbox did not open')
await page.keyboard.press('Escape')

await page.locator('[data-testid="toast-trigger"]').click()
await page.waitForTimeout(200)
const live = await page.locator('[role="status"][aria-live="polite"]').first().textContent()
if (!live?.includes('Event created')) fail(`toast live region was ${JSON.stringify(live)}`)

const slide = page.locator('[data-testid="slide"]')
if ((await slide.getAttribute('role')) !== 'slider') fail('slide is not a slider')

await browser.close()
server.kill()
console.log('ok  chrome-smoke')
