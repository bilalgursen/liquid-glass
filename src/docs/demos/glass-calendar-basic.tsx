import { useState } from 'react'

import { GlassCalendar, type GlassCalendarIndicator } from '@/components/liquid-glass/glass-calendar'

/** Words in the page's language (its `lang`), chosen by CSS so the first paint is already right. */
const Say = ({ en, tr }: { en: string; tr: string }) => (
  <>
    <span className="[&:lang(tr)]:hidden">{en}</span>
    <span className="hidden [&:lang(tr)]:inline">{tr}</span>
  </>
)

const COLS = 15
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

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
// Selecting any day glides the magnifying glass lens horizontally or diagonally across rows.
// Behind the glass, only the Press demo's fine grid on the page's own colour, centred on the card.
export default function Demo() {
  const [date, setDate] = useState<string | null>('2026-12-10')

  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl flex-col items-center justify-center gap-4 overflow-hidden px-0 py-8 sm:px-4">
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(15,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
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
