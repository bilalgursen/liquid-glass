import type { Plugin } from 'vite'

import { CATALOG, CHANGE_KINDS, FEATURED, FRAMEWORKS, GROUPS, PAGES, REGISTRY, RELEASES, SOON, VERSION, badgeOf, minorOf, newsOf, pageBySlug, type DocPage } from '../src/docs/content'
import { withoutExamples } from '../src/docs/shown'
import { LOCALES } from '../src/site/i18n'

// What the site reads of content.ts, as modules, so that a page loads its own demos and its own text, in one language, and no other's:
//   virtual:docs/catalog              what every page says of the others: their names, not their text (src/docs/catalog.ts)
//   virtual:docs/<slug>.<locale>      a page: its text and its news in one language, and
//   virtual:docs/<slug>               the demos it shows, with their code, and the parts of the site only some pages have
//   virtual:docs/changelog.<locale>   the releases
//   virtual:docs/pages                how to fetch a page or the changelog, by name (src/docs/parts.ts)

const NAME = 'virtual:docs/'

/** As code, with the texts in one language. A heading keeps its English one too, which its address is made of. */
const inOne = (value: unknown, locale: string) =>
  JSON.stringify(value, function (this: { type?: string }, _, v) {
    return v?.tr === undefined ? v : this.type === 'h' ? { en: v.en, [locale]: v[locale] } : { [locale]: v[locale] }
  })

const catalog = () =>
  Object.entries({
    PAGES: PAGES.map(({ slug, group, title, description, signature, hero }) => ({ slug, group, title, signature, hero, badge: badgeOf(slug), description: group === 'start' ? description : undefined })),
    SOON: SOON.map(({ slug, title }) => ({ slug, title })),
    FEATURED: { title: FEATURED.title },
    CHANGE_KINDS,
    FRAMEWORKS,
    GROUPS,
    VERSION,
  })
    .map(([name, value]) => `export const ${name} = ${JSON.stringify(value)}`)
    .join('\n')

function text({ slug, group, title, description, hero, tempo, blocks }: DocPage, locale: string) {
  const source = REGISTRY.find((r) => r.name === slug)?.entries[0] ?? `src/components/liquid-glass/${slug}.tsx`
  return [
    `export * from '${NAME}${slug}'`,
    `export const page = ${inOne({ slug, group, title, description, hero, tempo, blocks: withoutExamples(blocks, slug), source }, locale)}`,
    // (As many as ComponentNews shows.)
    `export const news = ${inOne(newsOf(slug).slice(0, 6), locale)}`,
  ].join('\n')
}

function live(page: DocPage) {
  const blocks = withoutExamples(page.blocks, page.slug)
  const has = (type: string) => blocks.some((b) => b.type === type)
  const code: string[] = []
  const demos = new Map<string, string>()
  const demo = (id: string, source: boolean) => {
    if (demos.has(id)) return
    const n = demos.size
    code.push(`import Demo${n} from '/src/docs/demos/${id}.tsx'`)
    // The code shown under a preview IS the demo file.
    if (source) code.push(`import source${n} from '/src/docs/demos/${id}.tsx?raw'`)
    demos.set(id, `'${id}': { Component: Demo${n}${source ? `, source: source${n}.trimEnd()` : ''} }`)
  }
  if (page.hero) demo(page.hero, true)
  for (const b of blocks) if (b.type === 'demo') demo(b.id, true)
  // (Both bring the kit, which a page without a demo has no use for.)
  if (demos.size) code.push(`export { Preview } from '/src/site/preview.tsx'`)
  if (has('playground')) code.push(`export { CardPlayground } from '/src/site/card-playground.tsx'`)
  // The docs index is every component's first demo, without its code.
  if (has('index')) for (const p of CATALOG) demo(p.hero!, false)
  return [...code, `export const demos = { ${[...demos.values()].join(', ')} }`].join('\n')
}

export const docsModules = (): Plugin => ({
  name: 'liquid-glass-docs-modules',
  resolveId: (id) => (id.startsWith(NAME) ? `\0${id}` : undefined),
  load(id) {
    if (!id.startsWith(`\0${NAME}`)) return
    const [name, locale] = id.slice(NAME.length + 1).split('.')
    if (name === 'catalog') return catalog()
    if (name === 'pages') {
      const names = ['changelog', ...PAGES.map((p) => p.slug)].flatMap((n) => LOCALES.map((l) => `${n}.${l}`))
      return `export default { ${names.map((n) => `'${n}': () => import('${NAME}${n}')`).join(', ')} }`
    }
    if (name === 'changelog') return `export const RELEASES = ${inOne(RELEASES.map((r) => ({ ...r, minor: minorOf(r.version) })), locale)}`
    const page = pageBySlug(name)!
    return locale ? text(page, locale) : live(page)
  },
})
