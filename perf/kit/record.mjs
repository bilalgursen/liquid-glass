// The look of a build, recorded whole: every page's motion and every example (frames.mjs), in both
// themes and densities, a few recordings side by side.
//
//   node perf/kit/record.mjs --url http://127.0.0.1:5221 --dir <folder> [--pages all] [--jobs 3]
//        [--dpr 1,2] [--profile phone,desktop] [--theme light,dark] [--only motion|demos]
//        [--against <reference folder> [--also <another recording of it> …]]
//
// A recording is on a clock that stands still, so how long one takes changes nothing in it, and a
// few can run at once (three on this machine; with more the browser may hand a font or a picture
// over late, and the page is not itself: compare two recordings of the reference first, and add a
// third where they do not agree). What is there already is not made again: a run that was stopped
// goes on from where it was. Never beside a measurement: this loads the machine.
//
// --against compares every page as soon as it has been recorded (pixels.mjs, with --prune: the
// pictures that match are deleted) and lists at the end the ones that differ. Exit 1 when any does.
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { pagesOf } from './pages.mjs'
import { keyOf, optOf, settingsOf } from './settings.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const args = process.argv.slice(2)
const opt = optOf(args)
const url = opt('url', 'http://127.0.0.1:5221')
const dir = opt('dir', null)
if (!dir) throw new Error('--dir <folder> for the recordings')
const only = opt('only', null)
const against = opt('against', null)
const also = args.flatMap((x, i) => (x === '--also' ? [args[i + 1]] : []))
const jobs = []
for (const setting of settingsOf(opt, { theme: 'light,dark' }))
  for (const page of pagesOf(opt('pages', 'all'))) {
    if (only !== 'demos') jobs.push({ page, setting, demos: false })
    // (The landing page and the docs index have no examples beside their own.)
    if (only !== 'motion' && page.path.startsWith('/docs/')) jobs.push({ page, setting, demos: true })
  }
const nameOf = (j) => keyOf(j.page, j.setting) + (j.demos ? '-demos' : '')
mkdirSync(dir, { recursive: true })

const run = (script, extra) =>
  new Promise((done) => {
    const p = spawn(process.execPath, ['--experimental-websocket', '--no-warnings', path.join(here, script), ...extra], { stdio: ['ignore', 'pipe', 'pipe'] })
    let text = ''
    p.stdout.on('data', (d) => (text += d))
    p.stderr.on('data', (d) => (text += d))
    p.on('exit', (code) => done({ code, text }))
  })

const differs = [], failed = []
const t0 = Date.now()
let at = 0, finished = 0
const worker = async () => {
  while (at < jobs.length) {
    const j = jobs[at++]
    const name = nameOf(j)
    if (!existsSync(path.join(dir, name, 'frames.json'))) {
      const flags = ['--url', url, '--dir', dir, '--pages', j.page.slug, '--dpr', String(j.setting.dpr), '--profile', j.setting.profile, '--theme', j.setting.theme, ...(j.demos ? ['--demos'] : []), ...(against ? [against, ...also].flatMap((d) => ['--like', d]) : [])]
      let r
      for (let i = 0; i < 2; i++) if ((r = await run('frames.mjs', flags)).code === 0) break
      if (r.code) failed.push([name, r.text.split('\n').filter((l) => /Error/.test(l)).slice(-1)[0] ?? r.text.slice(-200)])
    }
    if (against && existsSync(path.join(dir, name, 'frames.json'))) {
      const r = await run('pixels.mjs', [against, dir, ...also.flatMap((a) => ['--also', a]), '--prune', '--name', name])
      if (r.code) differs.push([name, r.text.split('\n').find((l) => l.startsWith(name)) ?? r.text.slice(-300)])
    }
    finished++
    process.stdout.write(`\r${finished}/${jobs.length}  ${Math.round((Date.now() - t0) / 1000)} s   ${name}                    `)
  }
}
await Promise.all(Array.from({ length: Number(opt('jobs', 3)) }, worker))
process.stdout.write('\n')
for (const [n, why] of failed) console.log(`not recorded: ${n}: ${why}`)
if (against) {
  for (const [, line] of differs) console.log(line)
  console.log(`${jobs.length - failed.length} recording(s) against ${against}: ${differs.length ? `${differs.length} DIFFER` : 'all the same'}`)
  writeFileSync(path.join(dir, 'differs.json'), JSON.stringify(differs, null, 1))
}
process.exit(differs.length || failed.length ? 1 : 0)
