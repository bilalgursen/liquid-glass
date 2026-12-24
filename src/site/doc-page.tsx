import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft02Icon, ArrowRight02Icon, ArrowUpRight01Icon, CheckIcon, CopyIcon, FileTextIcon, MinusIcon } from '@hugeicons/core-free-icons'
import { useMemo, useState } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { GROUPS, PAGES, pageBySlug } from '@/docs/catalog'
import type { Block, DocPage, PropRow } from '@/docs/content'
import type { Parts } from '@/docs/parts'

import { GitHubMark, Inline } from './chrome'
import { CodeBlock, InstallCommand } from './code'
import { ComponentGrid } from './component-grid'
import { markdownPath } from './doc-head'
import { Toc } from './docs-shell'
import { Frameworks } from './frameworks'
import { REPO_URL, type L, type Locale } from './i18n'
import { DocLink } from './links'
import { BadgePill, ComponentNews } from './release'
import { DocSponsors, SponsorRail } from './sponsors'
import { UI } from './ui'

/** Heading ids come from the English text so both languages share anchors. */
const anchor = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

// ── Blocks ──

function Install({ item, locale }: { item: string; locale: Locale }) {
  const t = UI[locale].docs
  const manual = pageBySlug('installation')!
  return (
    <div className="flex flex-col gap-3">
      <InstallCommand item={item} locale={locale} />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-ui text-muted-foreground">
        <Badge size="lg" className="font-mono">
          {t.noDeps}
        </Badge>
        {item !== 'liquid-glass' && (
          <DocLink page={manual} locale={locale} className="underline-offset-4 hover:text-foreground hover:underline">
            {t.manualLink} →
          </DocLink>
        )}
      </div>
    </div>
  )
}

function When({ use, avoid, locale }: { use: L[]; avoid: L[]; locale: Locale }) {
  const t = UI[locale].docs
  const column = (title: string, items: L[], good: boolean) => (
    <div className="flex flex-col gap-3 bg-background p-5">
      <p className="text-ui font-medium text-foreground">{title}</p>
      <ul className="flex flex-col gap-2.5">
        {items.map((i, n) => (
          <li key={n} className="flex gap-2.5 text-body-sm leading-relaxed text-muted-foreground">
            {good ? <HugeiconsIcon icon={CheckIcon} aria-hidden className="mt-1 size-3.5 shrink-0 text-kind-new" /> : <HugeiconsIcon icon={MinusIcon} aria-hidden className="mt-1 size-3.5 shrink-0 text-faint" />}
            <span>
              <Inline text={i[locale]} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
      {column(t.use, use, true)}
      {column(t.avoid, avoid, false)}
    </div>
  )
}

export function PropsTable({ rows, locale }: { rows: PropRow[]; locale: Locale }) {
  const t = UI[locale].docs
  return (
    <Table className="min-w-[560px]">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[38%]">{t.prop}</TableHead>
          <TableHead className="w-[32%]">{t.type}</TableHead>
          <TableHead>{t.default}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.name}>
            <TableCell>
              <code className="font-mono text-ui font-medium text-foreground">{r.name}</code>
              <p className="mt-1 leading-relaxed text-muted-foreground">
                <Inline text={r.description[locale]} />
              </p>
            </TableCell>
            <TableCell className="font-mono text-caption text-(--tok-tag)">{r.type}</TableCell>
            {/* A long default (a class list) wraps instead of squeezing the type column. */}
            <TableCell className="font-mono text-caption text-muted-foreground [overflow-wrap:anywhere]">{r.default ?? '—'}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

const h2 = 'scroll-mt-24 pt-10 text-title font-semibold tracking-[-0.02em] text-foreground'

function BlockView({ block, parts: { demos, Preview, CardPlayground }, locale }: { block: Block; parts: Parts; locale: Locale }) {
  switch (block.type) {
    case 'p':
      return (
        <p className="text-body text-muted-foreground">
          <Inline text={block.text[locale]} />
        </p>
      )
    case 'h':
      return (
        <h2 id={anchor(block.text.en)} className={h2}>
          {block.text[locale]}
        </h2>
      )
    case 'list':
      return (
        <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-muted-foreground marker:text-border-strong">
          {block.items.map((i, n) => (
            <li key={n}>
              <Inline text={i[locale]} />
            </li>
          ))}
        </ul>
      )
    case 'note':
      return (
        <p className="mt-4 border-l-2 border-border-strong pl-4 text-ui leading-relaxed text-muted-foreground">
          <Inline text={block.text[locale]} />
        </p>
      )
    case 'demo':
      return (
        <figure className="flex flex-col gap-3">
          {block.title && <figcaption className="text-body-sm font-medium text-foreground">{block.title[locale]}</figcaption>}
          {Preview && <Preview id={block.id} demo={demos[block.id]} locale={locale} title={block.title?.[locale]} />}
        </figure>
      )
    case 'code':
      return <CodeBlock code={block.code} title={block.title} locale={locale} />
    case 'install':
      return (
        <>
          <h2 id="installation" className={h2}>
            {UI[locale].docs.install}
          </h2>
          <Install item={block.item} locale={locale} />
        </>
      )
    case 'when':
      return <When use={block.use} avoid={block.avoid} locale={locale} />
    case 'props':
      return <PropsTable rows={block.rows} locale={locale} />
    case 'index':
      return <ComponentGrid locale={locale} demos={demos} />
    case 'frameworks':
      return <Frameworks locale={locale} />
    case 'playground':
      return CardPlayground && <CardPlayground locale={locale} />
  }
}

// ── Table of contents ──

function tocOf(page: DocPage, locale: Locale) {
  return page.blocks.flatMap((b) =>
    b.type === 'h' ? [{ id: anchor(b.text.en), label: b.text[locale] }] : b.type === 'install' ? [{ id: 'installation', label: UI[locale].docs.install }] : [],
  )
}

// ── Article ──

const meta = 'text-muted-foreground hover:text-foreground'

/** Copies the page's Markdown (the same file agents read) to the clipboard. */
function CopyPage({ page, locale }: { page: DocPage; locale: Locale }) {
  const t = UI[locale].docs
  const [done, setDone] = useState(false)
  const copy = async () => {
    const text = fetch(markdownPath(page, locale)).then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
    try {
      // A ClipboardItem with a pending blob keeps the click's permission across the fetch (Safari).
      await navigator.clipboard.write([new ClipboardItem({ 'text/plain': text.then((s) => new Blob([s], { type: 'text/plain' })) })])
    } catch {
      try {
        await navigator.clipboard.writeText(await text)
      } catch {
        return
      }
    }
    setDone(true)
    setTimeout(() => setDone(false), 1400)
  }
  return (
    <>
      <Button variant="outline" size="xs" onClick={copy} className={meta}>
        <span aria-hidden className="icon-swap">
          <HugeiconsIcon icon={CopyIcon} data-shown={!done} />
          <HugeiconsIcon icon={CheckIcon} data-shown={done} />
        </span>
        {t.copyPage}
      </Button>
      <span role="status" className="sr-only">
        {done ? t.copied : ''}
      </span>
    </>
  )
}

export function DocArticle({ parts, locale }: { parts: Parts; locale: Locale }) {
  const { page, news, demos, Preview } = parts
  const t = UI[locale].docs
  const i = PAGES.findIndex((p) => p.slug === page.slug)
  const prev = PAGES[i - 1]
  const next = PAGES[i + 1]
  const group = GROUPS.find((g) => g.id === page.group)!
  const toc = useMemo(() => tocOf(page, locale), [page, locale])
  const badge = page.group === 'components' ? PAGES[i].badge : null
  return (
    <div className="flex min-w-0 flex-1 gap-12">
      <article className="mx-auto flex w-full max-w-[760px] min-w-0 flex-col gap-5 py-10 md:py-14">
        <header className="flex flex-col gap-3 pb-3">
          <div className="flex items-center justify-between gap-4">
            <p className="flex items-center gap-2 font-mono text-caption text-faint">
              {group.title[locale]}
            </p>
            <div className="flex items-center gap-1.5">
              {prev && (
                <Button asChild variant="outline" size="icon-sm" className={meta}>
                  <DocLink page={prev} locale={locale} aria-label={`${t.prev}: ${prev.title[locale]}`}>
                    <HugeiconsIcon icon={ArrowLeft02Icon} aria-hidden />
                  </DocLink>
                </Button>
              )}
              {next && (
                <Button asChild variant="outline" size="icon-sm" className={meta}>
                  <DocLink page={next} locale={locale} aria-label={`${t.next}: ${next.title[locale]}`}>
                    <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden />
                  </DocLink>
                </Button>
              )}
            </div>
          </div>
          <h1 className="flex flex-wrap items-center gap-3 font-display text-[40px] leading-[1.05] tracking-[-0.01em] text-foreground">
            {page.title[locale]}
            {badge && <BadgePill locale={locale} kind={badge} />}
          </h1>
          <p className="max-w-[60ch] text-lead text-muted-foreground">{page.description[locale]}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <CopyPage page={page} locale={locale} />
            <Button asChild variant="outline" size="xs" className={meta}>
              <a href={markdownPath(page, locale)}>
                <HugeiconsIcon icon={FileTextIcon} aria-hidden />
                {t.markdown}
              </a>
            </Button>
            {page.group === 'components' && (
              <Button asChild variant="outline" size="xs" className={meta}>
                <a href={`${REPO_URL}/blob/main/${page.source}`} target="_blank" rel="noreferrer">
                  <GitHubMark className="size-3.5" />
                  {t.source}
                  <HugeiconsIcon icon={ArrowUpRight01Icon} aria-hidden className="size-3" />
                </a>
              </Button>
            )}
          </div>
        </header>
        {page.group === 'components' && <ComponentNews slug={page.slug} news={news} locale={locale} />}
        {page.hero && Preview && <Preview id={page.hero} demo={demos[page.hero]} locale={locale} tempo={page.tempo} />}
        {page.blocks.map((b, k) => <BlockView key={k} block={b} parts={parts} locale={locale} />)}
        <DocSponsors locale={locale} />
        <nav aria-label={t.pagination} className="mt-7 grid grid-cols-2 gap-3 text-ui">
          {prev ? (
            <DocLink page={prev} locale={locale} className="flex flex-col gap-1 rounded-xl border border-border p-4 transition-colors hover:bg-muted">
              <span className="flex items-center gap-1 text-muted-foreground">
                <HugeiconsIcon icon={ArrowLeft02Icon} aria-hidden className="size-3.5" />
                {t.prev}
              </span>
              <span className="font-medium text-foreground">{prev.title[locale]}</span>
            </DocLink>
          ) : (
            <span />
          )}
          {next && (
            <DocLink page={next} locale={locale} className="flex flex-col items-end gap-1 rounded-xl border border-border p-4 text-right transition-colors hover:bg-muted">
              <span className="flex items-center gap-1 text-muted-foreground">
                {t.next}
                <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="size-3.5" />
              </span>
              <span className="font-medium text-foreground">{next.title[locale]}</span>
            </DocLink>
          )}
        </nav>
      </article>
      <Toc items={toc} locale={locale} after={<SponsorRail locale={locale} />} />
    </div>
  )
}
