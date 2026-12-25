import { createFileRoute } from '@tanstack/react-router'

import { loadParts, partsOf } from '#/docs/parts'
import { docHead } from '#/site/doc-head'
import { DocArticle } from '#/site/doc-page'
import { localeFromParam } from '#/site/i18n'

export const Route = createFileRoute('/{-$locale}/docs/')({
  loader: ({ context, location }) => loadParts('introduction', context.locale, location.href),
  head: ({ params }) => docHead(partsOf('introduction', localeFromParam(params.locale) ?? 'en')!.page, params.locale, '/docs'),
  component: DocsIndex,
})

function DocsIndex() {
  const { locale } = Route.useRouteContext()
  return <DocArticle parts={partsOf('introduction', locale)!} locale={locale} />
}
