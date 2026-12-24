// The shader, by itself: the draws draws.mjs took down, drawn again with one shader after another
// on the same input. How long each takes on this GPU (or this phone's), and how many pixels come
// out other than with the first one.
//
//   node perf/kit/shader.mjs --draws <folder of draws> --shaders base=<engine.ts>,mine=<engine.ts>
//        [--pick button@2x,card] [--only 'rest'] [--rounds 9] [--reps 6] [--weak] [--out file.json]
//        [--salt 3] [--serve 5230] [--float [--maps <folder>]] [--at 128,64] [--pictures <folder>]
//
// `--shaders`: names and the engine.ts each is read from (its VERTEX and FRAGMENT), and after a colon
// the parts it is compiled with (PARTS in engine.ts): `:own` = those each draw needs, as the engine
// picks them, `:every` = all of them, or a list (`:FRAME+BEND`, `:own+NEAR`). A draw's face is always added
// and one without a face gets none, but for `:all`: one program with everything for every draw. `--rounds 0`:
// only the pixels. `--weak`: the processor in place of the GPU (SwiftShader). `--serve`: opens no
// browser and prints the address to open on a phone in the same network; it ends when the phone has
// sent its numbers. `--salt n`: how long each takes to compile, n times over, each time as a source no
// cache has seen (its first pixel included: some drivers put the work off until then).
//
// A shader that is only being tried out can read the frost of a face from a small picture of its own
// (FACEPASS, uFacePass and uFacePic: not in the kit): `:own+FACEPASS^2` draws that picture first, one texel
// for every 2 px each way; `^2k` leaves its drawing out of the time (a frame that kept it), and `^2t` gives
// it ten bits a colour in place of eight (`f`: 32-bit floats, nothing lost).
// `^1b`: the kit's own way of keeping a face's frost (KEEP in engine.ts); `^1bk` = a frame that has it.
//
// `--float`: the draws are made into 32-bit floats too, and compared bit for bit: two shaders that are
// the same there are the same everywhere on this GPU, not only on the pixels that were looked at.
// `--at x,y`: a shader that knows where on the canvas it draws (uAt) is drawn that far into it, the
// others where they always were: a glass comes out the same wherever on the shared canvas it lies.
// `--maps`: a picture of where each differs (the brighter, the more; black = the same bits).
// `--pictures`: what each shader draws, over the page behind it, and beside it where it differs from
// the first (black = the same, white = 16 levels of 255 or more).
//
// A draw is timed `k` times over, blended (a GPU that draws in tiles drops a draw that the next one
// covers), k chosen so that a sample takes about `--reps` ms, and waited for by reading one pixel
// back; the same with a shader that does nothing is taken off. The shaders take turns, the order
// turned round each time.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { launch, needWebSocket, openTab } from '../lib/cdp.mjs'
import { encodePng } from '../lib/png.mjs'
import { optOf } from './settings.mjs'
import { mad, median } from './stats.mjs'

needWebSocket()
const args = process.argv.slice(2)
const opt = optOf(args)
const folder = opt('draws', null)
const pick = opt('pick', '').split(',').filter(Boolean)
const files = readdirSync(folder).filter((f) => f.endsWith('.json') && (!pick.length || pick.some((p) => f === `${p}.json` || f.startsWith(`${p}@`)))).sort()
const rounds = Number(opt('rounds', 9))
const reps = Number(opt('reps', 6))
const weak = args.includes('--weak')
const serve = opt('serve', null)
const maps = opt('maps', null)
if (maps) mkdirSync(maps, { recursive: true })
const pictures = opt('pictures', null)
if (pictures) mkdirSync(pictures, { recursive: true })

/** A template literal of a file, as its text. */
// (A shader is one string, or several with its notes between them.)
const literal = (text, name) => {
  let at = text.indexOf(`const ${name} =`)
  if (at < 0) throw new Error(`no ${name}`)
  at += `const ${name} =`.length
  let all = ''
  for (;;) {
    at += /^(?:\s|\/\/[^\n]*\n)*/.exec(text.slice(at))[0].length
    if (text[at] !== '`') throw new Error(`${name} is more than strings`)
    const end = text.indexOf('`', at + 1)
    all += new Function(`return ${text.slice(at, end + 1)}`)()
    const more = /^\s*\+/.exec(text.slice(end + 1))
    if (!more) return all
    at = end + 1 + more[0].length
  }
}
const variants = opt('shaders', '').split(',').filter(Boolean).map((s) => {
  const [name, from] = s.split('=')
  const [file, asked = ''] = from.split(':')
  const [parts, pass] = asked.split('^')
  const text = readFileSync(file, 'utf8')
  const plain = literal(text, 'FRAGMENT')
  return { name, vertex: literal(text, 'VERTEX'), plain, parts, texel: pass ? parseFloat(pass) : 0, kept: /k/.test(pass ?? ''), ten: /t/.test(pass ?? ''), full: /f/.test(pass ?? ''), bytes: /b/.test(pass ?? '') }
})

let answer
const answered = new Promise((r) => (answer = r))
const server = createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://x')
  const send = (type, body) => (res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' }), res.end(body))
  if (req.method === 'POST' && pathname.startsWith('/map/')) {
    // A picture of where a shader differs, its bottom row first: written as a PNG, the right way up.
    const { searchParams } = new URL(req.url, 'http://x')
    const [w, h] = [Number(searchParams.get('w')), Number(searchParams.get('h'))]
    const parts = []
    req.on('data', (d) => parts.push(d)).on('end', () => {
      const g = Buffer.concat(parts), px = Buffer.alloc(w * h * 4, 255)
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) px.fill(g[(h - 1 - y) * w + x], (y * w + x) * 4, (y * w + x) * 4 + 3)
      writeFileSync(path.join(maps, decodeURIComponent(path.basename(pathname)).replace('.pgm', '.png')), encodePng(w, h, px))
      send('text/plain', 'ok')
    })
  } else if (req.method === 'POST' && pathname.startsWith('/picture/')) {
    const parts = []
    req.on('data', (d) => parts.push(d)).on('end', () => { writeFileSync(path.join(pictures, decodeURIComponent(path.basename(pathname))), Buffer.concat(parts)); send('text/plain', 'ok') })
  } else if (req.method === 'POST') {
    const parts = []
    req.on('data', (d) => parts.push(d)).on('end', () => { send('text/plain', 'ok'); answer(JSON.parse(Buffer.concat(parts).toString())) })
  } else if (pathname === '/') send('text/html', readFileSync(new URL('./shader.html', import.meta.url)))
  else if (pathname === '/job.json') send('application/json', JSON.stringify({ variants, files, rounds, reps, salt: Number(opt('salt', 0)), only: opt('only', null), float: args.includes('--float'), maps: !!maps, pictures: !!pictures, at: opt('at', null)?.split(',').map(Number) ?? null }))
  else if (pathname.startsWith('/draws/') && files.includes(path.basename(pathname))) send('application/json', readFileSync(path.join(folder, path.basename(pathname))))
  else (res.writeHead(404), res.end())
})
await new Promise((r) => server.listen(serve ? Number(serve) : 0, serve ? '0.0.0.0' : '127.0.0.1', r))
const port = server.address().port
let browser
if (serve) {
  const own = Object.values(os.networkInterfaces()).flat().filter((a) => a.family === 'IPv4' && !a.internal).map((a) => `http://${a.address}:${port}/`)
  console.log(`Open on the phone: ${own.join('  or  ')}`)
} else {
  browser = await launch({ flags: weak ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : [] })
  const tab = await openTab(browser, { phone: null })
  await tab.goto(`http://127.0.0.1:${port}/`)
}
let late
const got = await Promise.race([answered, ...(serve ? [] : [new Promise((r) => (late = setTimeout(() => r({ error: 'no answer in fifteen minutes' }), 15 * 60000)))])])
clearTimeout(late)
await browser?.close()
server.close()
server.closeAllConnections?.()
if (got.error) throw new Error(got.error)
if (opt('out', null)) writeFileSync(opt('out'), JSON.stringify({ shaders: variants.map((v) => v.name), ...got }, null, 1))

console.log(got.renderer)
console.log('compiled and linked: ' + got.compile.map(([k, ms]) => `${variants[Number(k.split('|')[0])].name}${k.endsWith('true') ? ' (face)' : ''} ${ms.toFixed(0)} ms`).join(', '))
const names = variants.map((v) => v.name)
if (got.fresh?.length) for (const faced of [false, true]) console.log(`never seen before${faced ? ', face' : ''}: ${names.map((n, i) => { const own = got.fresh.filter((f) => f[0] === i && f[1] === faced); return `${n} ${median(own.map((f) => f[2])).toFixed(0)} ms, first pixel ${median(own.map((f) => f[3])).toFixed(0)}` }).join('   ')}`)
console.log(`${'draw'.padEnd(34)}${'px'.padStart(8)}  ${names.map((n) => n.padStart(12)).join('')}   (ms a draw, against ${names[0]})`)
const share = names.map(() => [])
for (const r of got.results) {
  const ms = r.variants.map((v) => (v.ms.length ? median(v.ms) : NaN))
  ms.forEach((x, i) => share[i].push(x / ms[0]))
  const cells = ms.map((x, i) => (Number.isNaN(x) ? '' : i ? `${((x / ms[0]) * 100).toFixed(0)}%` : `${x.toFixed(3)}±${mad(r.variants[0].ms).toFixed(3)}`).padStart(12))
  const apart = r.variants.map((v, i) => (i && v.apart.count ? `  ${names[i]}: ${v.apart.count} px apart, ${v.apart.most} at most` : '')).join('')
  const bits = r.variants.map((v, i) => (i && v.floats?.count ? `  ${names[i]}: ${v.floats.count} px (${((v.floats.count / r.px) * 100).toFixed(1)}%) in floats, ${v.floats.most.toPrecision(2)} of a level at most` : '')).join('')
  const taken = r.variants[0].taken?.count ? `  (${names[0]} against the page: ${r.variants[0].taken.count} px, ${r.variants[0].taken.most})` : ''
  console.log(`${`${r.key}/${r.frame}#${r.index}${r.pre ? ' pre' : ''}${r.faced ? '' : ' plain'}`.padEnd(34)}${String(r.px).padStart(8)}  ${cells.join('')}${apart}${bits}${taken}`)
}
if (rounds) console.log(`${'all, by the median'.padEnd(44)}${share.map((s, i) => (i ? `${(median(s) * 100).toFixed(0)}%` : '').padStart(12)).join('')}`)
console.log(names.map((n, i) => (i ? `${n}: ${got.results.reduce((s, r) => s + r.variants[i].apart.count, 0)} px of ${got.results.reduce((s, r) => s + r.px, 0)} apart` : '')).filter(Boolean).join('   '))
