// What the GPU does in each frame of a page's motion, timed on this machine's GPU: the same frames
// for every build, because the clock stands still between them (frozen.mjs).
//
//   node perf/kit/cost.mjs --url http://127.0.0.1:5221 [--vs http://127.0.0.1:5222] [--pages button,card]
//        [--dpr 2] [--profile phone,desktop] [--theme light,dark] [--reps 5] [--rounds 1]
//        [--weak] [--out cost.json]
//
// Every draw, upload and mip chain of the motion is done by the page once, as it is, and then again
// `--reps` times on a stopwatch, each time waited for by reading one pixel back (a tile-based GPU
// drops a draw that the next one covers, and Chrome's `finish` does not wait). The time of the same
// round trip with a shader that does nothing is taken off. The page never notices: a draw done again
// leaves the pixels it left. A frame's cost is the sum of its calls, by its median; a page's is its
// frames'. The copies out of the shared canvas (`drawImage`) cannot be waited for from the page: they
// are counted, in pixels and in how many times Chrome had to copy the whole canvas for them (once
// for every copy that has had a draw since the last one).
//
// --vs runs a second build in turns with the first (a, b, b, a …) and prints the two side by side.
// --weak draws with the processor (SwiftShader) in place of the GPU: a stand-in for how a draw's cost
// grows with its arithmetic and its texture reads on something slow. Not a phone; no milliseconds of it are.
// For the GPU's own clock around calls at real speed see gpu.mjs; for frames that came late, measure.mjs.
import { writeFileSync } from 'node:fs'
import { needWebSocket } from '../lib/cdp.mjs'
import { frozen } from './frozen.mjs'
import { pagesOf } from './pages.mjs'
import { browserOf, keyOf, optOf, settingsOf } from './settings.mjs'
import { mad, median } from './stats.mjs'

needWebSocket()
const args = process.argv.slice(2)
const opt = optOf(args)
const urls = [opt('url', 'http://127.0.0.1:5221'), opt('vs', null)].filter(Boolean).map((u) => u.replace(/\/$/, ''))
const pages = pagesOf(opt('pages', 'all'))
const settings = settingsOf(opt, { dpr: '2' })
const reps = Number(opt('reps', 5))
const rounds = Number(opt('rounds', 1))
const out = opt('out', null)
const weak = args.includes('--weak')
const flags = weak ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : []

const PROBE = `(() => {
  const now = performance.now.bind(performance)
  const C = (window.__cost = { on: false, frame: -1, calls: [], fixed: 0, copies: [] })
  const REPS = ${reps}
  const P = WebGL2RenderingContext.prototype
  const N = {}
  for (const k of ['drawArrays', 'texSubImage2D', 'texImage2D', 'generateMipmap', 'readPixels', 'bindFramebuffer', 'enable', 'disable', 'viewport', 'scissor', 'useProgram', 'attachShader', 'shaderSource', 'clear', 'getError']) N[k] = P[k]
  const st = new WeakMap()
  const of = (gl) => { let s = st.get(gl); if (!s) st.set(gl, (s = { read: null, draw: null, blend: false, sc: false, vp: [0, 0, 0, 0], box: [0, 0, 0, 0], prog: null, stale: true, id: ids++ })); return s }
  let ids = 0
  const source = new WeakMap(), label = new WeakMap()
  P.shaderSource = function (sh, text) { source.set(sh, text); return N.shaderSource.call(this, sh, text) }
  P.attachShader = function (p, sh) {
    const t = source.get(sh) ?? ''
    if (/gl_FragCoord|out vec4|gl_FragColor/.test(t)) label.set(p, /uFrostBlur|faceFrost/.test(t) ? 'glass' : /uStep|uTaps|frost/i.test(t) ? 'frost' : 'other' + t.length)
    return N.attachShader.call(this, p, sh)
  }
  P.useProgram = function (p) { of(this).prog = p; return N.useProgram.call(this, p) }
  P.bindFramebuffer = function (target, fb) { const s = of(this); if (target !== 0x8ca9) s.read = fb; if (target !== 0x8ca8) s.draw = fb; return N.bindFramebuffer.call(this, target, fb) }
  P.enable = function (c) { const s = of(this); if (c === 0x0be2) s.blend = true; if (c === 0x0c11) s.sc = true; return N.enable.call(this, c) }
  P.disable = function (c) { const s = of(this); if (c === 0x0be2) s.blend = false; if (c === 0x0c11) s.sc = false; return N.disable.call(this, c) }
  P.viewport = function (...a) { of(this).vp = a; return N.viewport.apply(this, a) }
  P.scissor = function (...a) { of(this).box = a; return N.scissor.apply(this, a) }
  P.clear = function (...a) { of(this).stale = true; return N.clear.apply(this, a) }
  const one = new Uint8Array(4)
  /** Everything asked of the context so far has been done when this returns. */
  const wait = (gl) => {
    const s = of(gl)
    if (s.read) N.bindFramebuffer.call(gl, 0x8ca8, null)
    N.readPixels.call(gl, 0, 0, 1, 1, 0x1908, 0x1401, one)
    if (s.read) N.bindFramebuffer.call(gl, 0x8ca8, s.read)
  }
  const mid = (xs) => { const s = [...xs].sort((a, b) => a - b); return s[s.length >> 1] }
  const timed = (gl, run) => {
    run()
    wait(gl)
    const ms = []
    for (let i = 0; i < REPS; i++) { const t = now(); run(); wait(gl); ms.push(now() - t) }
    return mid(ms)
  }
  const area = (s) => (s && typeof s === 'object' && 'width' in s ? s.width * s.height : 0)
  P.drawArrays = function (...a) {
    const s = of(this)
    if (!s.draw) s.stale = true
    if (!C.on) return N.drawArrays.apply(this, a)
    let [x, y, w, h] = s.vp
    if (s.sc) { const x1 = Math.min(x + w, s.box[0] + s.box[2]), y1 = Math.min(y + h, s.box[1] + s.box[3]); x = Math.max(x, s.box[0]); y = Math.max(y, s.box[1]); w = Math.max(0, x1 - x); h = Math.max(0, y1 - y) }
    // (Over what is there already a draw cannot be done twice: it is timed the once.)
    let ms
    if (s.blend) { wait(this); const t = now(); N.drawArrays.apply(this, a); wait(this); ms = now() - t }
    else ms = timed(this, () => N.drawArrays.apply(this, a))
    C.calls.push([C.frame, s.id, 'draw ' + (label.get(s.prog) ?? '?'), w * h, ms])
  }
  for (const name of ['texSubImage2D', 'texImage2D']) P[name] = function (...a) {
    const src = a[a.length - 1]
    if (!C.on || !src || typeof src !== 'object') return N[name].apply(this, a)
    const ms = timed(this, () => N[name].apply(this, a))
    C.calls.push([C.frame, of(this).id, 'upload', area(src) || a[3] * a[4], ms])
  }
  P.generateMipmap = function (...a) {
    if (!C.on) return N.generateMipmap.apply(this, a)
    const ms = timed(this, () => N.generateMipmap.apply(this, a))
    C.calls.push([C.frame, of(this).id, 'mips', 0, ms])
  }
  // The copies: pixels asked for, and whether the canvas had been drawn on since the last one.
  const draw = CanvasRenderingContext2D.prototype.drawImage
  const gls = new WeakMap()
  const get = HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext = function (type, ...r) { const c = get.call(this, type, ...r); if (c && type === 'webgl2') gls.set(this, c); return c }
  CanvasRenderingContext2D.prototype.drawImage = function (src, ...a) {
    const gl = src instanceof HTMLCanvasElement && gls.get(src)
    if (gl && C.on) { const s = of(gl); C.copies.push([C.frame, s.id, a.length >= 8 ? a[6] * a[7] : a.length >= 4 ? a[2] * a[3] : area(src), s.stale ? src.width * src.height : 0]); s.stale = false }
    return draw.call(this, src, ...a)
  }
  /** The round trip with nothing in it: a draw of 256 x 256 by a shader that does nothing. */
  C.calibrate = () => {
    const c = document.createElement('canvas'); c.width = c.height = 256
    const gl = get.call(c, 'webgl2', { antialias: false, depth: false })
    const p = gl.createProgram()
    for (const [type, text] of [[gl.VERTEX_SHADER, '#version 300 es\\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}'], [gl.FRAGMENT_SHADER, '#version 300 es\\nprecision mediump float;out vec4 o;void main(){o=vec4(0.);}']]) { const s = gl.createShader(type); N.shaderSource.call(gl, s, text); gl.compileShader(s); N.attachShader.call(gl, p, s) }
    gl.linkProgram(p); N.useProgram.call(gl, p)
    const ms = []
    for (let i = 0; i < 60; i++) { const t = now(); N.drawArrays.call(gl, gl.TRIANGLES, 0, 3); N.readPixels.call(gl, 0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one); ms.push(now() - t) }
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return (C.fixed = mid(ms.slice(20)))
  }
})()`

/** One build's motion: per frame, the calls and what each cost. */
async function once(url, page, setting) {
  const browser = await browserOf(setting, flags)
  try {
    const { tab, step, actsAt, total, problems } = await frozen(browser, { url, page, setting, inject: [PROBE] })
    const fixed = await tab.evaluate(`__cost.calibrate()`)
    await tab.evaluate(`__cost.on = true`)
    for (let f = 0; f < total; f++) {
      await tab.evaluate(`void (__cost.frame = ${f})`)
      await actsAt(f)
      await step(1)
    }
    const { calls, copies } = await tab.evaluate(`({ calls: __cost.calls, copies: __cost.copies })`)
    return { total, fixed, problems, calls, copies }
  } finally {
    await browser.close()
  }
}

/** A run as numbers: the frames that asked the GPU for something, and what the whole motion did. */
function read({ total, fixed, calls, copies }) {
  const frames = new Map()
  const by = {}
  for (const [f, , kind, px, ms] of calls) {
    const own = Math.max(0, ms - fixed)
    frames.set(f, (frames.get(f) ?? 0) + own)
    const b = (by[kind] ??= { n: 0, ms: 0, mp: 0 })
    b.n++
    b.ms += own
    b.mp += px / 1e6
  }
  const xs = [...frames.values()]
  return {
    frames: total,
    busy: xs.length,
    frameMedian: xs.length ? median(xs) : 0,
    frameMax: Math.max(0, ...xs),
    ms: xs.reduce((s, x) => s + x, 0),
    by,
    copies: copies.length,
    copyMP: copies.reduce((s, c) => s + c[2], 0) / 1e6,
    whole: copies.filter((c) => c[3]).length,
    wholeMP: copies.reduce((s, c) => s + c[3], 0) / 1e6,
  }
}

const kept = {}
for (const page of pages) for (const setting of settings) {
  const sides = urls.map(() => [])
  for (let r = 0; r < rounds; r++) {
    const order = urls.map((_, i) => i)
    if (r % 2) order.reverse()
    for (const i of order) sides[i].push(read(await once(urls[i], page, setting)))
  }
  const key = keyOf(page, setting) + (weak ? ' weak' : '')
  kept[key] = sides
  if (out) writeFileSync(out, JSON.stringify({ urls, reps, rounds, pages: kept }, null, 1))
  console.log(`\n${key}   ${rounds} round(s)`)
  sides.forEach((runs, i) => {
    const m = (pick) => median(runs.map(pick))
    const kinds = [...new Set(runs.flatMap((x) => Object.keys(x.by)))].sort()
    console.log(`  ${urls.length > 1 ? 'AB'[i] + ' ' : ''}GPU ${m((x) => x.ms).toFixed(1)} ms in ${m((x) => x.busy)} of ${m((x) => x.frames)} frames${rounds > 1 ? ` (± ${mad(runs.map((x) => x.ms)).toFixed(1)})` : ''}; a frame ${m((x) => x.frameMedian).toFixed(2)} ms, the dearest ${m((x) => x.frameMax).toFixed(2)}`)
    console.log(`     ${kinds.map((k) => `${k} ×${m((x) => x.by[k]?.n ?? 0)} ${m((x) => x.by[k]?.ms ?? 0).toFixed(1)} ms${m((x) => x.by[k]?.mp ?? 0) ? ` ${m((x) => x.by[k]?.mp ?? 0).toFixed(1)} MP` : ''}`).join('   ')}`)
    console.log(`     copies ×${m((x) => x.copies)} ${m((x) => x.copyMP).toFixed(1)} MP, the shared canvas copied whole ×${m((x) => x.whole)} ${m((x) => x.wholeMP).toFixed(1)} MP`)
  })
}
