import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin } from 'vite'

import { moduleAt } from '../src/docs/shown'

// Each page's HTML names every script file the page needs, so that the browser asks for all of them
// at once. The router names only the first ones: the browser found what those import when they had
// come, then what those import in turn, and React waited for the last of them, a trip to the server
// per step.

/** The browser's build: what each file imports, and which file a module of a docs page is. */
const imports = new Map<string, string[]>()
const files = new Map<string, string>()

/** Notes them as they are built. */
export const scriptFiles = (): Plugin => ({
  name: 'liquid-glass-script-files',
  generateBundle(_, bundle) {
    if (this.environment.name !== 'client') return
    for (const chunk of Object.values(bundle)) {
      if (chunk.type !== 'chunk') continue
      imports.set(chunk.fileName, chunk.imports)
      if (chunk.facadeModuleId) files.set(chunk.facadeModuleId, chunk.fileName)
    }
  },
})

/** Adds the missing ones to a page that was just written (`prerender.onSuccess`). */
export function preloadAll({ page, html }: { page: { path: string }; html: string }) {
  const link = (file: string) => `<link rel="modulepreload" href="/${file}"/>`
  const named = [...html.matchAll(/<link rel="modulepreload" href="\/([^"]+)"\/>/g)].map((m) => m[1])
  const last = named.at(-1)
  if (!last) throw new Error(`[preloads] ${page.path} names no script`)
  const own = files.get(`\0virtual:docs/${moduleAt(page.path)}`)
  const all = new Set(own ? [...named, own] : named)
  // (What is added to a set while it is walked is walked too.)
  for (const file of all) for (const i of imports.get(file) ?? []) all.add(i)
  const missing = [...all].filter((file) => !named.includes(file)).map(link).join('')
  writeFileSync(join(import.meta.dirname, '..', '.output', 'public', `${page.path === '/' ? 'index' : page.path}.html`), html.replace(link(last), (found) => found + missing))
}
