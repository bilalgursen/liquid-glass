// Written from content.ts by scripts/docs-modules.ts.

declare module 'virtual:docs/catalog' {
  type Content = typeof import('./content')
  type DocPage = import('./content').DocPage
  /** A page as the others name it. Its description is here only where a menu shows it (the Get started pages). */
  export type DocEntry = Pick<DocPage, 'slug' | 'group' | 'title' | 'signature' | 'hero'> & { description?: DocPage['description']; badge: ReturnType<Content['badgeOf']> }
  export const PAGES: DocEntry[]
  export const SOON: Pick<DocPage, 'slug' | 'title'>[]
  export const FEATURED: Pick<Content['FEATURED'], 'title'>
  export const CHANGE_KINDS: Content['CHANGE_KINDS']
  export const FRAMEWORKS: Content['FRAMEWORKS']
  export const GROUPS: Content['GROUPS']
  export const VERSION: string
}

/** How to fetch a docs page or the changelog, by its name (`moduleAt` of shown.ts). */
declare module 'virtual:docs/pages' {
  const pages: Record<string, (() => Promise<object>) | undefined>
  export default pages
}
