// Every page at rest and through its main motion, frame by frame on a clock that stands still
// between frames: the pictures a change to the kit must leave exactly as they are.
//
//   node perf/kit/frames.mjs --url http://127.0.0.1:5221 --dir <folder> [--pages all] [--dpr 1,2]
//        [--profile phone,desktop] [--theme light,dark] [--patch <file>::<from>::<to>]
//        [--like <reference recording> …] [--demos]
//
// The page is stepped 1/60 s at a time on a frozen clock (frozen.mjs): frames 0-2 are the page at
// rest, the motion starts on frame 3.
//
// --demos records the page's other examples in place of the hero's motion, one after another: each is
// brought to the middle and left until it stands still (one frame), its first control is pressed,
// held for ten frames and let go, and thirty more are taken (every other one; a link is left alone): every tint, corner,
// material and direction the docs show, at rest and under a press. Its folders end in `-demos`.
//
// Kept per page and setting (settings.mjs), in `<dir>/<page>@<setting>/`:
//   fNNNN.png    the screen (Page.captureScreenshot, PNG: lossless)
//   frames.json  per frame, the SHA-256 of that PNG and of every 2D canvas's pixels (the glass,
//                copied out with drawImage into a canvas of the recorder's: the page's own
//                canvases are never read back, which could move them off the GPU)
// Compare two folders with pixels.mjs.
//
// What a recording cannot hold still, and pixels.mjs is told about with a second reference: the
// text caret is hidden (it blinks on the browser's clock), a native scroll and a view transition
// run on the compositor's clock, and a few sub-pixel edges of the page's chrome are rastered a
// level or two apart from one launch of the browser to the next.
//
// The browser's compositor may be a frame behind on a busy machine, and catches up while the clock
// stands still. So a screenshot is taken until two in a row are the same (four at most); with --like,
// until it is the reference's, and a page that does look different goes on looking different.
//
// --patch rewrites one string in what the server serves (no source file is touched): the control
// that a broken constant does show up as a difference.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { needWebSocket } from '../lib/cdp.mjs'
import { decodePng } from '../lib/png.mjs'
import { EPOCH, frozen } from './frozen.mjs'
import { pagesOf } from './pages.mjs'
import { browserOf, keyOf, optOf, settingsOf, touches } from './settings.mjs'

needWebSocket()
const args = process.argv.slice(2)
const opt = optOf(args)
const url = opt('url', 'http://127.0.0.1:5221').replace(/\/$/, '')
const dir = opt('dir', null)
const pages = pagesOf(opt('pages', 'all'))
const settings = settingsOf(opt)
if (settings.some((x) => x.profile === 'device')) throw new Error('frames are recorded on a clock that stands still: a headless browser of this machine, not a phone')
const demos = args.includes('--demos')
const patchArg = opt('patch', null)
const likes = args.flatMap((x, i) => (x === '--like' ? [args[i + 1]] : []))
if (!dir) throw new Error('--dir <folder> for the frames')
const patch = patchArg ? [((p) => ({ file: p[0], replace: [[p[1], p[2]]] }))(patchArg.split('::'))] : []

const sha = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 32)

for (const page of pages) {
  for (const setting of settings) {
    const name = keyOf(page, setting) + (demos ? '-demos' : '')
    const folder = path.join(dir, name)
    rmSync(folder, { recursive: true, force: true })
    mkdirSync(folder, { recursive: true })
    // A launch in which the page did not open as it does (its web fonts never came, or its text
    // was set differently from the reference's page at rest: both seen about once in fifty
    // launches) is not a recording of anything: it is made again, and how often is kept.
    for (let attempt = 0, again = true; again; attempt++) {
    again = false
    const browser = await browserOf(setting)
    try {
      const { tab, step, actsAt, total, fonts: fontsBefore, problems } = await frozen(browser, { url, page, setting, patch })
      // (A page of perf/bench has no web fonts to wait for.)
      const [set, all] = fontsBefore.split('/')
      if ((set !== all || (set === '0' && !page.path?.startsWith('/?'))) && attempt < 4) {
        process.stdout.write(`\r${name}: fonts ${fontsBefore}, again\n`)
        again = true
        continue
      }
      const frames = []
      const refs = likes.map((d) => path.join(d, name, 'frames.json')).filter((f) => existsSync(f)).map((f) => JSON.parse(readFileSync(f, 'utf8')).frames)
      let retaken = 0
      const shot = async () => Buffer.from((await tab.send('Page.captureScreenshot', { format: 'png', fromSurface: true, captureBeyondViewport: false, optimizeForSpeed: true })).data, 'base64')
      // The examples' own schedule: what is done before a frame is taken, and how many are stepped for it.
      const plan = []
      if (demos) {
        const n = await tab.evaluate(`document.querySelectorAll('main .bg-stage').length`)
        const mouse = !touches(setting)
        let at = null
        for (let i = 0; i < n; i++) {
          plan.push([async () => {
            await tab.evaluate(`document.querySelectorAll('main .bg-stage')[${i}].scrollIntoView({ block: 'center', behavior: 'instant' })`)
            await tab.evaluate(`__rec.settle().then(() => __rec.settle())`)
            await step(70)
            at = await tab.evaluate(`(() => { const el = [...document.querySelectorAll('main .bg-stage')[${i}].querySelectorAll('button, [role=radio], [role=tab], [role=switch], [role=checkbox], input, [data-glass-host]')].find((e) => { const r = e.getBoundingClientRect(); return r.width && r.height && r.top > 0 && r.bottom < innerHeight && !document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest('a[href]') }); if (!el) return null; const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })()`)
          }, 1])
          plan.push([async () => { if (at) await (mouse ? tab.mouse('mouseMoved', ...at).then(() => tab.mouse('mousePressed', ...at)) : tab.touch('touchStart', ...at)); await tab.evaluate(`__rec.settle().then(() => __rec.settle())`) }, 2])
          for (let k = 0; k < 4; k++) plan.push([null, 2])
          plan.push([async () => { if (at) await (mouse ? tab.mouse('mouseReleased', ...at) : tab.touch('touchEnd')); await tab.evaluate(`__rec.settle().then(() => __rec.settle())`) }, 2])
          for (let k = 0; k < 14; k++) plan.push([null, 2])
          // (Whatever the press opened is closed again. The key is sent inside the page: headless Chrome keeps an
          // Escape that nothing on the page takes for itself, and hands out no frames after it.)
          plan.push([() => tab.evaluate(`void (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true, cancelable: true }))`), 40])
        }
      } else for (let f = 0; f < total; f++) plan.push([() => actsAt(f), 1])
      for (let f = 0; f < plan.length; f++) {
        await plan[f][0]?.()
        await step(plan[f][1])
        let png = await shot()
        const known = refs.map((r) => r[f]?.png).filter(Boolean)
        for (let i = 0, was = sha(png); i < 3 && !known.includes(was); i++) {
          await tab.evaluate(`__rec.settle()`)
          const next = await shot(), now = sha(next)
          if (now === was) break
          png = next
          was = now
          retaken++
        }
        writeFileSync(path.join(folder, `f${String(f).padStart(4, '0')}.png`), png)
        const rest = likes.map((d) => path.join(d, name, 'f0000.png')).find((file) => existsSync(file))
        if (f === 0 && rest && attempt < 3) {
          const x = decodePng(readFileSync(rest)), y = decodePng(png)
          let n = 0
          if (x.data.length !== y.data.length) n = Infinity
          else for (let i = 0; i < x.data.length; i += 4) if (x.data[i] !== y.data[i] || x.data[i + 1] !== y.data[i + 1] || x.data[i + 2] !== y.data[i + 2]) n++
          if (n > 500) {
            process.stdout.write(`\r${name}: at rest ${n} px from --like, again\n`)
            again = true
            break
          }
        }
        frames.push({ f, png: sha(png), canvases: await tab.evaluate(`__rec.canvases()`) })
        if (f % 20 === 0) process.stdout.write(`\r${name} ${f + 1}/${plan.length}   `)
      }
      if (again) continue
      const fonts = await tab.evaluate(`[...document.fonts].map((f) => [f.family, f.weight, f.status, f.unicodeRange.slice(0, 14)].join(' ')).sort()`)
      writeFileSync(path.join(folder, 'frames.json'), JSON.stringify({ fonts, fontsBefore, url, page: page.slug, ...setting, epoch: EPOCH, rest: demos ? 1 : 3, patched: Object.fromEntries(tab.applied), problems, attempts: attempt + 1, retaken, late: await tab.evaluate(`__rec.late`), frames }))
      process.stdout.write(`\r${name} ${plan.length} frames${problems.length ? `   page errors: ${problems.length}` : ''}        \n`)
      if (patch.length && !tab.applied.size) throw new Error(`--patch: nothing served matched "${patch[0].file}"`)
    } finally {
      await browser.close()
    }
    }
  }
}
