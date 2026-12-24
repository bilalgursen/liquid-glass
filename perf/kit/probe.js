// Counters for any page of the site, injected before the page's own scripts
// (Page.addScriptToEvaluateOnNewDocument). Nothing in the repo's source knows of it.
//
// What is counted goes to the window that is open: `load` from the start of the document,
// then whatever the measuring script opens (`__kit.open('idle')`, `__kit.open('motion')`).
// A window that asks for frames (`open(name, true)`) also keeps one record a frame, from a
// requestAnimationFrame loop of the probe's own; one that does not (idle) starts no loop, so
// what wakes the page in it is the page's doing alone.
//
//   n[...]   how many times        ms[...]  time inside the call, on the main thread
//   px[...]  pixels or texels      (keys: gl.* WebGL calls, sync.* calls that wait for the GPU
//                                   or read back, g2d.* 2D canvas, layout.* forced-layout reads,
//                                   wake.* what woke the page, dd pictures of the page,
//                                   react.* commits and renders, with `--react`)
//
// `g2d.drawImageGL` is a copy out of a WebGL canvas, by the pixels it lands on, and `g2d.whole` one that
// made the browser copy the whole canvas first (px: that canvas's): it does so for the first copy after
// something was drawn on the canvas itself (not on a framebuffer), and the copies up to the next draw
// are out of that one. (`dd` counts the Ranges the page makes. A picture makes one, and so does every
// label a lens writes, which asks its Range for its box: pictures are `dd` less `dd.label`.)
//
// `__kit.memory()` adds up what is held when it is asked: the WebGL canvases and their textures,
// and every 2D canvas that is still alive, on the page or not.
(() => {
  if (window.__kit) return
  const nNow = performance.now.bind(performance)
  const nRaf = window.requestAnimationFrame.bind(window)
  const fresh = (name, t) => ({ name, t0: t, t1: 0, n: {}, ms: {}, px: {}, frames: null, inputs: [] })
  const K = { win: fresh('load', 0), wins: [], contexts: [], first: {}, vitals: { fcp: 0, lcp: 0, lcpSize: 0, cls: 0, longtasks: [], loaf: [], events: [] }, lost: [] }
  window.__kit = K
  let cur = null
  const bump = (key, n = 1) => {
    const w = K.win
    w.n[key] = (w.n[key] ?? 0) + n
    if (cur) cur.n[key] = (cur.n[key] ?? 0) + n
  }
  const spend = (key, ms) => {
    const w = K.win
    w.ms[key] = (w.ms[key] ?? 0) + ms
    if (cur) cur.ms[key] = (cur.ms[key] ?? 0) + ms
  }
  const area = (key, px) => {
    const w = K.win
    w.px[key] = (w.px[key] ?? 0) + px
    if (cur) cur.px[key] = (cur.px[key] ?? 0) + px
  }

  // Frames, only while a window asks for them.
  let ticking = false
  const tick = (ts) => {
    const w = K.win
    if (!w.frames) return void (ticking = false, cur = null)
    if (cur) {
      cur.gap = ts - cur.ts
      w.frames.push(cur)
      for (const i of w.inputs) if (i.toDraw !== undefined && i.toFrame === undefined) i.toFrame = ts - i.ts
    }
    cur = { ts, gap: 0, script: 0, n: {}, ms: {}, px: {} }
    nRaf(tick)
  }
  K.open = (name, frames = false) => {
    const t = nNow()
    K.win.t1 = t
    K.wins.push(K.win)
    K.win = fresh(name, t)
    cur = null
    // (Where this window starts in Chrome's own trace of the run: a user-timing mark.)
    performance.mark('kit:' + name)
    if (frames) {
      K.win.frames = []
      if (!ticking) (ticking = true), nRaf(tick)
    }
  }
  K.close = () => K.open('rest')

  // What wakes the page: its frame callbacks, its timers, its observers.
  window.requestAnimationFrame = (cb) =>
    nRaf((t) => {
      bump('wake.raf')
      const s = nNow()
      try {
        return cb(t)
      } finally {
        const d = nNow() - s
        spend('script.raf', d)
        if (cur) cur.script += d
      }
    })
  for (const name of ['setTimeout', 'setInterval']) {
    const native = window[name]
    window[name] = function (cb, ...rest) {
      if (typeof cb !== 'function') return native.call(this, cb, ...rest)
      return native.call(
        this,
        function (...a) {
          bump('wake.timer')
          const s = nNow()
          try {
            return cb.apply(this, a)
          } finally {
            spend('script.timer', nNow() - s)
          }
        },
        ...rest,
      )
    }
  }
  for (const name of ['MutationObserver', 'ResizeObserver', 'IntersectionObserver']) {
    const Native = window[name]
    if (!Native) continue
    window[name] = class extends Native {
      constructor(cb, ...rest) {
        super((...a) => {
          bump('wake.observer')
          const s = nNow()
          try {
            return cb(...a)
          } finally {
            spend('script.observer', nNow() - s)
          }
        }, ...rest)
      }
    }
  }

  // React's commits, and how many components rendered in each, through the hook its own developer
  // tools use (a production build calls it too). Walking the tree after a commit costs time, so it
  // is only there when a script asks for it (measure.mjs --react) and such a run is not for timing.
  if (window.__kitReact) {
    const names = {}
    const nameOf = (f) => {
      const t = f.type?.type ?? f.type
      return t?.displayName ?? t?.name ?? t?.render?.displayName ?? t?.render?.name ?? '?'
    }
    const walk = (f) => {
      for (; f; f = f.sibling) {
        const was = f.alternate
        // (Function, class, forwardRef and memo components; PerformedWork is the flag React's own profiler reads.)
        if ((f.tag === 0 || f.tag === 1 || f.tag === 11 || f.tag === 14 || f.tag === 15) && (was === null || f.flags & 1)) {
          bump('react.renders')
          const k = K.win.name + ' ' + nameOf(f)
          names[k] = (names[k] ?? 0) + 1
        }
        if (was === null || f.child !== was.child) walk(f.child)
      }
    }
    K.renders = names
    window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {
      renderers: new Map(),
      supportsFiber: true,
      inject(r) {
        this.renderers.set(this.renderers.size + 1, r)
        return this.renderers.size
      },
      onScheduleFiberRoot() {},
      onCommitFiberUnmount() {},
      onPostCommitFiberRoot() {},
      checkDCE() {},
      onCommitFiberRoot(id, root) {
        bump('react.commits')
        walk(root.current)
      },
    }
  }

  // Contexts: every one asked for, with what was asked and what was given.
  const glCanvases = new WeakMap()
  const flatCanvases = []
  const seen = new WeakMap()
  for (const Canvas of [window.HTMLCanvasElement, window.OffscreenCanvas]) {
    if (!Canvas) continue
    const native = Canvas.prototype.getContext
    Canvas.prototype.getContext = function (type, attrs) {
      const ctx = native.call(this, type, attrs)
      if (!ctx) return ctx
      const had = seen.get(this)
      if (had === type) return ctx
      seen.set(this, type)
      if (/webgl/.test(type)) {
        glCanvases.set(this, ctx)
        if (K.first.context === undefined) K.first.context = nNow()
        bump('ctx.' + type)
        K.contexts.push({ type, t: nNow(), asked: attrs ?? null, got: ctx.getContextAttributes(), ref: new WeakRef(ctx), from: (new Error().stack ?? '').split('\n')[2]?.trim().slice(0, 160) })
      } else {
        flatCanvases.push(new WeakRef(this))
        bump('ctx.' + type + (attrs?.willReadFrequently ? '.readOften' : ''))
      }
      return ctx
    }
  }

  // WebGL: counts, time on the main thread, texels uploaded, pixels shaded.
  const state = new WeakMap()
  const stateOf = (gl) => {
    let s = state.get(gl)
    if (!s) state.set(gl, (s = { vp: [0, 0, 0, 0], sc: [0, 0, 0, 0], scOn: false, fb: null, unit: 0, bound: new Map(), size: new WeakMap(), held: [], heldBy: new WeakMap(), whole: false }))
    return s
  }
  // Bytes a pixel, by the internal format asked for (what is not listed is four).
  const BYTES = { 0x8229: 1, 0x822b: 2, 0x881a: 8, 0x881b: 6, 0x822d: 2, 0x822f: 4, 0x8814: 16, 0x1903: 1, 0x1909: 1 }
  const holds = (gl, t, px, format, mips) => {
    if (!t) return
    const st = stateOf(gl)
    let h = st.heldBy.get(t)
    if (!h) st.heldBy.set(t, (h = { ref: new WeakRef(t), px: 0, bytes: 4, mips: false, gone: false })), st.held.push(h)
    if (px !== undefined) (h.px = px), (h.bytes = BYTES[format] ?? 4), (h.mips = !!mips)
    else h.mips = true
  }
  const natives = {}
  const SYNC = ['getError', 'getParameter', 'getShaderParameter', 'getProgramParameter', 'getShaderInfoLog', 'getProgramInfoLog', 'readPixels', 'getUniformLocation', 'getAttribLocation', 'checkFramebufferStatus', 'isContextLost', 'finish', 'getActiveUniform', 'getActiveUniforms', 'getUniformBlockIndex', 'getActiveUniformBlockParameter', 'getSupportedExtensions', 'getExtension', 'clientWaitSync', 'getSyncParameter', 'getBufferSubData', 'getContextAttributes', 'getQueryParameter', 'getTexParameter', 'getFramebufferAttachmentParameter', 'getShaderPrecisionFormat']
  const TIMED = ['texImage2D', 'texSubImage2D', 'texStorage2D', 'generateMipmap', 'drawArrays', 'drawElements', 'compileShader', 'linkProgram', 'clear', 'blitFramebuffer', 'copyTexSubImage2D', 'bufferData', 'bufferSubData']
  const COUNTED = ['invalidateFramebuffer', 'useProgram', 'uniform1f', 'uniform2f', 'uniform3f', 'uniform4f', 'uniform1i', 'uniform4fv', 'uniform2fv', 'uniformMatrix3fv', 'createTexture', 'deleteTexture', 'deleteShader', 'detachShader', 'deleteProgram', 'createFramebuffer', 'pixelStorei']
  const sourceArea = (s) => (s && typeof s === 'object' && 'width' in s ? (s.videoWidth ?? s.naturalWidth ?? s.width) * (s.videoHeight ?? s.naturalHeight ?? s.height) : 0)
  for (const Ctx of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) {
    if (!Ctx) continue
    const proto = Ctx.prototype
    natives[Ctx.name] = { getError: proto.getError, isContextLost: proto.isContextLost, getExtension: proto.getExtension }
    for (const name of SYNC) {
      const native = proto[name]
      if (!native) continue
      proto[name] = function (...a) {
        const s = nNow()
        try {
          return native.apply(this, a)
        } finally {
          bump('sync.' + name)
          spend('sync.' + name, nNow() - s)
        }
      }
    }
    for (const name of COUNTED) {
      const native = proto[name]
      if (!native) continue
      proto[name] = function (...a) {
        bump('gl.' + name)
        return native.apply(this, a)
      }
    }
    const wrap = (name, before) => {
      const native = proto[name]
      if (!native) return
      proto[name] = function (...a) {
        before?.(this, a)
        return native.apply(this, a)
      }
    }
    wrap('deleteTexture', (gl, a) => { const h = a[0] && stateOf(gl).heldBy.get(a[0]); if (h) h.gone = true })
    wrap('viewport', (gl, a) => (stateOf(gl).vp = a.slice(0, 4)))
    wrap('scissor', (gl, a) => (stateOf(gl).sc = a.slice(0, 4)))
    wrap('enable', (gl, a) => a[0] === 0x0c11 && (stateOf(gl).scOn = true))
    wrap('disable', (gl, a) => a[0] === 0x0c11 && (stateOf(gl).scOn = false))
    wrap('bindFramebuffer', (gl, a) => (bump('gl.bindFramebuffer'), a[0] !== 0x8ca8 && (stateOf(gl).fb = a[1])))
    wrap('activeTexture', (gl, a) => (stateOf(gl).unit = a[0]))
    wrap('bindTexture', (gl, a) => stateOf(gl).bound.set(stateOf(gl).unit + ':' + a[0], a[1]))
    const boundOf = (gl, target) => stateOf(gl).bound.get(stateOf(gl).unit + ':' + target)
    for (const name of TIMED) {
      const native = proto[name]
      if (!native) continue
      proto[name] = function (...a) {
        const st = stateOf(this)
        const key = 'gl.' + name
        if (name === 'texImage2D') {
          const px = a.length >= 9 ? a[3] * a[4] : sourceArea(a[5])
          area(key, px)
          if (a[1] === 0) {
            const t = boundOf(this, a[0])
            if (t) st.size.set(t, a.length >= 9 ? a[3] * a[4] : px)
            holds(this, t, a.length >= 9 ? a[3] * a[4] : px, a[2], false)
          }
        } else if (name === 'texSubImage2D') area(key, a.length >= 9 ? a[4] * a[5] : sourceArea(a[6]))
        else if (name === 'texStorage2D') {
          const t = boundOf(this, a[0])
          if (t) st.size.set(t, a[3] * a[4])
          holds(this, t, a[3] * a[4], a[2], a[1] > 1)
          area(key, a[3] * a[4])
        } else if (name === 'generateMipmap') {
          const t = boundOf(this, a[0])
          area(key, (t && st.size.get(t)) || 0)
          holds(this, t)
        } else if (name === 'drawArrays' || name === 'drawElements') {
          let [x, y, w, h] = st.vp
          if (st.scOn) {
            const [sx, sy, sw, sh] = st.sc
            const x0 = Math.max(x, sx), y0 = Math.max(y, sy)
            w = Math.max(0, Math.min(x + w, sx + sw) - x0)
            h = Math.max(0, Math.min(y + h, sy + sh) - y0)
          }
          area(st.fb ? 'gl.shadedOffscreen' : 'gl.shaded', w * h)
          if (!st.fb) (st.whole = false), glassDrew()
          if (K.first.draw === undefined) K.first.draw = nNow()
        } else if (name === 'compileShader' && K.first.compile === undefined) K.first.compile = nNow()
        else if ((name === 'clear' || name === 'blitFramebuffer') && !st.fb) st.whole = false
        const s = nNow()
        try {
          return native.apply(this, a)
        } finally {
          bump(key)
          spend(key, nNow() - s)
        }
      }
    }
  }
  /** Every error a live context holds (asked outside the frames that are measured). */
  K.glErrors = () => {
    const out = []
    for (const c of K.contexts) {
      const gl = c.ref.deref()
      if (!gl) continue
      const nat = natives[gl.constructor.name]
      if (nat.isContextLost.call(gl)) continue
      for (let i = 0, e; i < 8 && (e = nat.getError.call(gl)); i++) out.push({ type: c.type, error: e })
    }
    return out
  }
  K.live = () =>
    K.contexts.map((c) => {
      const gl = c.ref.deref()
      return { type: c.type, t: Math.round(c.t), asked: c.asked, got: c.got, from: c.from, state: !gl ? 'collected' : natives[gl.constructor.name].isContextLost.call(gl) ? 'lost' : 'live', w: gl?.drawingBufferWidth, h: gl?.drawingBufferHeight, inDom: !!gl?.canvas?.isConnected }
    })
  /** Loses every live context (WEBGL_lose_context) and notes what the page does about it. */
  K.lose = () => {
    const t = nNow()
    for (const c of K.contexts) {
      const gl = c.ref.deref()
      if (!gl) continue
      const nat = natives[gl.constructor.name]
      if (nat.isContextLost.call(gl)) continue
      const ext = nat.getExtension.call(gl, 'WEBGL_lose_context')
      if (!ext) continue
      const rec = { type: c.type, from: c.from, lostAt: undefined, restoredAt: undefined, prevented: undefined }
      K.lost.push(rec)
      gl.canvas.addEventListener('webglcontextlost', (e) => queueMicrotask(() => ((rec.lostAt = nNow() - t), (rec.prevented = e.defaultPrevented))))
      gl.canvas.addEventListener('webglcontextrestored', () => (rec.restoredAt = nNow() - t))
      rec.ext = new WeakRef(ext)
      ext.loseContext()
    }
    K.lostT = t
  }
  K.restore = () => {
    for (const r of K.lost) {
      try {
        r.ext?.deref()?.restoreContext()
      } catch (e) {
        r.restoreError = String(e.message ?? e)
      }
    }
  }
  K.lostReport = () => K.lost.map(({ ext, ...r }) => r)

  /**
   * What is held now, in bytes: each live WebGL context's drawing buffer and textures (a chain of
   * mips is a third more), and the 2D canvases that are alive, those on the page and those that are
   * not. Bytes as asked for, four a pixel: what the driver or the compositor keeps besides is not in it.
   */
  K.memory = () => {
    const gl = []
    for (const c of K.contexts) {
      const g = c.ref.deref()
      if (!g || natives[g.constructor.name].isContextLost.call(g)) continue
      const held = stateOf(g).held.filter((h) => !h.gone && h.ref.deref())
      gl.push({ from: c.from, w: g.drawingBufferWidth, h: g.drawingBufferHeight, buffer: g.drawingBufferWidth * g.drawingBufferHeight * (c.got?.depth ? 8 : 4), textures: held.length, textureBytes: Math.round(held.reduce((s, h) => s + h.px * h.bytes * (h.mips ? 4 / 3 : 1), 0)) })
    }
    const flat = { on: 0, onBytes: 0, off: 0, offBytes: 0 }
    for (const ref of flatCanvases) {
      const c = ref.deref()
      if (!c) continue
      const on = !!c.isConnected
      flat[on ? 'on' : 'off']++
      flat[on ? 'onBytes' : 'offBytes'] += c.width * c.height * 4
    }
    return { gl, flat }
  }

  // Inputs, and how long until glass drew for them.
  const pending = []
  function glassDrew() {
    if (!pending.length) return
    const t = nNow()
    for (const i of pending.splice(0)) i.toDraw = t - i.ts
  }
  for (const type of ['pointerdown', 'pointerup', 'keydown', 'input']) {
    window.addEventListener(
      type,
      (e) => {
        if (!e.isTrusted || K.win.name === 'load' || K.win.name === 'rest') return
        const rec = { type, ts: e.timeStamp, seen: nNow() - e.timeStamp, toDraw: undefined, toFrame: undefined }
        K.win.inputs.push(rec)
        pending.push(rec)
      },
      true,
    )
  }

  // 2D canvases: copies out of a WebGL canvas, other draws, read-backs, new sizes.
  const C2D = window.CanvasRenderingContext2D.prototype
  const draw = C2D.drawImage
  const drawnOn = new WeakSet()
  C2D.drawImage = function (src, ...a) {
    const gl = src instanceof HTMLCanvasElement && glCanvases.get(src)
    const key = gl ? 'g2d.drawImageGL' : 'g2d.drawImage'
    area(key, a.length >= 8 ? a[6] * a[7] : a.length >= 4 ? a[2] * a[3] : sourceArea(src))
    if (gl && !stateOf(gl).whole) (stateOf(gl).whole = true), bump('g2d.whole'), area('g2d.whole', src.width * src.height)
    const s = nNow()
    try {
      return draw.call(this, src, ...a)
    } finally {
      bump(key)
      spend(key, nNow() - s)
      if (gl) {
        glassDrew()
        // (While the page loads: when the last canvas that had no glass yet got its first.)
        if (K.win.name === 'load' && !drawnOn.has(this)) drawnOn.add(this), (K.first.lastGlass = nNow())
        if (K.first.glass === undefined) {
          K.first.glass = nNow()
          const w = K.wins[0] ?? K.win
          K.first.shaderMs = ['gl.compileShader', 'gl.linkProgram', 'sync.getProgramParameter', 'sync.getShaderParameter', 'sync.getUniformLocation'].reduce((sum, k) => sum + (K.win.ms[k] ?? 0) + (w === K.win ? 0 : (w.ms[k] ?? 0)), 0)
          K.first.drawMs = (K.win.ms['gl.drawArrays'] ?? 0) + (w === K.win ? 0 : (w.ms['gl.drawArrays'] ?? 0))
        }
      }
    }
  }
  const read = C2D.getImageData
  C2D.getImageData = function (...a) {
    const s = nNow()
    try {
      return read.apply(this, a)
    } finally {
      bump('sync.getImageData')
      spend('sync.getImageData', nNow() - s)
      area('sync.getImageData', Math.abs(a[2] * a[3]))
    }
  }
  for (const prop of ['width', 'height']) {
    const d = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, prop)
    Object.defineProperty(HTMLCanvasElement.prototype, prop, {
      ...d,
      set(v) {
        if (d.get.call(this) !== v) bump('canvas.resize')
        d.set.call(this, v)
        // (Given a size, even its own, a canvas starts empty: what was copied of it is gone.)
        const gl = glCanvases.get(this)
        if (gl) stateOf(gl).whole = false
      },
    })
  }

  // Pictures of the page (drawDom makes one Range a picture) and reads that force layout.
  const asked = new WeakSet()
  const range = Document.prototype.createRange
  Document.prototype.createRange = function () {
    bump('dd')
    return range.call(this)
  }
  const rect = Element.prototype.getBoundingClientRect
  Element.prototype.getBoundingClientRect = function () {
    bump('layout.rect')
    return rect.call(this)
  }
  const rects = Range.prototype.getClientRects
  Range.prototype.getClientRects = function () {
    bump('layout.rangeRects')
    return rects.call(this)
  }
  const box = Range.prototype.getBoundingClientRect
  Range.prototype.getBoundingClientRect = function () {
    bump('layout.rangeBox')
    if (!asked.has(this)) {
      asked.add(this)
      bump('dd.label')
    }
    return box.call(this)
  }
  const style = window.getComputedStyle
  window.getComputedStyle = function (...a) {
    bump('layout.style')
    return style.apply(this, a)
  }

  // What the browser itself reports.
  const watch = (type, fn, extra) => {
    try {
      new PerformanceObserver((l) => l.getEntries().forEach(fn)).observe({ type, buffered: true, ...extra })
    } catch {}
  }
  const V = K.vitals
  watch('paint', (e) => e.name === 'first-contentful-paint' && (V.fcp = e.startTime))
  watch('largest-contentful-paint', (e) => ((V.lcp = e.startTime), (V.lcpSize = e.size), (V.lcpEl = e.element?.tagName)))
  watch('layout-shift', (e) => !e.hadRecentInput && (V.cls += e.value))
  watch('longtask', (e) => V.longtasks.push([Math.round(e.startTime), Math.round(e.duration)]))
  // (A long animation frame, over 50 ms: when, how long, how much of it blocked input, how much of it was
  // layout forced by a script, and the scripts that ran in it, longest first: who called, which file and
  // function, how long, and its share of the forced layout.)
  watch('long-animation-frame', (e) =>
    V.loaf.push([
      Math.round(e.startTime),
      Math.round(e.duration),
      Math.round(e.blockingDuration),
      Math.round((e.scripts ?? []).reduce((s, x) => s + x.forcedStyleAndLayoutDuration, 0)),
      [...(e.scripts ?? [])].sort((a, b) => b.duration - a.duration).slice(0, 6).map((x) => [x.invoker, (x.sourceURL ?? '').split('/').pop(), x.sourceFunctionName, Math.round(x.duration), Math.round(x.forcedStyleAndLayoutDuration)]),
    ]),
  )
  watch('event', (e) => V.events.push([e.name, Math.round(e.startTime), Math.round(e.processingStart - e.startTime), Math.round(e.processingEnd - e.processingStart), Math.round(e.duration), e.interactionId ?? 0]), { durationThreshold: 16 })

  // When React took the server's page over (its first element knows its fiber), looked for once a frame until it has.
  const hydrated = () => {
    const el = document.querySelector('main h1, main [data-glass-host], main')
    if (el && Object.keys(el).some((k) => k.startsWith('__reactFiber'))) K.first.hydrated = nNow()
    else nRaf(hydrated)
  }
  nRaf(hydrated)

  K.dump = () => {
    K.win.t1 = nNow()
    const scripts = performance.getEntriesByType('resource').filter((e) => e.initiatorType === 'script' || /\.m?js(\?|$)/.test(e.name))
    return {
      scripts: { n: scripts.length, bytes: scripts.reduce((s, e) => s + (e.decodedBodySize || 0), 0) },
      renders: K.renders, wins: [...K.wins, K.win], first: K.first, vitals: K.vitals, contexts: K.live(), nav: performance.getEntriesByType('navigation').map((e) => ({ responseEnd: e.responseEnd, domInteractive: e.domInteractive, domContentLoaded: e.domContentLoadedEventEnd, load: e.loadEventEnd }))[0], hidden: document.hidden, dpr: devicePixelRatio }
  }
})()
