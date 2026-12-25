// One page of the site, loaded and used once in one setting (settings.mjs: the phone profile with its
// processor slowed six times from before the page loads, a laptop, or a real phone; light or dark),
// and everything the probe counted.
//
//   node perf/kit/measure.mjs --url http://127.0.0.1:5221 [--pages all|button,card] [--dpr 1,2]
//        [--profile phone,desktop] [--theme light,dark] [--device 9222] [--runs 1] [--out <folder>]
//        [--label base] [--windows idle,motion,scroll] [--trace] [--react] [--lose] [--cpu 6]
//
// A run is a fresh browser with an empty profile (so the first glass pays for its shaders every
// time), in this order: load → left alone (`settle`) → the hero demo brought to the middle →
// once nothing has moved for a while, the `idle` window, nothing touched (asked for alone, `motion`
// begins at once, as a visitor in a hurry would) → `motion` window, the page's main motion (pages.mjs) → `scroll`,
// the page moved up and down a little with the glass on the screen → `away`, the same in the tallest
// stretch of the page that holds no glass (when there is one) → read. `--windows` leaves out what
// is not asked for (`--windows motion`: a run in half the time; the load is always counted).
//
// --out keeps every run as `<label>/<page>@<setting>-<run>.json` (the probe's dump whole, the flat
// measures, the console). --trace also keeps Chrome's own trace of the run, whole and gzipped
// beside it (`.trace.json.gz`), a sampling heap profile of the motion (`.heap.json`); runs with
// a trace are for reading, not for timing: tracing this much slows the page.
// --cold: the shaders are compiled as on a first visit. (The browser and, on a Mac, the system keep
// what they have compiled once, and the second run of a page finds it ready.)
// --react counts React's commits and the components that rendered in them (it walks the tree after
// every commit: counts only, never times).
// --lose loses every WebGL context at the end (WEBGL_lose_context) and notes what came back.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { needWebSocket, sleep, traceToFile } from '../lib/cdp.mjs'
import { centre, clearOfGlass, pagesOf, perform, scroll } from './pages.mjs'
import { browserOf, keyOf, optOf, settingOf, settingsOf, tabOf, touches } from './settings.mjs'
import { median, quantile, round, summarise } from './stats.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
export const PROBE = readFileSync(path.join(here, 'probe.js'), 'utf8')
const REACT = 'window.__kitReact = true'
let colds = Date.now() % 9e6
/** Each fragment shader of the run made a source of its own, by a test that never holds: nothing kept from another run fits it. */
export const cold = () => `(() => {
  const P = WebGL2RenderingContext.prototype, set = P.shaderSource
  P.shaderSource = function (sh, text) { return set.call(this, sh, text.replace(/void main\\(\\) \\{(?=[^]*(outColor|gl_FragCoord))/, 'void main() {\\n  if (gl_FragCoord.x < -${++colds}.0) discard;')) }
})()`

/** A frame is late when it took more than one and a half of the screen's (60 a second, or what a real phone's screen does). */
export const VSYNC = 1000 / 60
/** (A phone's own screen may run at 90 or 120 a second: what a late frame is there is read from it.) */
export const vsyncOf = (tab, s) => (s.profile === 'device' ? tab.evaluate(`new Promise((r) => { const t = []; const f = (n) => { t.push(n); t.length < 40 ? requestAnimationFrame(f) : r(t.slice(1).map((x, i) => x - t[i]).sort((a, b) => a - b)[19]) }; requestAnimationFrame(f) })`) : VSYNC)

/** Until nothing has woken the page or been drawn for 2.6 s (at rest the engine still does a thing or two, 2 s apart), or 20 s have gone. When that last was. */
export async function rests(tab) {
  let last = ''
  let since = 0
  for (let i = 0; i < 80; i++) {
    const [now, seen] = await tab.evaluate(`[performance.now(), ['wake.raf', 'wake.timer', 'wake.observer', 'gl.drawArrays', 'gl.texSubImage2D', 'dd'].map((k) => __kit.win.n[k] ?? 0).join()]`)
    if (seen !== last) (last = seen), (since = now)
    else if (now - since > 2600) break
    await sleep(250)
  }
  return since
}

/** What a run goes through after the load, unless it is told less. */
export const WINDOWS = ['idle', 'motion', 'scroll']

export async function runOnce({ url, page, setting, idleMs = 3000, windows = WINDOWS, react = false, traceFile = null, lose = false, inject = [], patch = [], flags = [], extra = null, fresh = false }) {
  const s = settingOf(setting)
  const mouse = !touches(s)
  const browser = await browserOf(s, flags)
  const log = []
  let tab
  try {
    tab = await tabOf(browser, s, { inject: [...(react ? [REACT] : []), ...(fresh ? [cold()] : []), PROBE, ...inject], patch })
    await tab.send('Log.enable')
    tab.on('Log.entryAdded', (e) => /warning|error/.test(e.entry.level) && log.push({ level: e.entry.level, source: e.entry.source, text: e.entry.text.slice(0, 300), url: e.entry.url }))
    tab.on('Runtime.consoleAPICalled', (e) => /warning|error/.test(e.type) && log.push({ level: e.type, source: 'console', text: e.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 300) }))
    tab.on('Runtime.exceptionThrown', (e) => log.push({ level: 'exception', source: 'page', text: (e.exceptionDetails.exception?.description ?? e.exceptionDetails.text).slice(0, 300) }))
    if (s.cpu !== 1) await tab.throttle(s.cpu)
    const endTrace = traceFile ? await traceToFile(tab, traceFile) : null
    await tab.goto(url + page.path)
    await tab.waitFor(`document.fonts.status === 'loaded'`)
    await sleep(page.settle)
    await centre(tab, page)
    await sleep(900)
    const vsync = await vsyncOf(tab, s)
    if (windows.includes('idle')) {
      await rests(tab)
      await tab.evaluate(`__kit.open('idle')`)
      await sleep(idleMs)
    }
    if (traceFile) await tab.send('HeapProfiler.enable').then(() => tab.send('HeapProfiler.startSampling', { samplingInterval: 8192, includeObjectsCollectedByMajorGC: true, includeObjectsCollectedByMinorGC: true }))
    if (windows.includes('motion')) {
      await tab.evaluate(`__kit.open('motion', true)`)
      await sleep(300)
      await perform(tab, page, { mouse })
      await sleep(page.after)
    }
    await tab.evaluate(`__kit.close()`)
    const heap = traceFile ? (await tab.send('HeapProfiler.stopSampling')).profile : null
    const memory = await tab.evaluate(`__kit.memory()`)
    if (windows.includes('scroll') && page.slug !== 'landing') {
      const move = async (name, dy) => {
        await sleep(500)
        await tab.evaluate(`__kit.open('${name}', true)`)
        await sleep(100)
        for (const d of [dy, -dy]) {
          await scroll(tab, d, { mouse, speed: 700 })
          await sleep(350)
        }
        await tab.evaluate(`__kit.close()`)
      }
      await centre(tab, page)
      await move('scroll', 160)
      const clear = await clearOfGlass(tab)
      if (clear !== null) {
        await tab.evaluate(`scrollTo({ top: ${clear}, behavior: 'instant' })`)
        await sleep(400)
        await move('away', 300)
      }
    }
    const errors = await tab.evaluate(`__kit.glErrors()`)
    const dump = await tab.evaluate(`__kit.dump()`)
    // What a script that injected a probe of its own wants back from the page (gpu.mjs).
    const more = extra ? await tab.evaluate(extra) : null
    let lost = null
    if (lose) {
      await centre(tab, page)
      await tab.evaluate(`__kit.lose()`)
      await sleep(1500)
      // What a visitor would do next: touch the page (a tap on the hero demo), then wait.
      await perform(tab, { ...page, steps: page.steps.filter((x) => x[0] === 'tap').slice(0, 1) }, { mouse }).catch(() => {})
      await sleep(2500)
      const mid = await tab.evaluate(`({ lost: __kit.lostReport(), contexts: __kit.live() })`)
      await tab.evaluate(`__kit.restore()`)
      await sleep(2500)
      lost = { beforeRestore: mid, afterRestore: await tab.evaluate(`({ lost: __kit.lostReport(), contexts: __kit.live(), glass: [...document.querySelectorAll('[data-glass-host]')].map((h) => h.hasAttribute('data-glass-ready')) })`) }
    }
    const traceBytes = endTrace ? await endTrace() : 0
    return { page: page.slug, setting: s, url, vsync, dump, memory, errors, log, heap, lost, traceBytes, extra: more }
  } finally {
    if (s.profile === 'device') await tab?.close()
    await browser.close()
  }
}

const mp = (px) => (px ?? 0) / 1e6
const MB = 1048576

/** What a window of the probe's asked of the GPU and of the page (`pictures`: the Ranges of `drawDom`, less those a lens measures its labels with). */
export const askedOf = ({ n, px }) => ({
  pictures: (n.dd ?? 0) - (n['dd.label'] ?? 0),
  uploads: (n['gl.texImage2D'] ?? 0) + (n['gl.texSubImage2D'] ?? 0),
  uploadMB: (((px['gl.texImage2D'] ?? 0) + (px['gl.texSubImage2D'] ?? 0)) * 4) / MB,
  draws: n['gl.drawArrays'] ?? 0,
  copies: n['g2d.drawImageGL'] ?? 0,
  whole: n['g2d.whole'] ?? 0,
  wholeMP: mp(px['g2d.whole']),
})

/** What the page holds now, in MB, once what nobody holds any more has been collected (the second time takes what the first let go of). */
export async function heldBy(tab) {
  for (let i = 0; i < 2; i++) await tab.send('HeapProfiler.collectGarbage')
  const { gl, flat } = await tab.evaluate(`__kit.memory()`)
  return {
    canvasMB: (flat.onBytes + flat.offBytes) / MB,
    bufferMB: gl.reduce((sum, g) => sum + g.buffer, 0) / MB,
    textureMB: gl.reduce((sum, g) => sum + g.textureBytes, 0) / MB,
  }
}

/** A run as flat numbers (all of them costs: lower is better). */
export function measuresOf(run) {
  const { dump } = run
  const win = (name) => dump.wins.find((w) => w.name === name) ?? { n: {}, ms: {}, px: {}, frames: [], inputs: [], t0: 0, t1: 0 }
  const load = win('load')
  const idle = win('idle')
  const motion = win('motion')
  const m = {}
  const late = (run.vsync ?? VSYNC) * 1.5
  const uploadsOf = (w) => (w.n['gl.texImage2D'] ?? 0) + (w.n['gl.texSubImage2D'] ?? 0)
  const V = dump.vitals
  // Load.
  m['load.fcp'] = V.fcp
  m['load.lcp'] = V.lcp
  m['load.cls'] = V.cls
  const loadEnd = load.t1
  const tasks = V.longtasks.filter(([t]) => t < loadEnd)
  m['load.tbt'] = tasks.reduce((s, [t, d]) => s + (t >= V.fcp ? Math.max(0, d - 50) : 0), 0)
  m['load.longest'] = Math.max(0, ...tasks.map(([, d]) => d))
  m['load.jsKB'] = (dump.scripts?.bytes ?? 0) / 1024
  m['load.hydrated'] = dump.first.hydrated ?? NaN
  m['load.context'] = dump.first.context ?? NaN
  m['load.firstGlass'] = dump.first.glass ?? NaN
  m['load.shaderMs'] = dump.first.shaderMs ?? NaN
  m['load.compileToGlass'] = dump.first.glass !== undefined && dump.first.compile !== undefined ? dump.first.glass - dump.first.compile : NaN
  m['load.dd'] = load.n.dd ?? 0
  m['load.uploads'] = (load.n['gl.texImage2D'] ?? 0) + (load.n['gl.texSubImage2D'] ?? 0)
  m['load.draws'] = load.n['gl.drawArrays'] ?? 0
  m['load.sync'] = Object.entries(load.n).reduce((s, [k, v]) => s + (k.startsWith('sync.') ? v : 0), 0)
  m['load.syncMs'] = Object.entries(load.ms).reduce((s, [k, v]) => s + (k.startsWith('sync.') ? v : 0), 0)
  // Contexts.
  const live = dump.contexts.filter((c) => c.state === 'live')
  m['ctx.asked'] = dump.contexts.length
  m['ctx.live'] = live.length
  m['ctx.depth'] = live.filter((c) => c.got?.depth).length
  // Idle, a second.
  const had = (name) => dump.wins.some((w) => w.name === name)
  const sec = Math.max(0.001, (idle.t1 - idle.t0) / 1000)
  for (const [key, from] of [['raf', 'wake.raf'], ['timer', 'wake.timer'], ['observer', 'wake.observer'], ['draws', 'gl.drawArrays'], ['copies', 'g2d.drawImageGL'], ['dd', 'dd']]) m[`idle.${key}`] = (idle.n[from] ?? 0) / sec
  m['idle.uploads'] = ((idle.n['gl.texImage2D'] ?? 0) + (idle.n['gl.texSubImage2D'] ?? 0)) / sec
  m['idle.scriptMs'] = ((idle.ms['script.raf'] ?? 0) + (idle.ms['script.timer'] ?? 0) + (idle.ms['script.observer'] ?? 0)) / sec
  // Motion.
  const frames = motion.frames ?? []
  const gaps = frames.map((f) => f.gap)
  const scripts = frames.map((f) => f.script)
  m['motion.frames'] = frames.length
  m['motion.gapMedian'] = median(gaps)
  m['motion.gapP95'] = quantile(gaps, 0.95)
  m['motion.gapP99'] = quantile(gaps, 0.99)
  m['motion.gapMax'] = Math.max(0, ...gaps)
  m['motion.late'] = gaps.filter((g) => g > late).length
  // (How long the page stood still past what a frame may take, added up: one frame of 200 ms is not one of 30.)
  m['motion.jank'] = gaps.reduce((sum, g) => sum + (g > late ? g - (run.vsync ?? VSYNC) : 0), 0)
  m['motion.scriptMedian'] = median(scripts)
  m['motion.scriptP95'] = quantile(scripts, 0.95)
  m['motion.scriptMax'] = Math.max(0, ...scripts)
  m['motion.scriptSum'] = scripts.reduce((s, x) => s + x, 0)
  m['motion.dd'] = motion.n.dd ?? 0
  m['motion.uploads'] = (motion.n['gl.texImage2D'] ?? 0) + (motion.n['gl.texSubImage2D'] ?? 0)
  m['motion.uploadMP'] = mp(motion.px['gl.texImage2D']) + mp(motion.px['gl.texSubImage2D'])
  m['motion.uploadMs'] = (motion.ms['gl.texImage2D'] ?? 0) + (motion.ms['gl.texSubImage2D'] ?? 0)
  m['motion.realloc'] = (motion.n['gl.texImage2D'] ?? 0) + (motion.n['gl.texStorage2D'] ?? 0)
  m['motion.mips'] = motion.n['gl.generateMipmap'] ?? 0
  m['motion.mipMP'] = mp(motion.px['gl.generateMipmap'])
  m['motion.mipMs'] = motion.ms['gl.generateMipmap'] ?? 0
  m['motion.draws'] = motion.n['gl.drawArrays'] ?? 0
  m['motion.drawMs'] = motion.ms['gl.drawArrays'] ?? 0
  m['motion.shadedMP'] = mp(motion.px['gl.shaded'])
  m['motion.shadedOffMP'] = mp(motion.px['gl.shadedOffscreen'])
  m['motion.copies'] = motion.n['g2d.drawImageGL'] ?? 0
  m['motion.copyMP'] = mp(motion.px['g2d.drawImageGL'])
  m['motion.copyMs'] = motion.ms['g2d.drawImageGL'] ?? 0
  m['motion.whole'] = motion.n['g2d.whole'] ?? 0
  m['motion.wholeMP'] = mp(motion.px['g2d.whole'])
  m['motion.draw2d'] = motion.n['g2d.drawImage'] ?? 0
  m['motion.rects'] = motion.n['layout.rect'] ?? 0
  m['motion.styles'] = motion.n['layout.style'] ?? 0
  m['motion.rangeRects'] = motion.n['layout.rangeRects'] ?? 0
  m['motion.resizes'] = motion.n['canvas.resize'] ?? 0
  m['motion.uniforms'] = Object.entries(motion.n).reduce((s, [k, v]) => s + (k.startsWith('gl.uniform') ? v : 0), 0)
  m['motion.sync'] = Object.entries(motion.n).reduce((s, [k, v]) => s + (k.startsWith('sync.') ? v : 0), 0)
  m['motion.syncMs'] = Object.entries(motion.ms).reduce((s, [k, v]) => s + (k.startsWith('sync.') ? v : 0), 0)
  // Long animation frames of the motion, and the layout a script forced in them.
  const loaf = V.loaf.filter(([t]) => t >= motion.t0 && t <= motion.t1)
  m['motion.loaf'] = loaf.length
  m['motion.loafBlocking'] = loaf.reduce((sum, e) => sum + e[2], 0)
  m['motion.loafForced'] = loaf.reduce((sum, e) => sum + e[3], 0)
  // Scrolling, with the glass on the screen and with none of it near.
  for (const name of ['scroll', 'away']) {
    const w = dump.wins.find((x) => x.name === name)
    if (!w) continue
    const g = (w.frames ?? []).map((f) => f.gap)
    m[`${name}.late`] = g.filter((x) => x > late).length
    m[`${name}.gapMax`] = Math.max(0, ...g)
    m[`${name}.dd`] = w.n.dd ?? 0
    m[`${name}.uploads`] = uploadsOf(w)
    m[`${name}.draws`] = w.n['gl.drawArrays'] ?? 0
    m[`${name}.raf`] = w.n['wake.raf'] ?? 0
    m[`${name}.rects`] = w.n['layout.rect'] ?? 0
    m[`${name}.styles`] = w.n['layout.style'] ?? 0
    m[`${name}.scriptMs`] = (w.ms['script.raf'] ?? 0) + (w.ms['script.timer'] ?? 0) + (w.ms['script.observer'] ?? 0)
  }
  // Held once the motion is over, in MB.
  if (run.memory) {
    const mb = (b) => b / MB
    m['mem.glBuffers'] = mb(run.memory.gl.reduce((sum, g) => sum + g.buffer, 0))
    m['mem.glTextures'] = mb(run.memory.gl.reduce((sum, g) => sum + g.textureBytes, 0))
    m['mem.canvasOn'] = mb(run.memory.flat.onBytes)
    m['mem.canvasOff'] = mb(run.memory.flat.offBytes)
    m['mem.all'] = m['mem.glBuffers'] + m['mem.glTextures'] + m['mem.canvasOn'] + m['mem.canvasOff']
  }
  // React, when it was counted (--react).
  if (dump.renders) for (const name of ['load', 'idle', 'motion', 'scroll', 'away']) {
    const w = dump.wins.find((x) => x.name === name)
    if (!w) continue
    m[`react.${name}Commits`] = w.n['react.commits'] ?? 0
    m[`react.${name}Renders`] = w.n['react.renders'] ?? 0
  }
  const first = motion.inputs?.find((i) => i.type === 'pointerdown' || i.type === 'keydown')
  m['input.seen'] = first?.seen ?? NaN
  m['input.toDraw'] = first?.toDraw ?? NaN
  m['input.toFrame'] = first?.toFrame ?? NaN
  const inWindow = V.events.filter(([, t]) => t >= motion.t0 && t <= motion.t1)
  m['input.eventMax'] = inWindow.length ? Math.max(...inWindow.map((e) => e[4])) : NaN
  m['errors.gl'] = run.errors.length
  m['errors.console'] = run.log.length
  for (const k of Object.keys(m)) {
    // (A window that was not run has nothing to say: it is left out, not zero.)
    if ((k.startsWith('idle.') && !had('idle')) || (/^(motion|input)\./.test(k) && !had('motion'))) delete m[k]
    else if (typeof m[k] === 'number' && Number.isFinite(m[k])) m[k] = round(m[k], 3)
  }
  return m
}

/** The lines worth printing for a set of runs of one page. */
export const HEADLINE = ['load.lcp', 'load.tbt', 'load.hydrated', 'load.firstGlass', 'load.shaderMs', 'load.syncMs', 'ctx.live', 'idle.raf', 'idle.draws', 'idle.dd', 'motion.gapMedian', 'motion.gapP95', 'motion.gapP99', 'motion.late', 'motion.jank', 'motion.scriptP95', 'motion.scriptSum', 'motion.dd', 'motion.uploads', 'motion.uploadMP', 'motion.mips', 'motion.mipMP', 'motion.draws', 'motion.shadedMP', 'motion.copies', 'motion.whole', 'motion.rects', 'motion.styles', 'motion.sync', 'motion.loaf', 'input.toDraw', 'input.toFrame', 'scroll.late', 'scroll.dd', 'scroll.draws', 'scroll.scriptMs', 'away.late', 'away.dd', 'away.draws', 'away.scriptMs', 'mem.all', 'react.loadRenders', 'react.motionRenders', 'react.scrollRenders', 'errors.gl', 'errors.console']

export const nameOf = (page, setting, i) => `${keyOf(page, setting)}-${String(i).padStart(2, '0')}`

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  needWebSocket()
  const args = process.argv.slice(2)
  const opt = optOf(args)
  const url = opt('url', 'http://127.0.0.1:5221').replace(/\/$/, '')
  const pages = pagesOf(opt('pages', 'all'))
  const settings = settingsOf(opt)
  const runs = Number(opt('runs', 1))
  const out = opt('out', null)
  const label = opt('label', 'base')
  const withTrace = args.includes('--trace')
  const lose = args.includes('--lose')
  const react = args.includes('--react')
  const windows = opt('windows', WINDOWS.join(',')).split(',')
  const dir = out ? path.join(out, label) : null
  if (dir) mkdirSync(dir, { recursive: true })
  for (const page of pages) {
    for (const setting of settings) {
      const all = []
      for (let i = 0; i < runs; i++) {
        const name = nameOf(page, setting, i)
        let run
        for (let attempt = 0; attempt < 3 && !run; attempt++) {
          try {
            run = await runOnce({ url, page, setting, windows, lose, react, fresh: args.includes('--cold'), traceFile: withTrace && dir ? path.join(dir, `${name}.trace.json.gz`) : null })
          } catch (e) {
            console.error(`${name}: ${e.message}${attempt < 2 ? ' (again)' : ''}`)
          }
        }
        if (!run) continue
        const measures = measuresOf(run)
        all.push(measures)
        if (dir) {
          const { heap, ...rest } = run
          writeFileSync(path.join(dir, `${name}.json`), JSON.stringify({ ...rest, measures }))
          if (heap) writeFileSync(path.join(dir, `${name}.heap.json`), JSON.stringify(heap))
        }
      }
      const s = summarise(all)
      console.log(`\n${keyOf(page, setting)}   ${all.length} run(s)`)
      for (const k of HEADLINE) if (s[k]) console.log(`  ${k.padEnd(22)} ${String(s[k].median).padStart(10)}${all.length > 1 ? `  ± ${s[k].mad} (MAD)   ${s[k].min} … ${s[k].max}` : ''}`)
    }
  }
}
