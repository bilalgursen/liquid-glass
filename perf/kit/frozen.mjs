// A page of the site on a clock that stands still, stepped 1/60 s at a time through its main motion:
// what frames.mjs records (the look) and cost.mjs times (the GPU's work, frame by frame).
//
// The page's clock is frozen from before its first script (lib/clock.mjs, with the calendar fixed
// at EPOCH), its fonts are all loaded before a frame is taken and the landing page's entrance is
// marked as seen. Then the page is stepped: frames 0-2 are the page at rest, the motion starts on
// frame 3 (pages.mjs: `frameSteps` where a finger on a frozen clock cannot do the timed one, else
// `steps`).
import { sleep } from '../lib/cdp.mjs'
import { clockSource } from '../lib/clock.mjs'
import { centre, resized, stageOf, themed } from './pages.mjs'
import { tabOf, touches } from './settings.mjs'

/** 2026-12-03 09:41 in UTC: a day and an hour every demo that shows one is recorded on. */
export const EPOCH = Date.UTC(2026, 11, 3, 9, 41, 0)
export const STEP = 1000 / 60

// Before the clock: the browser's own frame callback (a real frame, for waiting until observers
// have been told), the landing entrance marked as played, and which canvases are 2D.
const PRELUDE = `(() => {
  if (window.__rec) return
  const nRaf = window.requestAnimationFrame.bind(window)
  try { sessionStorage.setItem('liquid-glass-entered', '1') } catch {}
  // The caret of a text field blinks on the browser's own clock: it is not drawn.
  document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = '*{caret-color:transparent!important}'; document.head.append(st) })
  const flat = new WeakSet()
  const get = HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext = function (type, ...a) {
    const ctx = get.call(this, type, ...a)
    if (ctx && type === '2d') flat.add(this)
    return ctx
  }
  const idle = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0) })
  // The kit's pictures of the page are images it loads (an SVG in a data URL): one still loading
  // arrives on the browser's own time, in this frame or the next. A frame is taken only when none is.
  const loading = new Set()
  const nNow = performance.now.bind(performance)
  const src = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src')
  Object.defineProperty(HTMLImageElement.prototype, 'src', { ...src, set(v) {
    if (!loading.has(this)) {
      loading.add(this)
      const done = () => { loading.delete(this); this.removeEventListener('load', done); this.removeEventListener('error', done) }
      this.addEventListener('load', done); this.addEventListener('error', done)
    }
    src.set.call(this, v)
  } })
  // How long glass waits for its shader is a matter of real time, and what it does every so often
  // (a picture of the page around it) goes by when it was first drawn. Here every shader is said to
  // be ready at once, and is waited for where it is first used: a build that waits for it beside the
  // page and one that holds the page up for it draw the same glass on the same frame.
  const GL = WebGL2RenderingContext.prototype
  const { getProgramParameter, getSyncParameter } = GL
  GL.getProgramParameter = function (p, what) { return what === 0x91b1 ? true : getProgramParameter.call(this, p, what) }
  GL.getSyncParameter = function (s, what) { return what === this.SYNC_STATUS ? this.SIGNALED : getSyncParameter.call(this, s, what) }
  // (React commits on tasks of its own, a few in a row: they have all run before a frame is taken.)
  const frame = async () => { await new Promise((r) => nRaf(r)); for (let i = 0; i < 6; i++) await idle(); await new Promise((r) => nRaf(r)); await idle(); await idle() }
  const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
  let scratch, sctx
  window.__rec = {
    /** A real frame of the browser has passed (layout, observers, paint), and what it queued has run. */
    late: 0,
    async settle() {
      await frame()
      if (!loading.size) return
      const t = nNow()
      while (loading.size && nNow() - t < 3000) await frame()
      if (loading.size) { this.late++; loading.clear() }
      await frame()
    },
    /** Every 2D canvas of the page, in document order: its size and the SHA-256 of its pixels. */
    async canvases() {
      scratch ??= document.createElement('canvas')
      const out = []
      for (const c of document.querySelectorAll('canvas')) {
        if (!flat.has(c)) { out.push('gl'); continue }
        if (!c.width || !c.height) { out.push('0'); continue }
        if (scratch.width !== c.width || scratch.height !== c.height) { scratch.width = c.width; scratch.height = c.height; sctx = null }
        sctx ??= get.call(scratch, '2d', { willReadFrequently: true })
        sctx.clearRect(0, 0, c.width, c.height)
        sctx.drawImage(c, 0, 0)
        const px = sctx.getImageData(0, 0, c.width, c.height).data
        out.push(c.width + 'x' + c.height + ':' + hex(await crypto.subtle.digest('SHA-256', px)).slice(0, 32))
      }
      return out
    },
  }
})()`
const CLOCK = `${clockSource({ epoch: EPOCH })};window.__clock.freeze()`

const boxOf = (tab, t, page) =>
  tab.evaluate(`(() => {
    const root = ${t.page ? 'document' : `(${stageOf(page)} ?? document)`}
    let els = [...root.querySelectorAll(${JSON.stringify(t.sel)})]
    const text = ${JSON.stringify(t.text ?? null)}
    if (text) els = els.filter((e) => (e.getAttribute('aria-label') || e.textContent || '').trim().startsWith(text))
    els = els.filter((e) => e.getClientRects().length)
    const el = els[${t.nth ?? 0}]
    if (!el) return null
    ${t.focus ? 'el.focus({ preventScroll: true })' : ''}
    const r = el.getBoundingClientRect()
    return { x: r.x, y: r.y, w: r.width, h: r.height }
  })()`)
const KEYS = { Escape: 27, Enter: 13, End: 35, Home: 36, Tab: 9, ArrowRight: 39, ArrowDown: 40 }

/** The page's steps laid on frames: `[frame, what to do]`, and the frame the recording ends on. */
function scheduleOf(page, mobile) {
  const acts = []
  let f = 3
  const down = (x, y) => (tab) => (mobile ? tab.touch('touchStart', x, y) : tab.mouse('mouseMoved', x, y).then(() => tab.mouse('mousePressed', x, y)))
  const move = (x, y) => (tab) => (mobile ? tab.touch('touchMove', x, y) : tab.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, button: 'left', buttons: 1 }))
  const up = (x, y) => (tab) => (mobile ? tab.touch('touchEnd') : tab.mouse('mouseReleased', x, y))
  const need = async (tab, t) => {
    const r = await boxOf(tab, t, page)
    if (!r) throw new Error(`${page.slug}: nothing on the page for ${JSON.stringify(t)}`)
    return r
  }
  for (const [kind, a, b, c, d] of page.frameSteps ?? page.steps) {
    if (kind === 'wait') f += Math.round(a / STEP)
    else if (kind === 'tap') {
      let at
      acts.push([f, async (tab) => { const r = await need(tab, a); at = [r.x + r.w / 2, r.y + r.h / 2]; await down(...at)(tab) }])
      acts.push([f + 3, (tab) => up(...at)(tab)])
      f += 4
    } else if (kind === 'drag') {
      let r
      const at = (k) => { const e = 1 - (1 - k) * (1 - k); return [r.x + r.w * (b[0] + (c[0] - b[0]) * e), r.y + r.h * (b[1] + (c[1] - b[1]) * e)] }
      acts.push([f, async (tab) => { r = await need(tab, a); await down(...at(0))(tab) }])
      for (let i = 1; i <= d; i++) acts.push([f + i, (tab) => move(...at(i / d))(tab)])
      acts.push([f + d + 1, (tab) => up(...at(1))(tab)])
      f += d + 2
    } else if (kind === 'type') {
      for (const ch of a) {
        acts.push([f, async (tab) => { await tab.send('Input.dispatchKeyEvent', { type: 'keyDown', text: ch, key: ch, unmodifiedText: ch }); await tab.send('Input.dispatchKeyEvent', { type: 'keyUp', key: ch }) }])
        f += 6
      }
    } else if (kind === 'focus') {
      acts.push([f, (tab) => need(tab, { ...a, focus: true })])
      f += 2
    } else if (kind === 'key') {
      const code = KEYS[a]
      acts.push([f, async (tab) => { await tab.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: a, code: a, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code }); await tab.send('Input.dispatchKeyEvent', { type: 'keyUp', key: a, code: a, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code }) }])
      f += 2
    } else if (kind === 'hover') {
      if (mobile) continue
      for (let i = 0; i <= d; i++) {
        acts.push([f + i, async (tab) => { const r = await need(tab, a); await tab.mouse('mouseMoved', r.x + r.w * (b[0] + ((c[0] - b[0]) * i) / d), r.y + r.h * (b[1] + ((c[1] - b[1]) * i) / d)) }])
      }
      f += d + 1
    } else if (kind === 'theme') {
      acts.push([f, (tab) => themed(tab, a)])
      f += 2
    } else if (kind === 'resize') {
      acts.push([f, (tab) => resized(tab, a, b)])
      f += 2
    } else if (kind === 'scroll' || kind === 'fling') {
      acts.push([f, (tab) => tab.evaluate(`window.scrollBy({ top: ${a}, behavior: 'instant' })`)])
      f += 2
    } else throw new Error(`${page.slug}: unknown step "${kind}"`)
  }
  return { acts, total: f + Math.round(Math.min(page.after, page.frameAfter ?? 4000) / STEP) }
}

/**
 * The page opened and stepped to where its recording starts: `{ tab, step, actsAt, total, fonts, problems }`,
 * where `step(n)` moves the clock on by n frames and
 * `actsAt(f)` does what the motion does before frame f and waits until the page has been told. `inject` runs before the clock is
 * taken over, so a script in it can keep the browser's own `performance.now`.
 */
export async function frozen(browser, { url, page, setting, inject = [], patch = [] }) {
  // (Fonts before scripts in every recording, but where they are held back on purpose: FONTS_LATE.)
  const tab = await tabOf(browser, setting, { inject: [...inject, PRELUDE, CLOCK], patch, fontsFirst: !process.env.FONTS_LATE })
  const problems = []
  tab.on('Runtime.exceptionThrown', (e) => problems.push((e.exceptionDetails.exception?.description ?? e.exceptionDetails.text).slice(0, 200)))
  await tab.goto(url + page.path)
  // CSS transitions and animations run on the document's own timeline, and the clock only gets hold
  // of one on the frame after it began: on a loaded machine a short one was over by then, and the page
  // jumped to where it ends. That timeline stands still, and the clock moves each of them itself.
  await tab.send('Animation.enable')
  await tab.send('Animation.setPlaybackRate', { playbackRate: 0 })
  await tab.waitFor(`document.fonts.status === 'loaded'`)
  // The page's scripts run and hydrate in real time (the frozen clock holds only its timers and frames).
  await sleep(1500)
  await tab.evaluate(`Promise.all([...document.fonts].map((f) => f.load().catch(() => {}))).then(() => document.fonts.ready).then(() => 1)`)
  const step = async (n) => {
    for (let i = 0; i < n; i++) await tab.evaluate(`__clock.frame(1, ${STEP}).then(() => __rec.settle())`)
  }
  await step(Math.round((page.settle + 400) / STEP))
  await centre(tab, page)
  await step(90)
  const fonts = await tab.evaluate(`[...document.fonts].filter((f) => f.status === 'loaded').length + '/' + document.fonts.size`)
  const { acts, total } = scheduleOf(page, touches(setting))
  const actsAt = async (f) => {
    for (const [at, act] of acts) {
      if (at !== f) continue
      await act(tab)
      // The browser hands an input (and a scroll's event) to the page on a frame of its own:
      // it has arrived before the clock is stepped, in every recording.
      await tab.evaluate(`__rec.settle().then(() => __rec.settle())`)
    }
  }
  return { tab, step, actsAt, total, fonts, problems }
}
