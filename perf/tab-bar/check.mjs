// With the site running: pnpm test:tab-bar http://127.0.0.1:5173
import assert from 'node:assert/strict'
import { DESKTOP, launch, needWebSocket, openTab } from '../lib/cdp.mjs'

needWebSocket()
const url = new URL('/docs/tab-bar', process.argv[2] ?? 'http://127.0.0.1:5173').href
const music = '[role="tablist"][aria-label="Music"]'
const mail = '[role="tablist"][aria-label="Mail"]'

// Execute a DOM check within one public example. The docs preview switch is a tablist too.
function within(page, selector, fn, ...args) {
  return page.evaluate(`(${fn})(document.querySelector(${JSON.stringify(selector)}), ...${JSON.stringify(args)})`)
}

function readSelection(list) {
  return Array.from(list.querySelectorAll('[role="tab"]'), (tab) => {
    const panel = document.getElementById(tab.getAttribute('aria-controls'))
    return {
      label: tab.textContent.trim(),
      selected: tab.getAttribute('aria-selected') === 'true',
      labelled: !!panel && panel.getAttribute('aria-labelledby') === tab.id,
      visible: !!panel?.checkVisibility(),
      tabStop: tab.tabIndex === 0,
    }
  })
}

async function expectSelection(page, selector, expected) {
  await page.waitFor(`document.querySelector(${JSON.stringify(selector)} + ' [aria-selected="true"][aria-controls]')?.textContent.trim() === ${JSON.stringify(expected)}`)
  const tabs = await within(page, selector, readSelection)
  assert.ok(tabs.every((t) => t.label && t.labelled), 'each tab labels its own mounted panel')
  assert.deepEqual(tabs.filter((t) => t.selected).map((t) => t.label), [expected])
  assert.deepEqual(tabs.filter((t) => t.visible).map((t) => t.label), [expected])
  assert.equal(tabs.filter((t) => t.tabStop).length, 1, 'one tab stop per bar')
}

// Send actual keyboard input so the browser performs focus and button defaults.
async function key(page, key, windowsVirtualKeyCode) {
  const event = { key, code: key, windowsVirtualKeyCode }
  await page.send('Input.dispatchKeyEvent', key === 'Enter'
    ? { ...event, type: 'keyDown', text: '\r' }
    : { ...event, type: 'rawKeyDown' })
  await page.send('Input.dispatchKeyEvent', { ...event, type: 'keyUp' })
}

async function keyboard(page) {
  await expectSelection(page, music, 'Albums')
  const topInset = await within(page, mail, (list) => list.getBoundingClientRect().top - list.closest('[data-glass-tab-bar]').getBoundingClientRect().top)
  assert.ok(topInset >= 0 && topInset < 32, 'top placement anchors to the top of the frame')
  assert.equal(await within(page, mail, (list) => getComputedStyle(list.querySelector('[role="tab"]')).flexDirection), 'row')
  await within(page, music, (list) => list.querySelector('[aria-selected="true"]').focus())
  await key(page, 'ArrowRight', 39)
  await expectSelection(page, music, 'Radio')
  await key(page, 'End', 35)
  await expectSelection(page, music, 'Saved')
  await key(page, 'Home', 36)
  await expectSelection(page, music, 'Albums')
  await within(page, music, (list) => list.setAttribute('dir', 'rtl'))
  await key(page, 'ArrowLeft', 37)
  await expectSelection(page, music, 'Radio')

  await expectSelection(page, mail, 'Inbox')
  await within(page, mail, (list) => list.querySelector('[aria-selected="true"]').focus())
  await key(page, 'ArrowRight', 39)
  assert.equal(await page.evaluate('document.activeElement.textContent.trim()'), 'Drafts')
  await expectSelection(page, mail, 'Inbox')
  await key(page, 'Enter', 13)
  await expectSelection(page, mail, 'Drafts')
  await key(page, 'Tab', 9)
  assert.equal(await page.evaluate('document.activeElement.tagName'), 'TEXTAREA')
  await page.send('Input.insertText', { text: 'Keep this draft' })
  await within(page, mail, (list) => list.querySelector('[role="tab"]').click())
  await expectSelection(page, mail, 'Inbox')
  await within(page, mail, (list) => {
    const id = list.querySelector('[aria-selected="true"]').getAttribute('aria-controls')
    const create = Array.from(document.getElementById(id).querySelectorAll('button')).find((b) => b.textContent.trim() === 'New draft')
    create.click()
  })
  await expectSelection(page, mail, 'Drafts')
  assert.equal(await within(page, mail, (list) => list.closest('[data-glass-tab-bar]').querySelector('textarea').value), 'Keep this draft')
}

function center(page, selector, label) {
  return within(page, selector, (list, name) => {
    const tab = Array.from(list.querySelectorAll('[role="tab"]')).find((t) => t.textContent.trim() === name)
    tab.scrollIntoView({ block: 'center', behavior: 'instant' })
    const rect = tab.getBoundingClientRect()
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
  }, label)
}

async function touchTab(page, selector, label) {
  const { x, y } = await center(page, selector, label)
  await page.touch('touchStart', x, y)
  await page.touch('touchEnd', x, y)
  await expectSelection(page, selector, label)
}

// Change only the artwork beneath the resting glass. Read its rendered pixels so a wake
// that reuses an obsolete backdrop texture cannot satisfy the check.
async function stationaryBackdrop(page) {
  const samples = await within(page, music, async (list) => {
    const canvas = list.querySelector('[data-glass-layer]')
    const context = canvas.getContext('2d')
    const panel = document.getElementById(list.querySelector('[aria-selected="true"]').getAttribute('aria-controls'))
    const swatch = document.createElement('div')
    swatch.style.cssText = 'position:absolute;inset:0;pointer-events:none;background:red'
    panel.append(swatch)
    const samples = []
    try {
      for (const color of ['red', 'blue']) {
        swatch.style.backgroundColor = color
        const deadline = performance.now() + 2500
        let difference
        do {
          await new Promise((resolve) => setTimeout(resolve, 50))
          const [r, , b] = context.getImageData(Math.floor(canvas.width / 2), Math.floor(canvas.height / 2), 1, 1).data
          difference = r - b
        } while ((color === 'red' ? difference < 15 : difference > -15) && performance.now() < deadline)
        samples.push(difference)
      }
      return samples
    } finally {
      swatch.remove()
    }
  })
  assert.ok(samples[0] >= 15 && samples[1] <= -15, `stationary glass should turn red, then blue (R − B: ${samples})`)
}

async function phone(page, mode) {
  await expectSelection(page, music, 'Albums')
  assert.equal(await page.evaluate('document.documentElement.dataset.theme'), 'dark')
  const layout = await within(page, music, (list) => {
    const frame = list.closest('[data-glass-tab-bar]').getBoundingClientRect()
    const bar = list.getBoundingClientRect()
    return {
      inset: frame.bottom - bar.bottom,
      fits: bar.left >= frame.left && bar.right <= frame.right && frame.width <= innerWidth,
      direction: getComputedStyle(list.querySelector('[role="tab"]')).flexDirection,
      targets: Array.from(list.querySelectorAll('[role="tab"]'), (tab) => {
        const { width, height } = tab.getBoundingClientRect()
        return [width, height]
      }),
    }
  })
  assert.ok(layout.fits && layout.inset >= 0 && layout.inset < 32, 'bar floats inside the bottom edge')
  assert.equal(layout.direction, 'column', 'the compact frame stacks each icon over its label')
  assert.ok(layout.targets.every(([w, h]) => w >= 44 && h >= 44), 'each touch target is at least 44 × 44')
  const offset = await within(page, music, (list) => {
    const panel = document.getElementById(list.querySelector('[aria-selected="true"]').getAttribute('aria-controls'))
    panel.scrollTop = 80
    return panel.scrollTop
  })
  assert.ok(offset > 0, 'the Albums panel scrolls under its bar')
  await center(page, music, 'Albums')
  if (mode === 'glass') {
    await page.waitFor(`document.querySelector(${JSON.stringify(music)}).hasAttribute('data-glass-ready')`)
    await stationaryBackdrop(page)
  }
  await within(page, music, (list) => {
    window.sawMovingLens = false
    new MutationObserver(() => { if (list.hasAttribute('data-glass-moving')) window.sawMovingLens = true })
      .observe(list, { attributeFilter: ['data-glass-moving'] })
  })
  await touchTab(page, music, 'Saved')
  await touchTab(page, music, 'Albums')
  assert.equal(await within(page, music, (list) => document.getElementById(list.querySelector('[aria-selected="true"]').getAttribute('aria-controls')).scrollTop), offset)
  if (mode === 'glass') {
    await page.waitFor('window.sawMovingLens')
    const from = await center(page, music, 'Albums')
    const to = await center(page, music, 'Radio')
    await page.touch('touchStart', from.x, from.y)
    await page.touch('touchMove', to.x, to.y)
    await page.touch('touchEnd', to.x, to.y)
    await expectSelection(page, music, 'Radio')
  } else {
    assert.equal(await page.evaluate('window.sawMovingLens'), false)
    assert.ok(await within(page, music, (list) => list.querySelector('[aria-selected="true"] [data-glass-highlight]')?.checkVisibility({ opacityProperty: true })))
  }
}

// Check the material fallback in isolation from the reduced-motion path.
const noWebGL = `const getContext = HTMLCanvasElement.prototype.getContext
HTMLCanvasElement.prototype.getContext = function(type, ...args) {
  return type === 'webgl2' ? null : getContext.call(this, type, ...args)
}`

const browser = await launch()
try {
  const desktop = await openTab(browser, { phone: DESKTOP })
  await desktop.goto(url)
  await keyboard(desktop)
  await desktop.goto(new URL('/tr/docs/tab-bar', url).href)
  await expectSelection(desktop, '[role="tablist"][aria-label="Müzik"]', 'Albümler')
  await desktop.close()
  console.log('Passed desktop keyboard, manual activation, panel associations and controlled state.')

  for (const mode of ['glass', 'reduced motion', 'forced colors', 'reduced transparency', 'no WebGL2']) {
    const mobile = await openTab(browser, { theme: 'dark', inject: mode === 'no WebGL2' ? [noWebGL] : [] })
    await mobile.send('Emulation.setEmulatedMedia', { features: [
      { name: 'prefers-color-scheme', value: 'dark' },
      { name: 'prefers-reduced-motion', value: mode === 'reduced motion' ? 'reduce' : 'no-preference' },
      { name: 'forced-colors', value: mode === 'forced colors' ? 'active' : 'none' },
      { name: 'prefers-reduced-transparency', value: mode === 'reduced transparency' ? 'reduce' : 'no-preference' },
    ] })
    await mobile.goto(url)
    await mobile.throttle()
    await phone(mobile, mode)
    console.log(`Passed phone touch, layout and scroll retention (${mode}).`)
    await mobile.close()
  }
} finally {
  await browser.close()
}
