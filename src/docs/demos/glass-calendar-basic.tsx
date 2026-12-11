import { useState } from 'react'

import { GlassCalendar, type GlassCalendarIndicator } from '@/components/liquid-glass/glass-calendar'

/** Words in the page's language (its `lang`), chosen by CSS so the first paint is already right. */
const Say = ({ en, tr }: { en: string; tr: string }) => (
  <>
    <span className="[&:lang(tr)]:hidden">{en}</span>
    <span className="hidden [&:lang(tr)]:inline">{tr}</span>
  </>
)

const INDICATORS: Record<string, GlassCalendarIndicator | readonly GlassCalendarIndicator[]> = {
  '2026-12-07': 'success',
  '2026-12-08': 'success',
  '2026-12-09': ['success', 'info'],
  '2026-12-10': 'success',
  '2026-12-11': 'warning',
  '2026-12-12': 'danger',
  '2026-12-15': 'info',
  '2026-12-18': ['warning', 'success'],
  '2026-12-22': 'success',
  '2026-12-24': ['info', 'warning', 'danger'],
}

function formatIso(iso: string, locale: string) {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(locale, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

// Click the month heading to expand from a 7-day week strip into a full month card.
// Selecting any day glides the liquid droplet horizontally or diagonally across rows.
// Behind the glass, flat-colour DOM blocks give the frosted rim something to bend.
export default function Demo() {
  const [date, setDate] = useState<string | null>('2026-12-10')

  return (
    <div className="relative flex min-h-[26rem] w-full max-w-xl flex-col items-center justify-center gap-4 overflow-hidden rounded-3xl px-4 py-8">
      {/* Flat-colour geometric backdrop for glass refraction (plain DOM, no gradients or SVG) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="relative h-72 w-[26rem]">
          <span className="absolute top-3 left-6 h-24 w-36 rounded-3xl bg-sky-400/75 dark:bg-sky-500/45" />
          <span className="absolute top-12 right-8 h-28 w-28 rounded-full bg-amber-400/75 dark:bg-amber-500/45" />
          <span className="absolute bottom-6 left-14 h-20 w-44 rounded-3xl bg-emerald-400/70 dark:bg-emerald-500/40" />
          <span className="absolute right-12 bottom-4 h-24 w-32 rounded-3xl bg-rose-400/70 dark:bg-rose-500/40" />
        </div>
      </div>

      <GlassCalendar
        value={date}
        onValueChange={(next) => setDate(next)}
        today="2026-12-11"
        indicators={INDICATORS}
      />

      <p aria-live="polite" className="h-5 text-xs font-medium text-neutral-600 tabular-nums dark:text-neutral-300">
        {date ? (
          <Say en={formatIso(date, 'en-US')} tr={formatIso(date, 'tr-TR')} />
        ) : (
          <Say en="Pick a date" tr="Bir tarih seç" />
        )}
      </p>
    </div>
  )
}
