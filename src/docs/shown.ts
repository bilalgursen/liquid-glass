import type { Block } from './content'

// What of content.ts a page shows. The site reads it, and so does scripts/docs-modules.ts, which
// gives each page a module with just the demos it shows.

// ── Examples: held back ──

/**
 * The Examples sections are held back for now: the site leaves them out, heading and
 * all, and promises nothing in their place. The blocks stay in content.ts (and in the
 * Markdown and llms files); set this to false to bring them back. Pages listed in
 * EXAMPLES_SHOWN (by slug) show theirs already: all of them, or only the demos named
 * (each with the text that follows it, up to the next demo).
 */
const EXAMPLES_HIDDEN = true
const EXAMPLES_SHOWN: Record<string, 'all' | string[]> = {
  'slide-to-confirm': 'all',
  tabs: ['glass-tabs-vertical'],
  button: ['glass-button-props'],
  carousel: ['glass-carousel-basic'],
}

/** Drops each Examples section (or all of it but the demos its page shows): its heading and everything up to the next one. */
export function withoutExamples(blocks: Block[], slug: string): Block[] {
  const shown = EXAMPLES_SHOWN[slug]
  if (!EXAMPLES_HIDDEN || shown === 'all') return blocks
  const out: Block[] = []
  let inExamples = false
  let keep = true
  for (const b of blocks) {
    if (b.type === 'h' || b.type === 'install') {
      inExamples = b.type === 'h' && b.text.en === 'Examples'
      keep = !inExamples || !!shown
    } else if (inExamples && b.type === 'demo') keep = !!shown && shown.includes(b.id)
    if (keep) out.push(b)
  }
  return out
}

/** The module (scripts/docs-modules.ts) the page at an address is made of: a docs page, whose index is the introduction, or the changelog. */
export function moduleAt(path: string) {
  const at = path.split('/').filter(Boolean)
  const locale = at[0] === 'tr' ? at.shift() : 'en'
  const [section, slug = 'introduction'] = at
  return section === 'docs' ? `${slug}.${locale}` : section === 'changelog' ? `changelog.${locale}` : null
}
