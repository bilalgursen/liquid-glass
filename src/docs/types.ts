// Shared documentation types, groups, held-back slugs and bilingual helpers.
import type { L } from '../site/i18n.ts'

export type PropRow = { name: string; type: string; default?: string; description: L }

export type Block =
  | { type: 'p'; text: L }
  | { type: 'h'; text: L }
  | { type: 'list'; items: L[] }
  | { type: 'note'; text: L }
  | { type: 'demo'; id: string; title?: L }
  | { type: 'code'; code: string; title?: string }
  | { type: 'install'; item: string }
  | { type: 'props'; rows: PropRow[] }
  /** "Use it for / Not for": what sets this component apart from the others. */
  | { type: 'when'; use: L[]; avoid: L[] }
  /** The components as live cards. */
  | { type: 'index' }
  /** The frameworks the kit is for (`FRAMEWORKS`), each with its mark: here, or coming soon. */
  | { type: 'frameworks' }

/**
 * The frameworks the kit is for: the ones UI SDK has a package for (`@ui-sdk/<id>`). The
 * components are written for the ready ones; the rest are shown as coming soon.
 */
export const FRAMEWORKS: { id: string; name: string; ready: boolean }[] = [
  { id: 'react', name: 'React', ready: true },
  { id: 'vue', name: 'Vue', ready: false },
  { id: 'svelte', name: 'Svelte', ready: false },
  { id: 'solid', name: 'Solid', ready: false },
  { id: 'angular', name: 'Angular', ready: false },
]

export type DocGroup = 'start' | 'components'

export type DocPage = {
  slug: string
  group: DocGroup
  /** What the docs call it. The site is Liquid Glass, so components drop the prefix: "Button". */
  title: L
  /** Components: the export you import (`GlassButton`). Code, llms files and Markdown use it. */
  name?: string
  description: L
  /** Components: the one verb that names what it does (Press, Merge, Travel, Flow, Drag). */
  verb?: L
  /** One line: the single thing this component does that the others don't. */
  signature?: L
  /** Shown first on the page and used as the card preview. */
  hero?: string
  /** Components with a `tempo` prop: the hero preview offers Default / Quick. */
  tempo?: boolean
  blocks: Block[]
}

export const GROUPS: { id: DocGroup; title: L }[] = [
  { id: 'start', title: { en: 'Get started', tr: 'Başlarken' } },
  { id: 'components', title: { en: 'Components', tr: 'Bileşenler' } },
]

/**
 * Components held back from the site for now, by slug. A slug here keeps its page, demos,
 * registry item and release notes in the docs but takes them off the site, the registry,
 * the Markdown and the llms files; the docs menu shows its name with "Soon" beside it.
 * Take the slug out to bring it back (and its rows in README.md and skills/liquid-glass/SKILL.md).
 */
export const HELD = new Set<string>(['carousel'])

export type RegistryItem = {
  name: string
  title: string
  description: string
  /**
   * Entry files (repo paths). The build follows their relative imports and ships the
   * whole closure, each file to the same path under the user's `components/` folder
   * (src/components/liquid-glass/x.tsx → components/liquid-glass/x.tsx).
   */
  entries: string[]
  /** The docs page (slug) the item points to. Defaults to its name. */
  docs?: string
  dependencies?: string[]
  /** Tailwind v4 CSS the CLI merges into the user's stylesheet. */
  css?: Record<string, unknown>
  cssVars?: Record<string, Record<string, string>>
}

export type ChangeKind = 'new' | 'improved' | 'fixed' | 'removed'

export type Change = {
  kind: ChangeKind
  text: L
  /** Docs page slug this change belongs to — surfaces it in that page's "Latest change" line. */
  page?: string
  /** Other component slugs this change also touched — marks them "Updated" in the sidebar without adding a line to their page. */
  also?: string[]
}

export type Release = {
  version: string
  date: string
  title: L
  /** Used in place of `title` when every change about a held-back component is taken out. */
  heldTitle?: L
  changes: Change[]
}

export const CHANGE_KINDS: ChangeKind[] = ['new', 'improved', 'fixed', 'removed']

export const t = (en: string, tr: string): L => ({ en, tr })
export const h = (en: string, tr: string): Block => ({ type: 'h', text: t(en, tr) })
export const liquid = (file: string) => `src/components/liquid-glass/${file}`
