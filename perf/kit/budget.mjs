// The budget: what every page may ask for and hold, set from a build that is known to be good.
// Fails (exit 1) when a page of another build goes over.
//
//   node perf/kit/budget.mjs --url http://127.0.0.1:5221 [--pages all] [--dpr 2] [--profile phone,desktop]
//        [--theme light,dark] [--runs 3] [--counts] [--file perf/budget.json]
//   node perf/kit/budget.mjs --url <the good build> --write [the same]             (sets the limits)
//
// Counted on a clock that stands still (frozen.mjs), so that a build gives the same numbers every time,
// whatever else the machine is doing. From the opening of the page to the end of its main motion:
//   pictures     of the page (drawDom)
//   uploads      to the GPU, and uploadMB
//   draws        WebGL's
//   whole        copies of the whole shared canvas (`g2d.whole` in probe.js), and wholeMP
//   programs     shaders linked
//   contexts     WebGL contexts alive at the end of it
// Then, once what nobody holds any more has been collected, in MB:
//   canvasMB     the 2D canvases and WebGL's drawing buffers
//   textureMB    WebGL's textures
//   leftMB       all of these after the page has been left, by a link, for one without glass
// And in real time, on the slowed processor of settings.mjs, the median of `--runs` runs:
//   lateFrames   of the main motion. The noisy one, and the slow one to take: --counts leaves it out
//
// The limits live in perf/budget.json, a line for every page and setting; only what a line names is held.
// --write starts the file anew when it is asked for all the pages, else it changes the lines it is asked for.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { needWebSocket } from '../lib/cdp.mjs'
import { frozen } from './frozen.mjs'
import { PROBE, askedOf, heldBy, measuresOf, runOnce } from './measure.mjs'
import { pagesOf } from './pages.mjs'
import { browserOf, keyOf, optOf, settingsOf, touches } from './settings.mjs'
import { median, round } from './stats.mjs'

needWebSocket()
const here = path.dirname(fileURLToPath(import.meta.url))
const args = process.argv.slice(2)
const opt = optOf(args)
const file = path.resolve(opt('file', path.join(here, '..', 'budget.json')))
const url = opt('url', 'http://127.0.0.1:5221').replace(/\/$/, '')
const pages = pagesOf(opt('pages', 'all'))
const settings = settingsOf(opt, { dpr: '2' })
const runs = Number(opt('runs', 3))
const write = args.includes('--write')
if (settings.some((x) => x.profile === 'device')) throw new Error('a budget is counted on a clock that stands still: a headless browser of this machine, not a phone')

/** What is held, and the limit a good build's number sets: a twentieth more, nothing more of what there are only a few of, a quarter and three more late frames. */
const count = (x) => Math.ceil(x * 1.05)
const size = (x) => round(x * 1.05)
const few = (x) => x
const LIMIT = { pictures: count, uploads: count, uploadMB: size, draws: count, whole: count, wholeMP: size, programs: few, contexts: few, canvasMB: size, textureMB: size, leftMB: size, lateFrames: (x) => Math.ceil(x * 1.25) + 3 }
const names = Object.keys(LIMIT).filter((k) => k !== 'lateFrames' || !args.includes('--counts'))

/** The site opens in the visitor's language, and a laptop's browser says its machine's: the pages held to a limit are the English ones on any. */
const ENGLISH = `Object.defineProperty(navigator, 'languages', { get: () => ['en-US'] })`

/** One page on the frozen clock: what it has asked for by the end of its motion, what it holds then, and what is left once it is left. */
async function counted(page, setting) {
  const browser = await browserOf(setting)
  try {
    const { tab, step, actsAt, total } = await frozen(browser, { url, page, setting, inject: [PROBE, ENGLISH] })
    for (let f = 0; f < total; f++) {
      await actsAt(f)
      await step(1)
    }
    const { n, px, contexts } = await tab.evaluate(`({ n: __kit.win.n, px: __kit.win.px, contexts: __kit.live().filter((c) => c.state === 'live').length })`)
    const up = await heldBy(tab)

    await tab.evaluate(`document.querySelector('a[href="/changelog"]').click()`)
    for (let i = 0; !(await tab.evaluate(`location.pathname === '/changelog' && !document.querySelector('[data-glass-host]')`)); i++) {
      if (i === 600) throw new Error(`${page.slug}: the page was not left`)
      await step(1)
    }
    // (UI SDK keeps the control pressed last, and all it stood in, until something else is pressed: the new page's title. The engine tidies up a second after its last frame, the lean of the page and the wave ten after theirs.)
    const [x, y] = await tab.evaluate(`(() => { scrollTo({ top: 0, behavior: 'instant' }); const r = document.querySelector('main h1').getBoundingClientRect(); return [r.x + 8, r.y + r.height / 2] })()`)
    if (touches(setting)) await tab.touch('touchStart', x, y).then(() => tab.touch('touchEnd'))
    else for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await tab.mouse(type, x, y)
    await step(690)
    const left = await heldBy(tab)

    const got = { ...askedOf({ n, px }), programs: n['gl.linkProgram'] ?? 0, contexts, canvasMB: up.canvasMB + up.bufferMB, textureMB: up.textureMB, leftMB: left.canvasMB + left.bufferMB + left.textureMB }
    return Object.fromEntries(Object.entries(got).map(([k, v]) => [k, round(v)]))
  } finally {
    await browser.close()
  }
}

/** Its late frames, in real time: the median of the runs, or the worst of them to set a limit by. */
async function late(page, setting) {
  const all = []
  for (let i = 0; i < runs; i++) all.push(measuresOf(await runOnce({ url, page, setting, windows: ['motion'], inject: [ENGLISH] }))['motion.late'])
  return write ? Math.max(...all) : median(all)
}

if (!write && !existsSync(file)) throw new Error(`no ${file}: set the limits first, from a good build (--write)`)
const old = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).pages : {}
const limits = write && pages.length === pagesOf('all').length ? {} : { ...old }
const over = []
const row = (key, cells) => console.log(key.padEnd(26) + cells.map((c) => String(c).padStart(11)).join(''))
row('', names)
for (const page of pages) for (const setting of settings) {
  const key = keyOf(page, setting)
  if (!write && !old[key]) {
    row(key, ['no limit set'])
    continue
  }
  const got = await counted(page, setting)
  if (names.includes('lateFrames')) got.lateFrames = await late(page, setting)
  if (write) limits[key] = { ...old[key], ...Object.fromEntries(names.map((k) => [k, LIMIT[k](got[k])])) }
  const bad = names.filter((k) => got[k] > limits[key][k])
  over.push(...bad.map((k) => `${key}: ${k} ${got[k]}, and it may be ${limits[key][k]}`))
  row(key, names.map((k) => (bad.includes(k) ? '! ' : '') + got[k]))
}
if (write) {
  const note = 'What each page may ask for and hold, set from a good build by `node perf/kit/budget.mjs --write` (what the names mean is at the top of that file) and checked by `pnpm perf:budget`.'
  writeFileSync(file, JSON.stringify({ note, pages: limits }, null, 2) + '\n')
}
console.log(write ? `\nwritten to ${file}` : over.length ? `\nover the budget:\n  ${over.join('\n  ')}` : '\nwithin budget')
process.exit(over.length ? 1 : 0)
