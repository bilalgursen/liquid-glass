import type { DocPage } from '@/docs/content'

import { SITE_ORIGIN, alternateLinks, localeFromParam, localizedPath, shareMeta, type Locale } from './i18n'

// The <head> of a docs page. A file of its own: the routes are part of every page's first script,
// and importing this from doc-page.tsx would bring every demo and the whole kit into it.

export function docHead(page: DocPage, param: string | undefined, path: string) {
  const locale = localeFromParam(param) ?? 'en'
  const title = `${page.title[locale]} — Liquid Glass UI`
  return {
    meta: [
      { title },
      { name: 'description', content: page.description[locale] },
      { property: 'og:title', content: title },
      { property: 'og:description', content: page.description[locale] },
      ...shareMeta(path, locale),
    ],
    links: [...alternateLinks(path, locale), { rel: 'alternate', type: 'text/markdown', href: `${SITE_ORIGIN}${markdownPath(page, locale)}` }],
  }
}

export const markdownPath = (page: DocPage, locale: Locale) => `${localizedPath(`/docs/${page.slug}`, locale)}.md`
