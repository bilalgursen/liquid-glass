import { GlassSelect } from '@/components/liquid-glass/glass-select'

const options = [
  { value: 'standard', label: 'Standard' },
  { value: 'express', label: 'Express' },
  { value: 'same-day', label: 'Same day' },
]

const sizes = ['sm', 'md', 'lg'] as const

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// The three sizes side by side: the trigger, the list, its options and the search field scale together.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[28rem] w-full max-w-2xl flex-wrap items-start justify-center gap-x-6 gap-y-10 px-4 py-12">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      {sizes.map((size) => (
        <GlassSelect key={size} size={size} label={`size="${size}"`} placeholder="Choose a speed" defaultValue="standard" options={options} className="w-48!" />
      ))}
    </div>
  )
}
