import { CATALOG } from '../pages/index.ts'
import { HELD, type Change, type Release } from '../types.ts'
import { RELEASES_V3 } from './v3.ts'
import { RELEASES_V2 } from './v2.ts'
import { RELEASES_V1 } from './v1.ts'
import { RELEASES_V0 } from './v0.ts'

const EVERY_RELEASE: Release[] = [
  ...RELEASES_V3,
  ...RELEASES_V2,
  ...RELEASES_V1,
  ...RELEASES_V0,
]

const held = (c: Change) => HELD.has(c.page ?? '')

/** The releases the site tells: without what they say about a component held back. */
export const RELEASES: Release[] = EVERY_RELEASE.flatMap((r) => {
  if (!r.changes.some(held)) return [r]
  const changes = r.changes.filter((c) => !held(c))
  return changes.length ? [{ ...r, title: r.heldTitle ?? r.title, changes }] : []
})

export const LATEST = RELEASES[0]

/** "1.3.2" → "1.3": the version people see. The third number is a patch release of it. */
export const minorOf = (version: string) => version.split('.').slice(0, 2).join('.')

/** The version the site shows (header, footer): the current line, without the patch. */
export const VERSION = minorOf(LATEST.version)

const isComponent = (slug?: string) => CATALOG.some((p) => p.slug === slug)

/**
 * The news. Only a release that adds a component, or one that opens a new major version
 * (2.0.0), is announced to visitors ("What's new", the New pills); everything shipped after
 * it is a patch release and lives in the changelog.
 */
const isAnnounced = (r: Release) => /^\d+\.0\.0$/.test(r.version) || r.changes.some((c) => c.kind === 'new' && isComponent(c.page))
export const FEATURED = RELEASES.find(isAnnounced) ?? LATEST

/** Changes about one docs page, newest first, each with its release. */
export const newsOf = (slug: string) =>
  RELEASES.flatMap((r) => r.changes.filter((c) => c.page === slug).map((c) => ({ ...c, version: r.version, date: r.date })))

/** The releases of the current line: the announced one and the patches shipped after it. */
const CURRENT = RELEASES.slice(0, RELEASES.indexOf(FEATURED) + 1)

/**
 * The sidebar pill: "new" on the components the announced release added, until the next one;
 * "updated" on the other components a release of the current line changed.
 */
export const badgeOf = (slug: string): 'new' | 'updated' | null =>
  FEATURED.changes.some((c) => c.kind === 'new' && c.page === slug)
    ? 'new'
    : isComponent(slug) && CURRENT.some((r) => r.changes.some((c) => c.page === slug || c.also?.includes(slug)))
      ? 'updated'
      : null
