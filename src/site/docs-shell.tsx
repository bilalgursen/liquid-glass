import { Link, useLocation } from '@tanstack/react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUp02Icon } from '@hugeicons/core-free-icons'
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

import { GROUPS, PAGES, SOON } from '@/docs/catalog'

import { column } from './chrome'
import { FrameworkRows } from './frameworks'
import { SITE_ORIGIN, localeParam, type Locale } from './i18n'
import { DocLink, exactActive } from './links'
import { BadgePill, WhatsNewCard } from './release'
import { UI } from './ui'

// The frame around a docs page, the changelog and the sponsors: the sidebar and "On this page".
// Apart from doc-page.tsx, which is a page itself with its live demos.

const isCurrent = (pathname: string, slug: string) => {
  const last = pathname.replace(/\/$/, '').split('/').pop()
  return slug === 'introduction' ? last === 'docs' : last === slug
}

// ── Sidebar ──

// The focus ring sits inside the row: the scrolling list would clip one drawn outside it.
const row = (active: boolean) =>
  `relative flex h-8 items-center gap-2 rounded-lg pr-2 pl-3 transition-colors duration-150 focus-visible:outline-offset-[-2px] ${
    active ? 'bg-muted font-medium text-foreground' : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
  }`

export function DocsSidebar({ locale }: { locale: Locale }) {
  const pathname = useLocation({ select: (l) => l.pathname })
  const onChangelog = /\/changelog\/?$/.test(pathname)
  const onSponsors = /\/sponsors\/?$/.test(pathname)
  return (
    <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-[248px] shrink-0 flex-col py-8 pr-4 pl-4 lg:flex">
      <nav aria-label={UI[locale].nav.docs} className="flex min-h-0 flex-1 flex-col gap-7 overflow-y-auto overscroll-contain text-ui [scrollbar-width:thin]">
        <FrameworkRows locale={locale} />
        {GROUPS.map((g) => (
          <div key={g.id} className="flex flex-col gap-0.5">
            <p className="pb-2 pl-3 text-caption font-medium text-muted-foreground">{g.title[locale]}</p>
            {PAGES.filter((p) => p.group === g.id).map((p) => {
              const active = !onChangelog && !onSponsors && isCurrent(pathname, p.slug)
              return (
                <DocLink key={p.slug} page={p} locale={locale} className={row(active)}>
                  <span className="truncate">{p.title[locale]}</span>
                  {p.badge && p.group === 'components' && (
                    <span className="ml-auto">
                      <BadgePill locale={locale} kind={p.badge} />
                    </span>
                  )}
                </DocLink>
              )
            })}
            {/* Held back: a name and "Soon", faint, and nothing to press. */}
            {g.id === 'components' &&
              SOON.map((p) => (
                <p key={p.slug} className="flex h-8 items-center gap-2 pr-2 pl-3 text-faint">
                  <span className="truncate">{p.title[locale]}</span>
                  <span className="ml-auto text-micro">{UI[locale].docs.soon}</span>
                </p>
              ))}
          </div>
        ))}
        <div className="flex flex-col gap-0.5">
          <p className="pb-2 pl-3 text-caption font-medium text-muted-foreground">{UI[locale].docs.resources}</p>
          <Link to="/{-$locale}/changelog" params={{ locale: localeParam(locale) }} activeOptions={exactActive} className={row(onChangelog)}>
            {UI[locale].changelog.title}
          </Link>
          <Link to="/{-$locale}/sponsors" params={{ locale: localeParam(locale) }} activeOptions={exactActive} className={row(onSponsors)}>
            {UI[locale].sponsors.title}
          </Link>
          <a href={`${SITE_ORIGIN}/llms.txt`} className={row(false)}>
            <span className="font-mono text-caption">llms.txt</span>
          </a>
        </div>
      </nav>
      <div className="pt-4">
        <WhatsNewCard locale={locale} />
      </div>
    </aside>
  )
}

/** Sidebar + page, the frame every docs page and the changelog share. */
export function DocsShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <div className={`${column} flex min-h-[calc(100dvh-4rem)] gap-10 px-4 sm:px-6 lg:pl-0 xl:gap-14`}>
      <DocsSidebar locale={locale} />
      <main className="flex min-w-0 flex-1">{children}</main>
    </div>
  )
}

// ── Table of contents ──

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** "On this page": one marker slides along the rail to the section in view. `after` stays
 * under it as the page scrolls (the sponsor panel of a docs page). */
export function Toc({ items, locale, after }: { items: { id: string; label: string }[]; locale: Locale; after?: ReactNode }) {
  const [active, setActive] = useState<string | null>(null)
  const [mark, setMark] = useState<{ y: number; h: number } | null>(null)
  const list = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e)
    if (!els.length) return
    setActive((a) => a ?? els[0].id)
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: '-88px 0px -60% 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [items])
  useIsoLayoutEffect(() => {
    const a = list.current?.querySelector<HTMLElement>(`[data-toc="${active}"]`)
    setMark(a ? { y: a.offsetTop, h: a.offsetHeight } : null)
  }, [active, items])
  if (items.length < 2) return null
  const t = UI[locale].docs
  return (
    // No taller than the screen under the header: a long list (the changelog's releases) scrolls inside it. The 4px at each side keep the focus ring clear of that clip.
    <aside className="sticky top-16 -mx-1 hidden h-fit max-h-[calc(100dvh-4rem)] w-[208px] shrink-0 overflow-y-auto overscroll-contain px-1 py-10 md:py-14 xl:block">
      <p className="pb-3 text-caption font-medium text-faint">{t.onThisPage}</p>
      <ul ref={list} className="relative flex flex-col border-l border-border text-ui">
        {mark && (
          <span
            aria-hidden
            className="absolute -left-px w-px bg-foreground transition-[translate,height] duration-200 ease-(--ease-out) motion-reduce:transition-none"
            style={{ translate: `0 ${mark.y}px`, height: mark.h, top: 0 }}
          />
        )}
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              data-toc={i.id}
              aria-current={active === i.id ? 'location' : undefined}
              className={`block py-1 pl-3 transition-colors duration-150 ${active === i.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
      <a href="#content" className="mt-5 inline-flex items-center gap-1.5 text-caption text-faint transition-colors hover:text-foreground">
        <HugeiconsIcon icon={ArrowUp02Icon} aria-hidden className="size-3" />
        {t.backToTop}
      </a>
      {after}
    </aside>
  )
}
