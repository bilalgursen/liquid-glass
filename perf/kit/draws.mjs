// The draws of a page's glass, taken down whole: what each one was given (every uniform, every
// texture with all its mip levels, where it drew) and what came out. shader.mjs draws them again,
// with this shader or another, on this machine or on a phone.
//
//   node perf/kit/draws.mjs --url http://127.0.0.1:5221 --out .claude/perf-data/<day>/draws
//        [--pages button,card] [--dpr 2] [--profile phone] [--theme light,dark] [--frames 4 | --at 3,6,12]
//        [--path /cohesion-lab] [--stage 2] [--steps '[["drag",{"sel":"button"},[0.5,0.5],[1.6,0.5],20]]' --as pull]
//
// The page stands on the frozen clock of frozen.mjs. First every glass in sight is drawn as it
// rests (a frame the engine is made to draw anew), then all that is drawn on `--frames` frames
// spread over the motion, or on those named by `--at`. One file per page and setting: `<out>/<page>@<setting>.json`.
// `--path`: another page of the site, one of the labs. `--stage n`: the page's nth demo (from 0) in place of its first. `--steps`: a motion other than the page's
// own (steps as in pages.mjs), and `--as` a name for its files.
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { needWebSocket } from '../lib/cdp.mjs'
import { frozen } from './frozen.mjs'
import { pagesOf } from './pages.mjs'
import { browserOf, keyOf, optOf, settingsOf } from './settings.mjs'

needWebSocket()
const args = process.argv.slice(2)
const opt = optOf(args)
const url = opt('url', 'http://127.0.0.1:5221').replace(/\/$/, '')
const out = opt('out', '.claude/perf-data/draws')
const lab = opt('path', null)
const pages = lab ? [{ slug: lab.replace(/^\/|\/$/g, '').replaceAll('/', '-'), path: lab, settle: 2800, after: 1800, steps: [['wait', 500]] }] : pagesOf(opt('pages', 'all'))
const settings = settingsOf(opt, { dpr: '2', theme: 'light,dark' })
const count = Number(opt('frames', 4))
const chosen = opt('at', '').split(',').filter(Boolean).map(Number)
const steps = opt('steps', null)
const stage = Number(opt('stage', 0))
if (stage) for (const [i, p] of pages.entries()) pages[i] = { ...p, stage }
if (steps) for (const [i, p] of pages.entries()) pages[i] = { ...p, steps: JSON.parse(steps), frameSteps: undefined }

const TAKE = `(() => {
  const P = WebGL2RenderingContext.prototype
  const N = {}
  for (const k of Object.getOwnPropertyNames(P)) { const d = Object.getOwnPropertyDescriptor(P, k); if (typeof d.value === 'function') N[k] = d.value }
  const T = (window.__take = { on: null, draws: [], shaders: [], busy: 0 })
  const source = new WeakMap(), of = new WeakMap(), size = new WeakMap(), bound = new WeakMap()
  P.shaderSource = function (sh, text) { source.set(sh, text); return N.shaderSource.call(this, sh, text) }
  P.attachShader = function (p, sh) { const t = source.get(sh) ?? ''; if (/out vec4/.test(t)) of.set(p, t); return N.attachShader.call(this, p, sh) }
  const texOf = (gl) => N.getParameter.call(gl, gl.TEXTURE_BINDING_2D)
  P.texStorage2D = function (t, levels, f, w, h) { size.set(texOf(this), { levels, w, h }); return N.texStorage2D.call(this, t, levels, f, w, h) }
  P.texImage2D = function (...a) {
    const src = a[a.length - 1]
    const s = a.length >= 9 ? { w: a[3], h: a[4] } : { w: src.width, h: src.height }
    if (a[1] === 0) size.set(texOf(this), { ...s, levels: 1 })
    return N.texImage2D.apply(this, a)
  }
  P.generateMipmap = function (t) { const s = size.get(texOf(this)); if (s) s.levels = Math.floor(Math.log2(Math.max(s.w, s.h))) + 1; return N.generateMipmap.call(this, t) }
  const b64 = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768)); return btoa(s) }
  /** A picture on the GPU, level by level, its bottom row first (as readPixels gives it). */
  const pixels = (gl, tex, fbo) => {
    const s = size.get(tex)
    const levels = []
    N.bindFramebuffer.call(gl, gl.FRAMEBUFFER, fbo)
    for (let l = 0; l < s.levels; l++) {
      const w = Math.max(1, s.w >> l), h = Math.max(1, s.h >> l)
      N.framebufferTexture2D.call(gl, gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, l)
      const px = new Uint8Array(w * h * 4)
      N.readPixels.call(gl, 0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px)
      levels.push(b64(px))
    }
    return { w: s.w, h: s.h, levels }
  }
  const uniforms = (gl, p) => {
    const u = {}, units = {}
    const n = N.getProgramParameter.call(gl, p, gl.ACTIVE_UNIFORMS)
    for (let i = 0; i < n; i++) {
      const info = N.getActiveUniform.call(gl, p, i)
      for (let j = 0; j < info.size; j++) {
        const name = info.size > 1 || info.name.endsWith('[0]') ? info.name.replace('[0]', '[' + j + ']') : info.name
        const v = N.getUniform.call(gl, p, N.getUniformLocation.call(gl, p, name))
        if (info.type === gl.SAMPLER_2D) units[name] = v
        else u[name] = typeof v === 'number' ? [v] : [...v]
      }
    }
    return { u, units }
  }
  const draw = P.drawArrays
  P.drawArrays = function (...a) {
    const gl = this
    const r = N.drawArrays.apply(gl, a)
    if (T.on === null) return r
    const p = N.getParameter.call(gl, gl.CURRENT_PROGRAM)
    const text = of.get(p) ?? ''
    if (!/uFrostBlur/.test(text)) return r
    const t0 = performance.now()
    const target = N.getParameter.call(gl, gl.DRAW_FRAMEBUFFER_BINDING)
    const active = N.getParameter.call(gl, gl.ACTIVE_TEXTURE)
    const viewport = [...N.getParameter.call(gl, gl.VIEWPORT)]
    const scissor = N.isEnabled.call(gl, gl.SCISSOR_TEST) ? [...N.getParameter.call(gl, gl.SCISSOR_BOX)] : null
    // What came out, before anything else is touched.
    const box = scissor ?? viewport
    const px = new Uint8Array(box[2] * box[3] * 4)
    N.readPixels.call(gl, box[0], box[1], box[2], box[3], gl.RGBA, gl.UNSIGNED_BYTE, px)
    const { u, units } = uniforms(gl, p)
    const fbo = N.createFramebuffer.call(gl)
    const textures = {}
    for (const [name, unit] of Object.entries(units)) {
      N.activeTexture.call(gl, gl.TEXTURE0 + unit)
      const tex = texOf(gl)
      if (!tex || !size.get(tex)) continue
      textures[name] = { unit, min: N.getTexParameter.call(gl, gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER), ...pixels(gl, tex, fbo) }
    }
    N.bindFramebuffer.call(gl, gl.FRAMEBUFFER, target)
    N.deleteFramebuffer.call(gl, fbo)
    N.activeTexture.call(gl, active)
    let shader = T.shaders.indexOf(text)
    if (shader < 0) shader = T.shaders.push(text) - 1
    T.draws.push({ frame: T.on, shader, faced: /#define FACE/.test(text), pre: u.uFrostPass?.[0] === 1, viewport, scissor, u, textures, out: b64(px) })
    T.busy += performance.now() - t0
    return r
  }
})()`

mkdirSync(out, { recursive: true })
for (const page of pages) for (const setting of settings) {
  const browser = await browserOf(setting)
  try {
    const { tab, step, actsAt, total, problems } = await frozen(browser, { url, page, setting, inject: [TAKE] })
    // At rest: every glass in sight is told that the theme may have changed, and is drawn anew.
    await tab.evaluate(`void (__take.on = 'rest', document.documentElement.setAttribute('data-theme', document.documentElement.getAttribute('data-theme') ?? ''))`)
    await step(2)
    await tab.evaluate(`void (__take.on = null)`)
    // In motion: frames spread over the first two seconds of it, which is where glass moves.
    const last = Math.min(total, chosen.length ? Math.max(...chosen) + 1 : 123)
    const at = new Set(chosen.length ? chosen : Array.from({ length: count }, (_, i) => Math.round(8 + ((last - 8) * i) / count)))
    for (let f = 0; f < last; f++) {
      if (at.has(f)) await tab.evaluate(`void (__take.on = ${f})`)
      await actsAt(f)
      await step(1)
      if (at.has(f)) await tab.evaluate(`void (__take.on = null)`)
    }
    const n = await tab.evaluate(`__take.draws.length`)
    const draws = []
    for (let i = 0; i < n; i++) draws.push(JSON.parse(await tab.evaluate(`JSON.stringify(__take.draws[${i}])`)))
    const shaders = await tab.evaluate(`__take.shaders`)
    const key = opt('as', null) ? keyOf(page, setting).replace('@', `-${opt('as')}@`) : keyOf(page, setting)
    const text = JSON.stringify({ key, url, shaders, draws })
    writeFileSync(path.join(out, `${key}.json`), text)
    console.log(`${key.padEnd(30)} ${String(n).padStart(3)} draws (${draws.filter((d) => d.frame === 'rest').length} at rest, ${draws.filter((d) => d.pre).length} of the frost's own pass)   ${(text.length / 1e6).toFixed(1)} MB${problems.length ? `   ${problems[0]}` : ''}`)
  } catch (e) {
    console.log(`${keyOf(page, setting)}: ${String(e.message).slice(0, 200)}`)
  } finally {
    await browser.close()
  }
}
