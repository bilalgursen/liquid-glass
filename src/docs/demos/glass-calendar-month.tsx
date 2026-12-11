import { useState } from 'react'

import { GlassCalendar, type GlassCalendarView } from '@/components/liquid-glass/glass-calendar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const COLS = 15
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const Say = ({ en, tr }: { en: string; tr: string }) => (
  <>
    <span className="[&:lang(tr)]:hidden">{en}</span>
    <span className="hidden [&:lang(tr)]:inline">{tr}</span>
  </>
)

// Controlled week/month view paired with GlassTabs, plus weekend dates marked unavailable.
export default function Demo() {
  const [view, setView] = useState<GlassCalendarView>('month')
  const [date, setDate] = useState<string | null>('2026-12-16')

  return (
    <div className="relative isolate flex min-h-[29rem] w-full max-w-xl flex-col items-center justify-center gap-4 overflow-hidden px-0 py-8 sm:px-4">
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(15,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>

      <GlassTabs
        aria-label="Calendar view"
        size="sm"
        value={view}
        onValueChange={setView}
        options={[
          { value: 'week', label: <Say en="Week" tr="Hafta" /> },
          { value: 'month', label: <Say en="Month" tr="Ay" /> },
        ]}
      />

      <GlassCalendar
        view={view}
        onViewChange={setView}
        value={date}
        onValueChange={(next) => setDate(next)}
        today="2026-12-11"
        min="2026-12-01"
        max="2027-01-31"
        unavailable={{ weekday: [0, 6] }}
        indicators={{
          '2026-12-10': 'success',
          '2026-12-16': 'info',
          '2026-12-18': 'warning',
          '2026-12-23': 'danger',
        }}
      />
    </div>
  )
}
