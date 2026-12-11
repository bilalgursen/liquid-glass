import { useState } from 'react'

import { GlassCalendar, type GlassCalendarView } from '@/components/liquid-glass/glass-calendar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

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
    <div className="relative flex min-h-[29rem] w-full max-w-xl flex-col items-center justify-center gap-4 overflow-hidden rounded-3xl px-4 py-8">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="relative h-80 w-[26rem]">
          <span className="absolute top-6 left-8 h-28 w-28 rounded-full bg-indigo-400/70 dark:bg-indigo-500/45" />
          <span className="absolute top-16 right-6 h-24 w-36 rounded-3xl bg-teal-400/70 dark:bg-teal-500/40" />
          <span className="absolute bottom-8 left-20 h-24 w-48 rounded-3xl bg-orange-400/65 dark:bg-orange-500/40" />
        </div>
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
