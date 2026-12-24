// N glasses of one kind on a plain page: what one glass costs, and what thirty do (perf/kit/many.mjs).
//
//   /?kind=button&n=10     how many of which glass are there when the page opens
//   bench(n)               in the page: that many in place of what is there (0: every glass unmounted)
//
// The kit is imported as a user's project imports it; which copy of it is up to build.mjs. The list
// stands in the middle of the screen from the first frame on, as the docs' hero does while it is measured.
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'

import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import './main.css'

declare global {
  interface Window {
    bench: (n: number) => void
  }
}

const RANGES = ['Day', 'Week', 'Month'].map((label) => ({ value: label, label }))
function Tabs() {
  const [range, setRange] = useState('Day')
  return <GlassTabs aria-label="Range" size="lg" value={range} onValueChange={setRange} options={RANGES} />
}

const CARD: CSSProperties = { width: 340, height: 220, padding: 20 }
/** What there can be many of, and the cell each one stands in. */
const KINDS: Record<string, { width: number; height: number; glass: (i: number) => ReactNode }> = {
  button: { width: 180, height: 96, glass: (i) => <GlassButton size="lg">Button {i + 1}</GlassButton> },
  clear: { width: 380, height: 268, glass: (i) => <GlassCard surface="clear" style={CARD}>Card {i + 1}</GlassCard> },
  card: { width: 380, height: 268, glass: (i) => <GlassCard style={CARD}>Card {i + 1}</GlassCard> },
  tabs: { width: 340, height: 104, glass: () => <Tabs /> },
}

const COLOURS = ['#0a84ff', '#ff6b3d', '#30d158', '#ff375f', '#ffd60a', '#bf5af2']
/** A disc over the top left of the glass, a line across its middle and a bar over its bottom right. */
function Shapes({ i }: { i: number }) {
  const colour = (k: number) => COLOURS[(i + k) % COLOURS.length]
  return (
    <>
      <i style={{ left: '7%', top: '8%', width: 48, height: 48, background: colour(0) }} />
      <i style={{ left: 0, right: 0, top: '48%', height: 6, background: colour(1) }} />
      <i style={{ right: '5%', bottom: '7%', width: '38%', height: 22, background: colour(2) }} />
    </>
  )
}

/** Puts the middle of the list in the middle of the screen. It comes before the glasses, so its effect runs before theirs. */
function Middle() {
  const ref = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    ref.current?.parentElement?.scrollIntoView({ block: 'center' })
  }, [])
  return <span ref={ref} hidden />
}

const ask = new URLSearchParams(location.search)
const name = ask.get('kind') ?? 'button'
const kind = KINDS[name]
if (!kind) throw new Error(`no kind "${name}" (one of: ${Object.keys(KINDS).join(', ')})`)

const root = createRoot(document.getElementById('root')!)
window.bench = (n) =>
  flushSync(() =>
    root.render(
      n > 0 && (
        <div className="field">
          <Middle />
          {Array.from({ length: n }, (_, i) => (
            <div key={i} className="cell" style={{ width: kind.width, height: kind.height }}>
              <Shapes i={i} />
              {kind.glass(i)}
            </div>
          ))}
        </div>
      ),
    ),
  )
window.bench(Number(ask.get('n') ?? 1))
