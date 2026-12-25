import { redirect } from '@tanstack/react-router'
import type { ComponentType } from 'react'
import pages from 'virtual:docs/pages'

import type { CardPlayground } from '@/site/card-playground'
import type { Locale } from '@/site/i18n'
import type { Preview } from '@/site/preview'

import type { DocPage, Release as ToldRelease, newsOf } from './content'
import { moduleAt } from './shown'

// What a docs page is made of (its text and news, its demos, the preview around them) is a module of
// its own for each page and language, and so are the changelog's releases, all written by
// scripts/docs-modules.ts: a page loads its own and no other's. It is always here before the page is
// drawn: a route's loader waits for it, and for the page that came with the HTML the router does
// (router.tsx).

/** A live demo and its exact source; the tiles of the docs index show no code. */
export type Demo = { Component: ComponentType; source?: string }
/** The texts are in the page's own language only (a heading has its English one too, for its address). `source`: the file its Source link opens. */
export type Parts = { page: DocPage & { source: string }; news: ReturnType<typeof newsOf>; demos: Record<string, Demo>; Preview?: typeof Preview; CardPlayground?: typeof CardPlayground }
export type Release = ToldRelease & { minor: string }

const here = new Map<string, object>()
const fetchParts = async (name: string) => {
  const parts = await pages[name]?.()
  if (parts) here.set(name, parts)
}

export const partsOf = (slug: string, locale: Locale) => here.get(`${slug}.${locale}`) as Parts | undefined
export const releasesIn = (locale: Locale) => (here.get(`changelog.${locale}`) as { RELEASES: Release[] }).RELEASES

/** For a route's loader: a page by its slug, or the changelog. A file that does not come (the site was published anew under this open tab) opens the page afresh. */
export const loadParts = (slug: string, locale: Locale, href: string) =>
  fetchParts(`${slug}.${locale}`).catch((e) => {
    throw typeof window === 'undefined' ? e : redirect({ href, reloadDocument: true })
  })

/** For the page the HTML came with, before React takes it over. If a file does not come, it stays as it is. */
export const loadOpenPage = () => {
  const name = moduleAt(location.pathname)
  return name ? fetchParts(name).catch(() => new Promise<void>(() => {})) : undefined
}
