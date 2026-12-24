// node perf/kit/cold-start.mjs (Node 24). Run the engine against a driver that hasn't
// finished linking. Checking LINK_STATUS before it has would block a real browser.
import assert from 'node:assert/strict'
import { getGlassEngine } from '../../src/components/liquid-glass/engine.ts'

const noop = () => {}
const frames = []
const ext = { COMPLETION_STATUS_KHR: 0x91b1 }
let ready = false, links = 0, polls = 0, draws = 0
const gl = new Proxy({
  LINK_STATUS: 0x8b82,
  getExtension: (name) => name === 'KHR_parallel_shader_compile' ? ext : null,
  createProgram: () => ({}),
  createShader: () => ({}),
  linkProgram: () => links++,
  getProgramParameter(_, name) {
    if (name === ext.COMPLETION_STATUS_KHR) {
      polls++
      return ready
    }
    assert.ok(ready, 'blocking query before link completion')
    return true
  },
  useProgram: () => assert.ok(ready),
  drawArrays: () => draws++,
}, { get: (o, k) => o[k] ?? noop })
const ctx = new Proxy({}, { get: () => noop })
const canvas = () => ({ style: {}, addEventListener: noop, getContext: (k) => k === 'webgl2' ? gl : ctx })
globalThis.document = { createElement: canvas, documentElement: { addEventListener: noop }, body: {} }
globalThis.window = { devicePixelRatio: 1, innerWidth: 500, innerHeight: 800, addEventListener: noop, matchMedia: () => ({ matches: false, addEventListener: noop }) }
globalThis.MutationObserver = class { observe() {} }
globalThis.requestAnimationFrame = (cb) => frames.push(cb)
function frame() {
  for (const run of frames.splice(0)) run(performance.now())
}

const engine = getGlassEngine()
const face = { bezel: 20, share: 0.9999, shadow: { y: 7, sigma: 4, alpha: 0.024 } }
const thumb = {
  left: 0, top: 0, width: 180, height: 100, cx: 50, cy: 50, hx: 40, hy: 40, radius: 40, unit: 1,
  bodyX: 0, bevel: 33.6, shadow: 0.06, shadowSoftness: 18, shadowOffset: 10, strength: 1, face,
  color: [1, 1, 1], surface: [1, 1, 1], edgeClear: 0,
}
const view = () => ({ canvas: canvas(), ctx, visible: true, dirty: true, step: () => false, lens: () => thumb, lost: assert.fail })
const a = view(), b = view()
engine.add(a)
engine.add(b)
engine.prepare()
frame()
frame()
assert.ok(polls > 0)
assert.equal(draws, 0)
assert.equal(links, 1)
// The first idle nudge can arrive while the link is still pending.
thumb.face = undefined
a.dirty = true
frame()
assert.equal(links, 1)
thumb.face = face
ready = true
frame()
assert.equal(draws, 2)
assert.equal(frames.length, 0)

// The thumb loses its face entirely while held, then regains it as it comes to rest.
for (const material of [undefined, face]) {
  thumb.face = material
  a.dirty = true
  engine.wake()
  frame()
}
assert.equal(draws, 4)
assert.equal(links, 1)
ready = false
// Prewarming the frosted tab must not compile the liquid lens, or vice versa.
engine.prepare('frosted')
assert.equal(links, 2)
engine.prepare('liquid')
assert.equal(links, 3)
engine.remove(a)
engine.remove(b)
frame()
assert.equal(frames.length, 0)
