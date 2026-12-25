// The page of this folder, built into one that can be served: many glasses of one kind, with the kit
// taken from any copy of the repo.
//
//   node perf/bench/build.mjs [--kit <copy of the repo>] [--out <folder>]     (this one; .output/bench)
//   node perf/lib/serve.mjs <folder> 5231
//   node perf/kit/many.mjs --url http://127.0.0.1:5231
//
// To hold an old state of the kit against a new one: `git worktree add --detach <folder> <commit>`,
// built with `--kit <folder>` into a folder of its own. Only the kit is the copy's: the page, React,
// UI SDK and Tailwind are this repo's on both sides (the copy needs nothing installed).
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { build } from 'vite'
import { optOf } from '../kit/settings.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const repo = path.join(here, '..', '..')
const opt = optOf(process.argv.slice(2))
const src = path.join(path.resolve(opt('kit', repo)), 'src')
const out = path.resolve(opt('out', path.join(repo, '.output', 'bench')))
if (!existsSync(path.join(src, 'components', 'liquid-glass', 'index.ts'))) throw new Error(`no kit in ${src}`)

await build({
  configFile: false,
  root: here,
  base: './',
  logLevel: 'warn',
  build: { outDir: out, emptyOutDir: true },
  resolve: { alias: { '@': src }, dedupe: ['react', 'react-dom', '@ui-sdk/core', '@ui-sdk/react'] },
  plugins: [
    { name: 'bench:kit', enforce: 'pre', transform: (code, id) => (id === path.join(here, 'main.css') ? code.replace('../../src', src) : null) },
    tailwindcss(),
    react(),
  ],
})
console.log(`the kit of ${path.dirname(src)} is in ${out}`)
