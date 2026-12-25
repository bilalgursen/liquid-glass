// What one glass costs and what thirty do: the page of perf/bench (N glasses of one kind and nothing
// else) opened, left alone, one glass pressed and dragged, the page scrolled, every glass unmounted.
//
//   node perf/bench/build.mjs --out /tmp/bench && node perf/lib/serve.mjs /tmp/bench 5231
//   node perf/kit/many.mjs --url http://127.0.0.1:5231 [--vs http://127.0.0.1:5232]
//        [--kinds button,clear,tabs] [--n 1,10,30] [--rounds 1] [--cold] [--out many.json]
//        [--dpr 2] [--profile phone,desktop] [--theme light,dark] [--device 9222] [--cpu 6]
//
// Kinds: button, clear (a card of 340 × 220 with `surface="clear"`), card (the same card as it comes,
// frosted) and tabs. --vs: a second build of the page, with another copy of the kit in it (build.mjs
// --kit), run in turns with the first and printed beside it (`old → new`: --url is the old one).
// --cold: as in measure.mjs.
//
//   load.*    from the navigation, in ms: the first glass, the last one of those the page opens with, and
//             the last thing that woke the page before it came to rest; and what was asked for by then
//   rest.*    a second, once it has: what still wakes it and what it draws. All of it should be 0
//   press.*   a finger down on the glass nearest the middle of the screen, dragged across it, let go
//   scroll.*  the page moved down and up again. Of both: how many frames and how many of them late, and
//             the rest by the frame: ms of the main thread (all of it, and its scripts), draws, uploads,
//             pictures of the page, copies out of the shared canvas and how many had the browser copy
//             the whole of it (probe.js, `g2d.whole`)
//   up.*      held with the glasses there, at rest: MB of 2D canvases, of WebGL's drawing buffers and
//             textures, of the JS heap (after a forced collection), and how many elements and listeners
//   gone.*    the same with every glass unmounted, and again.* after they were put back and taken away
//             twice more: what grows between those two is a leak, what is in both is kept for the next
//             glass. The heap, the elements and the listeners are given over a page that never had one.
//             (UI SDK holds on to the control pressed last until something else is pressed, and with it
//             the whole list it stood in: the empty page is tapped once before it is read.)
import { writeFileSync } from 'node:fs'
import { needWebSocket, sleep } from '../lib/cdp.mjs'
import { PROBE, askedOf, cold, heldBy, rests, vsyncOf } from './measure.mjs'
import { perform, scroll } from './pages.mjs'
import { browserOf, optOf, settingsOf, tabOf, tagOf, touches } from './settings.mjs'
import { compare, median, round } from './stats.mjs'

needWebSocket()
const args = process.argv.slice(2)
const opt = optOf(args)
const urls = [opt('url', 'http://127.0.0.1:5231'), opt('vs', null)].filter(Boolean).map((u) => u.replace(/\/$/, ''))
const kinds = opt('kinds', 'button,clear,tabs').split(',')
const counts = opt('n', '1,10,30').split(',').map(Number)
const rounds = Number(opt('rounds', 1))
const settings = settingsOf(opt, { dpr: '2' })
const out = opt('out', null)

/** How far across its glass the finger goes, from and to, as fractions of its width (never up or down: the page would take that for a scroll). */
const DRAG = { button: [0.5, 1.1], clear: [0.3, 0.7], card: [0.3, 0.7], tabs: [0.17, 0.84] }
const GLASS = '.cell > [data-glass-host]'

/** What the open window has counted so far, and its frames. */
const READ = `(() => { const w = __kit.win; return { n: w.n, px: w.px, gaps: (w.frames ?? []).map((f) => f.gap), script: ['script.raf', 'script.timer', 'script.observer'].reduce((s, k) => s + (w.ms[k] ?? 0), 0), secs: (performance.now() - w.t0) / 1000 } })()`
const put = (m, name, all, by = 1) => {
  for (const [k, v] of Object.entries(all)) m[`${name}.${k}`] = v / by
}

const metrics = async (tab) => Object.fromEntries((await tab.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]))
/** What is held now: canvases and textures, and what the page holds of its own. */
async function held(tab) {
  const glass = await heldBy(tab)
  const { JSHeapUsedSize, Nodes, JSEventListeners } = await metrics(tab)
  return { ...glass, heapMB: JSHeapUsedSize / 1048576, elements: Nodes, listeners: JSEventListeners }
}

/** One page of `n` glasses of a kind, from its opening to the last of them gone, as flat numbers. `n` 0: only what a page without glass holds. */
async function once({ url, kind, n, setting }) {
  const mouse = !touches(setting)
  const browser = await browserOf(setting)
  let tab
  try {
    tab = await tabOf(browser, setting, { inject: [...(args.includes('--cold') ? [cold()] : []), PROBE] })
    const problems = []
    tab.on('Runtime.exceptionThrown', (e) => problems.push((e.exceptionDetails.exception?.description ?? e.exceptionDetails.text).slice(0, 200)))
    await tab.send('Performance.enable')
    if (setting.cpu !== 1) await tab.throttle(setting.cpu)
    await tab.goto(`${url}/?kind=${kind}&n=${n}`)
    await tab.waitFor(`typeof bench === 'function'`)
    const rested = await rests(tab)
    if (!n) return { up: await held(tab) }
    const vsync = await vsyncOf(tab, setting)
    const m = {}
    const first = await tab.evaluate(`__kit.first`)
    m['load.firstGlass'] = first.glass
    m['load.lastGlass'] = first.lastGlass
    m['load.rested'] = rested
    put(m, 'load', askedOf(await tab.evaluate(READ)))

    await tab.evaluate(`__kit.open('rest')`)
    await sleep(2000)
    const rest = await tab.evaluate(READ)
    put(m, 'rest', { frames: rest.n['wake.raf'] ?? 0, timers: rest.n['wake.timer'] ?? 0, observers: rest.n['wake.observer'] ?? 0, ...askedOf(rest) }, rest.secs)

    /** A window of frames around `doing`: what one of them costs. */
    const frames = async (name, doing) => {
      await tab.evaluate(`__kit.open('${name}', true)`)
      const a = await metrics(tab)
      await doing()
      const b = await metrics(tab)
      const w = await tab.evaluate(READ)
      await tab.evaluate(`__kit.close()`)
      m[`${name}.frames`] = w.gaps.length
      m[`${name}.late`] = w.gaps.filter((g) => g > vsync * 1.5).length
      put(m, name, { mainMs: (b.TaskDuration - a.TaskDuration) * 1000, scriptMs: w.script, ...askedOf(w) }, w.gaps.length)
    }
    /** A press (or a drag) on something of the page, by the finger or the mouse of the setting. */
    const hand = (step) => perform(tab, { slug: `${kind} × ${n}`, steps: [step] }, { mouse })
    const nth = await tab.evaluate(`(() => {
      const far = [...document.querySelectorAll('${GLASS}')].map((e) => { const r = e.getBoundingClientRect(); return Math.hypot(r.x + r.width / 2 - innerWidth / 2, r.y + r.height / 2 - innerHeight / 2) })
      return far.indexOf(Math.min(...far))
    })()`)
    const [from, to] = DRAG[kind]
    await frames('press', async () => {
      await hand(['drag', { sel: GLASS, nth, page: true }, [from, 0.5], [to, 0.5], 36, 16])
      await sleep(600)
    })
    await rests(tab)
    await frames('scroll', async () => {
      for (const dy of [300, -300]) await scroll(tab, dy, { mouse, speed: 700 })
      await sleep(200)
    })

    await rests(tab)
    // (What the probe has kept of the frames is not the page's to hold.)
    await tab.evaluate(`void (__kit.wins.length = 0)`)
    put(m, 'up', await held(tab))
    await tab.evaluate(`bench(0)`)
    await hand(['tap', { sel: 'main', page: true }])
    await rests(tab)
    put(m, 'gone', await held(tab))
    for (let i = 0; i < 2; i++) {
      await tab.evaluate(`bench(${n})`)
      await tab.waitFor(`!!document.querySelector('[data-glass-ready]')`)
      await sleep(1000)
      await tab.evaluate(`bench(0)`)
    }
    await rests(tab)
    put(m, 'again', await held(tab))
    m.errors = problems.length + (await tab.evaluate(`__kit.glErrors().length`))
    for (const p of problems) console.error(`${kind} × ${n}: ${p}`)
    return m
  } finally {
    if (setting.profile === 'device') await tab?.close()
    await browser.close()
  }
}

/** The page without a glass is what the heap, the elements and the listeners are counted from. */
const less = (m, none) => {
  for (const at of ['up', 'gone', 'again']) for (const k of ['heapMB', 'elements', 'listeners']) m[`${at}.${k}`] -= none.up[k]
  return Object.fromEntries(Object.entries(m).map(([k, v]) => [k, round(v, 4)]))
}
const shown = (x) => String(Math.abs(x) >= 100 ? Math.round(x) : Number(x.toPrecision(3)))

const kept = {}
for (const setting of settings) {
  const runs = new Map()
  for (let r = 0; r < rounds; r++) {
    // (In turns, and the order turns too: neither build is always the one that runs second.)
    const order = urls.map((_, i) => i)
    if (r % 2) order.reverse()
    const none = []
    for (const i of order) none[i] = await once({ url: urls[i], kind: kinds[0], n: 0, setting })
    for (const kind of kinds) for (const n of counts) for (const i of order) {
      const key = `${kind} × ${n}`
      if (!runs.has(key)) runs.set(key, urls.map(() => []))
      runs.get(key)[i].push(less(await once({ url: urls[i], kind, n, setting }), none[i]))
      if (out) writeFileSync(out, JSON.stringify({ urls, rounds, runs: { ...kept, [tagOf(setting)]: Object.fromEntries(runs) } }, null, 1))
    }
  }
  kept[tagOf(setting)] = Object.fromEntries(runs)
  for (const kind of kinds) {
    const sides = counts.map((n) => runs.get(`${kind} × ${n}`))
    console.log(`\n${kind}@${tagOf(setting)}   ${rounds} round(s)${urls.length > 1 ? `   A ${urls[0]} → B ${urls[1]}` : ''}`)
    console.log(`  ${''.padEnd(18)}${counts.map((n) => `× ${n}`.padStart(22)).join('')}`)
    const names = Object.keys(sides[0][0][0])
    const zero = names.filter((k) => sides.flat(2).every((m) => !m[k]))
    for (const k of names) {
      if (zero.includes(k)) continue
      const cells = sides.map((all) => {
        const [a, b] = all.map((ms) => shown(median(ms.map((m) => m[k]))))
        // (An arrow where the difference clears the bar of stats.mjs; one round has no spread to set a bar by.)
        const { verdict } = all.length > 1 && rounds > 1 ? compare(...all)[k] ?? {} : {}
        return b === undefined ? a : `${a} → ${b}${verdict === 'gain' ? ' ↓' : verdict === 'loss' ? ' ↑' : ''}`
      })
      console.log(`  ${k.padEnd(18)}${cells.map((c) => c.padStart(22)).join('')}`)
    }
    if (zero.length) console.log(`  0 throughout: ${zero.join(', ')}`)
  }
}
