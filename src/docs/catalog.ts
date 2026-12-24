import { PAGES } from 'virtual:docs/catalog'

// What every page of the site says of the others, in its menus, links and tiles: their names, and
// none of their text, which comes with each page (parts.ts). content.ts itself never goes to the
// browser: the site imports only its types.

export * from 'virtual:docs/catalog'

/** The components, in reading order. */
export const CATALOG = PAGES.filter((p) => p.group === 'components')

export const pageBySlug = (slug: string) => PAGES.find((p) => p.slug === slug)
