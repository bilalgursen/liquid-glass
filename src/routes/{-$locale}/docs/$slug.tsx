import { createFileRoute, notFound } from '@tanstack/react-router'

import { pageBySlug } from '#/docs/catalog'
import { loadParts, partsOf } from '#/docs/parts'
import { docHead } from '#/site/doc-head'
import { DocArticle } from '#/site/doc-page'
import { localeFromParam } from '#/site/i18n'

export const Route = createFileRoute('/{-$locale}/docs/$slug')({
  loader: async ({ params, context, location }) => {
    const page = pageBySlug(params.slug)
    if (!page || page.slug === 'introduction') throw notFound()
    await loadParts(page.slug, context.locale, location.href)
    return { slug: page.slug }
  },
  head: ({ params }) => {
    const page = partsOf(params.slug, localeFromParam(params.locale) ?? 'en')?.page
    return page ? docHead(page, params.locale, `/docs/${page.slug}`) : {}
  },
  component: DocRoute,
})

function DocRoute() {
  const { slug } = Route.useLoaderData()
  const { locale } = Route.useRouteContext()
  return <DocArticle parts={partsOf(slug, locale)!} locale={locale} />
}
