import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUp02Icon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, useState } from 'react'

import { GlassActionButton } from '@/components/liquid-glass'
import { createWave, type Wave } from '@/components/liquid-glass/glass-wave'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press it: the button runs the payment and lands its success (the glass swells and turns green,
// a check draws itself in); then a wave of colour gathers on the bottom edge of the stage and
// crosses it, and the second view is there behind it. Only this stage turns: the page around it
// stays as it is.
// This is `createWave` of glass-wave.ts, the wave of Sweep inside one element. The stage holds two
// views on top of each other, `content` and `revealed`; `play` carries the first into the second,
// leaving from `source` (a box on the bottom edge), and `reset` shows the first again.
// The button lies over both views in a layer marked `data-wave-skip`: it is left out of the
// wave's pictures, so it is never bent. Its own action is the wait (a timer stands in for the
// request here), and the wave leaves when it is done.
// `type: 'vertical'` is a front from the source's side; `'center'` is a ring out of the source.
// `palette` is one of the wave's own (`green` here), one colour, or your own.
// The stage's own colour decides the wave's look: fainter and darker on a light one.
// Where nothing can play (reduced motion, no WebGL2) the second view fades in.
// Behind each view, only the Press demo's fine grid, centred on the button: plain DOM, every cell
// draws its own top and left line, fainter towards the edge. It is part of the view, so it bends.
function Grid() {
  return (
    <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
      {Array.from({ length: COLS * ROWS }, (_, i) => (
        <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
          <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
          <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
        </span>
      ))}
    </div>
  )
}

// A view fills the stage and is opaque: the stage's own colour, the grid, and its text above and
// below the room the button takes.
const VIEW = 'relative isolate col-start-1 row-start-1 flex min-h-0 min-w-0 flex-col items-center justify-center gap-6 bg-[#ececee] text-center dark:bg-[#121315]'

export default function Demo() {
  const stage = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const revealed = useRef<HTMLDivElement>(null)
  const source = useRef<HTMLSpanElement>(null)
  const wave = useRef<Wave | null>(null)
  // Changed to hand the button back: its droplet splits off again and the label morphs back.
  const [order, setOrder] = useState(0)

  useEffect(() => {
    if (!stage.current || !content.current || !revealed.current) return
    const made = createWave(stage.current, { content: content.current, revealed: revealed.current })
    wave.current = made
    return () => {
      made.destroy()
      wave.current = null
    }
  }, [])

  const pay = () =>
    new Promise<void>((done) => setTimeout(done, 600)).then(() => {
      wave.current?.play({ source: source.current, type: 'vertical', palette: 'green' })
    })

  return (
    // The whole stage is the wave's element (`data-bleed="all"`: the site's stages drop their padding for it).
    <div ref={stage} data-bleed="all" className="relative isolate grid min-h-[26rem] w-full self-stretch overflow-hidden">
      <div ref={content} className={VIEW}>
        <Grid />
        <p className="flex h-10 items-end text-4xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">$48.00</p>
        <span className="h-12" />
        <p className="h-10 text-sm text-neutral-600 dark:text-neutral-400">Two tickets, Friday at 20:00</p>
      </div>
      <div ref={revealed} className={VIEW}>
        <Grid />
        <p className="flex h-10 items-end text-4xl font-semibold tracking-tight text-neutral-900 dark:text-white">Paid</p>
        <span className="h-12" />
        <p className="h-10 text-sm text-neutral-600 dark:text-neutral-400">
          <button
            type="button"
            onClick={() => {
              wave.current?.reset()
              setOrder((n) => n + 1)
            }}
            className="cursor-pointer underline underline-offset-4 hover:text-neutral-900 dark:hover:text-white"
          >
            Back to the order
          </button>
        </p>
      </div>
      {/* Over the wave, and left out of its pictures: the button is never bent. */}
      <div data-wave-skip="" className="pointer-events-none relative z-2 col-start-1 row-start-1 flex min-h-0 min-w-0 items-center justify-center">
        {/* Where the wave leaves from: a box on the bottom edge, half of it below. */}
        <span ref={source} aria-hidden className="absolute inset-x-12 -bottom-5 h-10" />
        <div className="pointer-events-auto">
          <GlassActionButton
            resetKey={order}
            size="lg"
            material="tinted"
            className="bg-neutral-900 text-white transition-colors duration-300 data-[state=success]:bg-[#30d158] data-[state=success]:text-neutral-950 dark:bg-white dark:text-neutral-900 dark:data-[state=success]:bg-[#30d158] dark:data-[state=success]:text-neutral-950"
            pendingLabel="Paying"
            successLabel="Paid"
            onAction={pay}
            icon={<HugeiconsIcon icon={ArrowUp02Icon} strokeWidth={2} />}
          >
            Pay now
          </GlassActionButton>
        </div>
      </div>
    </div>
  )
}
