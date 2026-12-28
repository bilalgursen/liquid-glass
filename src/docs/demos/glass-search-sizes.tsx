import { useState } from 'react'

import { GlassSearch, type GlassSearchLayer } from '@/components/liquid-glass/glass-search'

const layers: GlassSearchLayer[] = [
  {
    value: 'apps',
    label: 'Apps',
    items: [
      { value: 'calendar', label: 'Calendar' },
      { value: 'maps', label: 'Maps' },
      { value: 'notes', label: 'Notes' },
    ],
  },
  {
    value: 'people',
    label: 'People',
    items: [
      { value: 'bilal', label: 'Bilal ibn Rabah', description: 'The first muezzin' },
      { value: 'muadh', label: 'Muadh ibn Jabal', description: 'Teacher of Yemen' },
    ],
  },
]

const sizes = ['sm', 'md', 'lg'] as const

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// The three sizes one under another: the field, its droplets, chips and result rows scale together.
export default function Demo() {
  const [picked, setPicked] = useState<string | null>(null)
  return (
    <div className="relative isolate flex min-h-[38rem] w-full max-w-xl flex-col items-center justify-center gap-8 py-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      {sizes.map((size) => (
        <GlassSearch
          key={size}
          size={size}
          label={`Search (${size})`}
          placeholder={`size="${size}"`}
          layers={layers}
          limit={3}
          className="w-full max-w-md"
          onAction={(item) => setPicked(`${size}: ${item.label}`)}
        />
      ))}
      <p className="text-xs text-neutral-600 dark:text-neutral-400">
        {picked ? `Picked: ${picked}` : 'Focus a field or type to see its size in use.'}
      </p>
    </div>
  )
}
