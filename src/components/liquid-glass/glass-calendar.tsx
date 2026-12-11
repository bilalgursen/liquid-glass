'use client'

// GlassCalendar — an expandable week/month calendar on liquid glass with a travelling
// liquid selection indicator and optional per-day status dots.
//
//   <GlassCalendar
//     defaultValue="2026-12-10"
//     onValueChange={(date) => console.log(date)}
//     indicators={{
//       '2026-12-10': 'success',
//       '2026-12-11': 'warning',
//       '2026-12-12': 'danger',
//     }}
//   />
//
// Starts as a compact 7-day week strip (or an expanded month card with `defaultView="month"`)
// and smoothly expands/collapses on the engine's own frame (`engine.drive`), so the glass
// surface resizes in lockstep with the grid. Selecting a day sends a spring-driven liquid
// droplet gliding horizontally across the week or diagonally across rows in month view,
// stretching along its velocity vector as it travels and settling into a crisp pill.
//
// Behaviour (keyboard arrow navigation, roving tab stop, locale-aware month and weekday
// names, min/max bounds, unavailable matchers, ARIA grid semantics) comes from UI SDK's
// Calendar (`@ui-sdk/react/calendar`). Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 the card falls back to frosted CSS; with reduced motion the grid and
// selection indicator snap immediately without travel. COPY VERBATIM. MIT.

import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  createCalendarController,
  type CalendarController,
  type CalendarGridCell,
  type CalendarGridState,
  type CalendarOptions,
  type CalendarValueChangeReason,
} from '@ui-sdk/react/calendar'
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type HTMLAttributes,
} from 'react'

import { clamp, getGlassEngine, stepSpring, type GlassTempo, type Spring } from './engine'
import { GlassLayer, useGlassTempo, type GlassMaterial, type GlassOptics } from './glass-layer'

export { createCalendarController }

export type GlassCalendarView = 'week' | 'month'

export type GlassCalendarIndicatorTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral'

/** A semantic tone name or any CSS colour string (`#3b82f6`, `rgb(...)`, `var(...)`). */
export type GlassCalendarIndicator = GlassCalendarIndicatorTone | (string & {})

export type GlassCalendarProps = {
  /** Selected date as an ISO string (`"2026-12-10"`), or `null`. Pass to control the selection. */
  value?: string | null
  /** Initial selected date when uncontrolled. */
  defaultValue?: string | null
  /** Runs when a date is picked or cleared. */
  onValueChange?: (value: string | null, details: { reason: CalendarValueChangeReason; cancel: () => void }) => void
  /** Controlled view: compact 7-day `'week'` strip or full `'month'` grid. */
  view?: GlassCalendarView
  /** Initial view when uncontrolled. Default `'week'`. */
  defaultView?: GlassCalendarView
  /** Runs when the user expands or collapses between week and month view. */
  onViewChange?: (view: GlassCalendarView) => void
  /** Whether the user can toggle between week and month views. Default `true`. */
  expandable?: boolean
  /** Optional status dots keyed by ISO date (`"2026-12-10"`). Accepts one tone/colour or an array (up to 3 dots). */
  indicators?: Record<string, GlassCalendarIndicator | readonly GlassCalendarIndicator[]>
  /** Controlled visible month (`"2026-12"`). */
  month?: CalendarOptions['month']
  /** Initial visible month when uncontrolled. */
  defaultMonth?: CalendarOptions['defaultMonth']
  /** Runs when the visible month changes. */
  onMonthChange?: CalendarOptions['onMonthChange']
  /** Earliest selectable ISO date. */
  min?: CalendarOptions['min']
  /** Latest selectable ISO date. */
  max?: CalendarOptions['max']
  /** Dates that cannot be selected (UI SDK matchers). */
  unavailable?: CalendarOptions['unavailable']
  disabled?: boolean
  readOnly?: boolean
  /** Whether clicking the already-selected date clears it. Default `false`. */
  deselectable?: boolean
  /** BCP 47 locale for month and weekday names. Defaults to the page's `<html lang>`. */
  locale?: string
  /** First day of the week (0 = Sunday, 1 = Monday). Defaults to the locale's convention. */
  weekStartsOn?: number
  /** Weekday column header format. Default `'short'`. */
  weekdayFormat?: CalendarOptions['weekdayFormat']
  /** Month heading format. Default `'long'`. */
  monthFormat?: CalendarOptions['monthFormat']
  /** Whether every month renders six rows so height stays constant across months. Default `false`. */
  fixedWeeks?: boolean
  /** Whether leading/trailing days from neighbouring months are shown. Default `true`. */
  showOutsideDays?: boolean
  /** Override today's ISO date. */
  today?: CalendarOptions['today']
  /** Time zone used to determine today. */
  timeZone?: CalendarOptions['timeZone']
  /** UI SDK controller (`createCalendarController()`) for imperative control. */
  controller?: CalendarController
  /** Motion tempo: `'default'` or `'quick'`. Defaults to the page's tempo (`setGlassTempo`). */
  tempo?: GlassTempo
  /** Glass look. Default `'clear'`. */
  material?: GlassMaterial
  /** Clear glass tint cover (0–1, default 0.72 light / 0.62 dark). */
  tint?: number
  /** Clear glass frost blur in px (default 10.25). */
  blur?: number
  /** Repaint the backdrop every frame for animated content behind the calendar. */
  live?: boolean
  /** Fine-tuning of the glass optics, merged over the calendar's defaults. */
  optics?: GlassOptics
  className?: string
  style?: CSSProperties
} & Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'className' | 'defaultValue' | 'onChange' | 'style'
>

/**
 * Geometry and spring constants for GlassCalendar.
 *   row        — height of each week row in px
 *   expand     — spring for week ↔ month height and row-offset transition
 *   indicator  — spring for the primary liquid selection droplet
 *   trail      — softer spring for the trailing liquid droplet that merges on arrival
 *   stretch    — velocity divisor and maximum stretch ratio along travel direction
 */
export const CALENDAR = {
  row: 44,
  expand: { omega: 17, zeta: 0.92 },
  expandQuick: { omega: 24, zeta: 0.96 },
  indicator: { omega: 22, zeta: 0.78 },
  indicatorQuick: { omega: 30, zeta: 0.85 },
  trail: { omega: 14, zeta: 0.88 },
  trailQuick: { omega: 20, zeta: 0.92 },
  stretch: { speed: 900, max: 0.34, squeeze: 0.45 },
} as const

const TINT = 0.72
const BLUR = 10.25
const CALENDAR_OPTICS: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#000000',
  borderAlpha: 0.08,
  borderWidth: 0.3,
  frostMix: 0.89,
  frostEdge: 1.15,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
}
const DARK = {
  tintColor: '#282828',
  tint: 0.62,
  borderColor: '#ffffff',
  borderAlpha: 0.45,
  outlineColor: '#000000',
  outlineAlpha: 0.17,
}
const SHADOW = '0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)'
const SLACK = { y: 280 }

const FALLBACK: Record<GlassMaterial, string> = {
  clear:
    'border border-black/8 bg-white/(--glass-calendar-tint) text-neutral-900 backdrop-blur-(--glass-calendar-blur) backdrop-saturate-150 dark:border-white/15 dark:bg-[#282828]/(--glass-calendar-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900',
  tinted: '',
}

const INDICATOR_COLORS: Record<GlassCalendarIndicatorTone, string> = {
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  info: '#3b82f6',
  neutral: '#737373',
}

const COPY = {
  en: {
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    previousWeek: 'Previous week',
    nextWeek: 'Next week',
    expand: 'Expand to month view',
    collapse: 'Collapse to week view',
  },
  tr: {
    previousMonth: 'Önceki ay',
    nextMonth: 'Sonraki ay',
    previousWeek: 'Önceki hafta',
    nextWeek: 'Sonraki hafta',
    expand: 'Ay görünümüne genişlet',
    collapse: 'Hafta görünümüne daralt',
  },
} as const

function resolveColor(indicator: GlassCalendarIndicator): string {
  return INDICATOR_COLORS[indicator as GlassCalendarIndicatorTone] ?? indicator
}

function normalizeIndicators(entry?: GlassCalendarIndicator | readonly GlassCalendarIndicator[]): string[] {
  if (!entry) return []
  const list = typeof entry === 'string' ? [entry] : entry
  return list.slice(0, 3).map(resolveColor)
}

function shiftIsoDate(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  const next = new Date(Date.UTC(y, m - 1, d + days))
  return `${String(next.getUTCFullYear()).padStart(4, '0')}-${String(next.getUTCMonth() + 1).padStart(2, '0')}-${String(next.getUTCDate()).padStart(2, '0')}`
}

function clampIsoDate(iso: string, min?: string, max?: string): string {
  if (min && iso < min) return min
  if (max && iso > max) return max
  return iso
}

function monthOf(iso: string): `${number}-${number}` {
  return iso.slice(0, 7) as `${number}-${number}`
}

const onPageLang = (change: () => void) => {
  const watch = new MutationObserver(change)
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] })
  return () => watch.disconnect()
}

/** Runs `advance(dt)` on the glass engine's own frame before WebGL draws, with rAF fallback when WebGL2 is absent. */
function onFrames(advance: (dt: number) => boolean) {
  let running = false
  let release: (() => void) | null = null
  let frame = 0
  let last = 0
  const tick = (now: number) => {
    const dt = Math.min(0.064, Math.max(0, (now - last) / 1000))
    last = now
    running = advance(dt)
    frame = running ? requestAnimationFrame(tick) : 0
  }
  return {
    run() {
      if (running) return
      running = true
      const engine = getGlassEngine()
      if (engine) {
        release = engine.drive((dt) => {
          running = advance(dt)
          return running
        })
      } else {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    },
    stop() {
      running = false
      release?.()
      release = null
      cancelAnimationFrame(frame)
      frame = 0
    },
  }
}

const ChevronLeft = () => (
  <svg aria-hidden width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 3.5L5.5 8L10 12.5" />
  </svg>
)

const ChevronRight = () => (
  <svg aria-hidden width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3.5L10.5 8L6 12.5" />
  </svg>
)

const ChevronDown = ({ flipped }: { flipped: boolean }) => (
  <svg
    aria-hidden
    width="14"
    height="14"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`transition-transform duration-200 motion-reduce:transition-none ${flipped ? 'rotate-180' : ''}`}
  >
    <path d="M4 6.25L8 10.25L12 6.25" />
  </svg>
)

const NAV_BTN =
  'inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-neutral-600 transition-[background-color,color,transform] duration-150 hover:bg-black/[0.06] hover:text-neutral-950 active:scale-95 disabled:pointer-events-none disabled:opacity-30 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] dark:text-neutral-300 dark:hover:bg-white/[0.1] dark:hover:text-white'

type GridInnerProps = {
  gridState: CalendarGridState
  view: GlassCalendarView
  selected: string | null
  anchorDate: string | null
  indicators?: Record<string, GlassCalendarIndicator | readonly GlassCalendarIndicator[]>
  quick: boolean
  hostRef: React.RefObject<HTMLDivElement | null>
  dropletClipRef: React.RefObject<HTMLDivElement | null>
  dropletMoverRef: React.RefObject<HTMLDivElement | null>
  leadRef: React.RefObject<HTMLSpanElement | null>
  trailRef: React.RefObject<HTMLSpanElement | null>
  onWeekStepReady: (info: { activeWeek: CalendarGridCell[]; weekCount: number }) => void
}

function CalendarGridBody({
  gridState,
  view,
  selected,
  anchorDate,
  indicators,
  quick,
  hostRef,
  dropletClipRef,
  dropletMoverRef,
  leadRef,
  trailRef,
  onWeekStepReady,
}: GridInnerProps) {
  const tbodyRef = useRef<HTMLTableSectionElement>(null)
  const quickRef = useRef(quick)
  quickRef.current = quick

  const weeks = gridState.weeks
  const weekCount = weeks.length

  // Locate which week row holds the anchor date (focused or selected), else first week of current month.
  const activeWeekIndex = useMemo(() => {
    const target = anchorDate ?? selected
    if (target) {
      const idx = weeks.findIndex((w) => w.some((c) => c.date === target))
      if (idx !== -1) return idx
    }
    const firstCurrent = weeks.findIndex((w) => w.some((c) => !c.outside))
    return firstCurrent === -1 ? 0 : firstCurrent
  }, [weeks, anchorDate, selected])

  useEffect(() => {
    const activeWeek = weeks[activeWeekIndex] ?? weeks[0] ?? []
    onWeekStepReady({ activeWeek, weekCount })
  }, [weeks, activeWeekIndex, weekCount, onWeekStepReady])

  // Target geometry for expand/collapse & row offset
  const targetHeight = view === 'week' ? CALENDAR.row : weekCount * CALENDAR.row
  const targetOffset = view === 'week' ? -activeWeekIndex * CALENDAR.row : 0

  // Spring state for viewport height & row offset, and 2D liquid selection indicator
  const animRef = useRef({
    initialized: false,
    height: { x: targetHeight, v: 0 } as Spring,
    offset: { x: targetOffset, v: 0 } as Spring,
    targetHeight,
    targetOffset,
    // Selection droplet
    indVisible: false,
    indMonth: gridState.month,
    indX: { x: 0, v: 0 } as Spring,
    indY: { x: 0, v: 0 } as Spring,
    trailX: { x: 0, v: 0 } as Spring,
    trailY: { x: 0, v: 0 } as Spring,
    indTargetX: 0,
    indTargetY: 0,
    indW: 36,
    indH: 36,
  })

  const framesRef = useRef<ReturnType<typeof onFrames> | null>(null)

  const paintIndicator = useCallback(() => {
    const a = animRef.current
    const lead = leadRef.current
    const trail = trailRef.current
    if (!lead || !trail) return
    if (!a.indVisible) {
      lead.style.opacity = '0'
      trail.style.opacity = '0'
      return
    }
    const speed = Math.hypot(a.indX.v, a.indY.v)
    const stretch = clamp(speed / CALENDAR.stretch.speed, 0, CALENDAR.stretch.max)
    const scaleX = 1 + stretch
    const scaleY = 1 / (1 + stretch * CALENDAR.stretch.squeeze)
    const angle = speed > 4 ? Math.atan2(a.indY.v, a.indX.v) : 0

    lead.style.opacity = '1'
    lead.style.width = `${a.indW}px`
    lead.style.height = `${a.indH}px`
    lead.style.transform = `translate3d(${(a.indX.x - a.indW / 2).toFixed(2)}px, ${(a.indY.x - a.indH / 2).toFixed(2)}px, 0) rotate(${angle.toFixed(4)}rad) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`

    const lag = Math.hypot(a.indX.x - a.trailX.x, a.indY.x - a.trailY.x)
    const trailAlpha = clamp(lag / 14, 0, 0.55)
    const trailScale = clamp(0.72 + (1 - clamp(lag / 80, 0, 1)) * 0.22, 0.65, 0.94)
    trail.style.opacity = trailAlpha > 0.01 ? trailAlpha.toFixed(3) : '0'
    trail.style.width = `${a.indW}px`
    trail.style.height = `${a.indH}px`
    trail.style.transform = `translate3d(${(a.trailX.x - a.indW / 2).toFixed(2)}px, ${(a.trailY.x - a.indH / 2).toFixed(2)}px, 0) scale(${trailScale.toFixed(3)})`
  }, [leadRef, trailRef])

  const paintLayout = useCallback(() => {
    const a = animRef.current
    const h = `${a.height.x.toFixed(2)}px`
    const ty = `translate3d(0, ${a.offset.x.toFixed(2)}px, 0)`
    const tbody = tbodyRef.current
    if (tbody) {
      tbody.style.height = h
      for (let i = 0; i < tbody.children.length; i++) {
        ;(tbody.children[i] as HTMLElement).style.transform = ty
      }
    }
    if (dropletClipRef.current) dropletClipRef.current.style.height = h
    if (dropletMoverRef.current) dropletMoverRef.current.style.transform = ty
  }, [dropletClipRef, dropletMoverRef])

  // Setup engine-driven frame loop once
  useEffect(() => {
    const frames = onFrames((dt) => {
      const a = animRef.current
      const q = quickRef.current
      const expandSpring = q ? CALENDAR.expandQuick : CALENDAR.expand
      const indSpring = q ? CALENDAR.indicatorQuick : CALENDAR.indicator
      const trailSpring = q ? CALENDAR.trailQuick : CALENDAR.trail

      const hMoving = stepSpring(a.height, a.targetHeight, expandSpring, dt)
      const oMoving = stepSpring(a.offset, a.targetOffset, expandSpring, dt)

      let iMoving = false
      if (a.indVisible) {
        const ix = stepSpring(a.indX, a.indTargetX, indSpring, dt)
        const iy = stepSpring(a.indY, a.indTargetY, indSpring, dt)
        const tx = stepSpring(a.trailX, a.indTargetX, trailSpring, dt)
        const ty = stepSpring(a.trailY, a.indTargetY, trailSpring, dt)
        iMoving = ix || iy || tx || ty
      }

      paintLayout()
      paintIndicator()
      if (hMoving || oMoving) {
        hostRef.current?.dispatchEvent(new Event('glass-measure'))
      }
      return hMoving || oMoving || iMoving
    })
    framesRef.current = frames
    return () => {
      frames.stop()
      framesRef.current = null
    }
  }, [hostRef, paintIndicator, paintLayout])

  // Drive expand/collapse and active-week offset whenever view / activeWeekIndex / weekCount changes
  useEffect(() => {
    const a = animRef.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    a.targetHeight = targetHeight
    a.targetOffset = targetOffset

    if (!a.initialized || reduced) {
      a.initialized = true
      a.height = { x: targetHeight, v: 0 }
      a.offset = { x: targetOffset, v: 0 }
      paintLayout()
      hostRef.current?.dispatchEvent(new Event('glass-measure'))
      return
    }
    framesRef.current?.run()
  }, [targetHeight, targetOffset, hostRef, paintLayout])

  // Ensure newly rendered <tr> rows immediately inherit current offset on month change
  useEffect(() => {
    paintLayout()
  }, [gridState.month, gridState.weeks, paintLayout])

  // Measure selected day cell and drive 2D liquid indicator
  useEffect(() => {
    const a = animRef.current
    const tbody = tbodyRef.current
    if (!tbody) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const monthChanged = a.indMonth !== gridState.month
    a.indMonth = gridState.month

    if (!selected) {
      a.indVisible = false
      paintIndicator()
      return
    }

    const cell = tbody.querySelector<HTMLElement>(`[data-glass-cal-day="${selected}"]`)
    if (!cell) {
      a.indVisible = false
      paintIndicator()
      return
    }

    const tbodyRect = tbody.getBoundingClientRect()
    const cellRect = cell.getBoundingClientRect()
    const cx = cellRect.left - tbodyRect.left + cellRect.width / 2
    const cy = cellRect.top - tbodyRect.top - a.offset.x + cellRect.height / 2
    const size = Math.min(36, Math.round(Math.min(cellRect.width, cellRect.height) - 4))
    a.indW = size
    a.indH = size
    a.indTargetX = cx
    a.indTargetY = cy

    if (!a.indVisible || monthChanged || reduced) {
      a.indVisible = true
      a.indX = { x: cx, v: 0 }
      a.indY = { x: cy, v: 0 }
      a.trailX = { x: cx, v: 0 }
      a.trailY = { x: cy, v: 0 }
      paintIndicator()
      return
    }

    framesRef.current?.run()
  }, [selected, gridState.month, gridState.weeks, paintIndicator])

  // Re-measure indicator on container resize so it stays centered on responsive widths
  useEffect(() => {
    const tbody = tbodyRef.current
    if (!tbody || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => {
      const a = animRef.current
      if (!a.indVisible || !selected) return
      const cell = tbody.querySelector<HTMLElement>(`[data-glass-cal-day="${selected}"]`)
      if (!cell) return
      const tbodyRect = tbody.getBoundingClientRect()
      const cellRect = cell.getBoundingClientRect()
      const cx = cellRect.left - tbodyRect.left + cellRect.width / 2
      const cy = cellRect.top - tbodyRect.top - a.offset.x + cellRect.height / 2
      a.indTargetX = cx
      a.indTargetY = cy
      a.indX = { x: cx, v: 0 }
      a.indY = { x: cy, v: 0 }
      a.trailX = { x: cx, v: 0 }
      a.trailY = { x: cy, v: 0 }
      paintIndicator()
    })
    ro.observe(tbody)
    return () => ro.disconnect()
  }, [selected, paintIndicator])

  return (
    <>
      <CalendarWeekdays className="block w-full pb-1 [&_tr]:grid [&_tr]:grid-cols-7">
        {(index) => (
          <CalendarWeekday
            index={index}
            className="flex h-7 items-center justify-center text-[11px] font-medium tracking-[0.02em] text-neutral-500 select-none dark:text-neutral-400"
          />
        )}
      </CalendarWeekdays>
      <CalendarWeeks
        ref={tbodyRef}
        className="relative block w-full overflow-hidden [&_tr]:grid [&_tr]:grid-cols-7 [&_tr]:will-change-transform"
        style={{ height: `${targetHeight}px` }}
      >
        {(cell) => {
          const dots = normalizeIndicators(indicators?.[cell.date])
          const inActiveWeek = weeks[activeWeekIndex]?.some((c) => c.date === cell.date) ?? false
          const rowHidden = view === 'week' && !inActiveWeek
          return (
            <CalendarDay
              value={cell.date}
              data-glass-item=""
              data-glass-cal-day={cell.date}
              className={(state) =>
                `relative flex h-[44px] cursor-pointer flex-col items-center justify-center rounded-full text-[13px] font-medium tabular-nums select-none outline-none transition-opacity duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] motion-reduce:transition-none ${
                  rowHidden ? 'pointer-events-none opacity-0' : 'opacity-100'
                } ${
                  state.disabled
                    ? 'cursor-not-allowed opacity-35'
                    : state.selected
                      ? 'text-white dark:text-neutral-950'
                      : state.outside
                        ? 'text-neutral-400 hover:text-neutral-700 dark:text-neutral-500 dark:hover:text-neutral-300'
                        : 'text-neutral-900 hover:text-neutral-950 dark:text-neutral-100 dark:hover:text-white'
                }`
              }
            >
              {(state) => (
                <>
                  {/* Subtle hover halo & today ring (no selection fill: the liquid droplet draws it) */}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute size-9 rounded-full transition-colors duration-150 ${
                      state.selected
                        ? ''
                        : state.today
                          ? 'ring-1 ring-neutral-900/25 dark:ring-white/30'
                          : 'hover:bg-black/[0.05] dark:hover:bg-white/[0.08]'
                    }`}
                  />
                  <span className="relative z-10 leading-none">{state.label}</span>
                  {dots.length > 0 && (
                    <span aria-hidden className="relative z-10 mt-1 flex items-center gap-[3px]">
                      {dots.map((color, i) => (
                        <span
                          key={i}
                          className="size-[4px] rounded-full"
                          style={{
                            backgroundColor: color,
                            boxShadow: state.selected ? '0 0 0 0.75px rgba(255,255,255,0.45)' : undefined,
                          }}
                        />
                      ))}
                    </span>
                  )}
                </>
              )}
            </CalendarDay>
          )
        }}
      </CalendarWeeks>
    </>
  )
}

export function GlassCalendar({
  value,
  defaultValue,
  onValueChange,
  view: controlledView,
  defaultView = 'week',
  onViewChange,
  expandable = true,
  indicators,
  month,
  defaultMonth,
  onMonthChange,
  min,
  max,
  unavailable,
  disabled = false,
  readOnly = false,
  deselectable = false,
  locale,
  weekStartsOn,
  weekdayFormat = 'short',
  monthFormat = 'long',
  fixedWeeks = false,
  showOutsideDays = true,
  today,
  timeZone,
  controller: externalController,
  tempo,
  material = 'clear',
  tint,
  blur = BLUR,
  live = false,
  optics,
  className = '',
  style,
  ...rest
}: GlassCalendarProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const dropletClipRef = useRef<HTMLDivElement>(null)
  const dropletMoverRef = useRef<HTMLDivElement>(null)
  const leadRef = useRef<HTMLSpanElement>(null)
  const trailRef = useRef<HTMLSpanElement>(null)
  const [internalController] = useState(createCalendarController)
  const ctrl = externalController ?? internalController

  const quick = useGlassTempo(tempo) === 'quick'

  // Page language for default ARIA labels (SSR-safe)
  const pageLang = useSyncExternalStore(
    onPageLang,
    () => document.documentElement.lang || '',
    () => '',
  )
  const effectiveLang = (locale ?? pageLang).toLowerCase()
  const copy = effectiveLang.startsWith('tr') ? COPY.tr : COPY.en

  // Controlled / uncontrolled view state
  const [uncontrolledView, setUncontrolledView] = useState<GlassCalendarView>(defaultView)
  const view = controlledView ?? uncontrolledView
  const toggleView = () => {
    if (!expandable || disabled) return
    const next: GlassCalendarView = view === 'week' ? 'month' : 'week'
    if (controlledView === undefined) setUncontrolledView(next)
    onViewChange?.(next)
  }

  // Track selected value and active anchor date (for week strip row & stepping)
  const [uncontrolledValue, setUncontrolledValue] = useState<string | null>(defaultValue ?? null)
  const selected = value !== undefined ? value : uncontrolledValue
  const [anchorDate, setAnchorDate] = useState<string | null>(selected ?? today ?? null)

  // Keep anchor synced when controlled value changes externally
  useEffect(() => {
    if (value) setAnchorDate(value)
  }, [value])

  const weekInfoRef = useRef<{ activeWeek: CalendarGridCell[]; weekCount: number }>({
    activeWeek: [],
    weekCount: 5,
  })
  const handleWeekStepReady = useCallback((info: { activeWeek: CalendarGridCell[]; weekCount: number }) => {
    weekInfoRef.current = info
  }, [])

  const stepWeek = (delta: -7 | 7) => {
    if (disabled) return
    const base = anchorDate ?? selected ?? weekInfoRef.current.activeWeek[0]?.date ?? today
    if (!base) return
    const next = clampIsoDate(shiftIsoDate(base, delta), min, max)
    if (next === base) return
    setAnchorDate(next)
    const nextMonth = monthOf(next)
    if (ctrl.getMonth() !== nextMonth) {
      ctrl.setMonth(nextMonth)
    }
  }

  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[28px]'
  const look = {
    '--glass-calendar-tint': `${Math.min(1, Math.max(0, tint ?? TINT)) * 100}%`,
    '--glass-calendar-tint-dark': `${Math.min(1, Math.max(0, tint ?? DARK.tint)) * 100}%`,
    '--glass-calendar-blur': `${Math.max(0, blur)}px`,
  } as CSSProperties

  const glass = useMemo<GlassOptics>(
    () => ({
      ...CALENDAR_OPTICS,
      ...optics,
      dark: {
        tintColor: DARK.tintColor,
        tint: tint ?? DARK.tint,
        borderColor: optics?.borderColor ?? DARK.borderColor,
        borderAlpha: optics?.borderAlpha ?? DARK.borderAlpha,
        outlineColor: optics?.outlineColor ?? DARK.outlineColor,
        outlineAlpha: optics?.outlineAlpha ?? DARK.outlineAlpha,
        ...optics?.dark,
      },
    }),
    [optics, tint],
  )

  return (
    <div
      ref={hostRef}
      data-glass-host=""
      data-glass-calendar-view={view}
      data-glass-tempo={quick ? 'quick' : undefined}
      className={`relative w-[320px] max-w-full p-4 ${corners} ${FALLBACK[material]} ${className}`}
      style={{ ...look, ...style }}
      {...rest}
    >
      {/* GlassLayer must be the host's first child. */}
      <GlassLayer
        material={material}
        tint={tint ?? TINT}
        blur={blur}
        live={live}
        swell={false}
        slack={SLACK}
        optics={glass}
      />
      {/* Outer drop shadow under the glass */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ zIndex: -2, boxShadow: SHADOW }}
      />

      <Calendar
        mode="single"
        value={value}
        defaultValue={defaultValue}
        onValueChange={(next, details) => {
          const iso = typeof next === 'string' ? next : null
          if (value === undefined) setUncontrolledValue(iso)
          if (iso) setAnchorDate(iso)
          onValueChange?.(iso, details)
        }}
        onFocusedChange={(date) => {
          setAnchorDate(date)
        }}
        month={month}
        defaultMonth={defaultMonth}
        onMonthChange={onMonthChange}
        min={min}
        max={max}
        unavailable={unavailable}
        disabled={disabled}
        readOnly={readOnly}
        deselectable={deselectable}
        locale={locale ?? (pageLang || undefined)}
        weekStartsOn={weekStartsOn}
        weekdayFormat={weekdayFormat}
        monthFormat={monthFormat}
        fixedWeeks={fixedWeeks}
        showOutsideDays={showOutsideDays}
        today={today}
        timeZone={timeZone}
        controller={ctrl}
        className="relative z-10 flex flex-col gap-2"
      >
        {/* Header: Month/Year heading + Prev/Next + Expand/Collapse toggle */}
        <div className="flex items-center justify-between gap-2 px-1">
          {expandable ? (
            <button
              type="button"
              onClick={toggleView}
              disabled={disabled}
              aria-expanded={view === 'month'}
              aria-label={view === 'month' ? copy.collapse : copy.expand}
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full py-1 ps-2 pe-2.5 text-[15px] font-semibold tracking-[-0.015em] text-neutral-900 transition-colors duration-150 hover:bg-black/[0.05] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] dark:text-white dark:hover:bg-white/[0.08]"
            >
              <CalendarHeading className="text-[15px] leading-none font-semibold tracking-[-0.015em]" />
              <span className="text-neutral-500 transition-colors group-hover:text-neutral-900 dark:text-neutral-400 dark:group-hover:text-white">
                <ChevronDown flipped={view === 'month'} />
              </span>
            </button>
          ) : (
            <CalendarHeading className="px-2 py-1 text-[15px] leading-none font-semibold tracking-[-0.015em] text-neutral-900 dark:text-white" />
          )}

          <div className="flex items-center gap-0.5">
            {view === 'week' ? (
              <>
                <button
                  type="button"
                  onClick={() => stepWeek(-7)}
                  disabled={disabled}
                  aria-label={copy.previousWeek}
                  className={NAV_BTN}
                >
                  <ChevronLeft />
                </button>
                <button
                  type="button"
                  onClick={() => stepWeek(7)}
                  disabled={disabled}
                  aria-label={copy.nextWeek}
                  className={NAV_BTN}
                >
                  <ChevronRight />
                </button>
              </>
            ) : (
              <>
                <CalendarPrevious aria-label={copy.previousMonth} className={NAV_BTN}>
                  <ChevronLeft />
                </CalendarPrevious>
                <CalendarNext aria-label={copy.nextMonth} className={NAV_BTN}>
                  <ChevronRight />
                </CalendarNext>
              </>
            )}
          </div>
        </div>

        {/* Grid + liquid selection indicator layer */}
        <div className="relative">
          {/* Clipped overlay for the liquid droplets, aligned with tbody (below the 32px weekday header) */}
          <div
            ref={dropletClipRef}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-8 z-0 overflow-hidden"
            style={{ height: `${CALENDAR.row}px` }}
          >
            <div ref={dropletMoverRef} className="relative will-change-transform">
              {/* Trailing liquid droplet (merges into lead droplet on arrival) */}
              <span
                ref={trailRef}
                className="pointer-events-none absolute top-0 left-0 rounded-full bg-neutral-900/70 will-change-transform dark:bg-white/70"
                style={{ opacity: 0 }}
              />
              {/* Lead liquid selection droplet */}
              <span
                ref={leadRef}
                className="pointer-events-none absolute top-0 left-0 rounded-full bg-neutral-900 shadow-[0_2px_8px_rgba(0,0,0,0.18)] ring-1 ring-inset ring-white/15 will-change-transform dark:bg-white dark:shadow-[0_2px_10px_rgba(0,0,0,0.35)] dark:ring-black/10"
                style={{ opacity: 0 }}
              />
            </div>
          </div>

          <CalendarGrid className="relative z-10 block w-full border-collapse">
            {(gridState) => (
              <CalendarGridBody
                gridState={gridState}
                view={view}
                selected={selected}
                anchorDate={anchorDate}
                indicators={indicators}
                quick={quick}
                hostRef={hostRef}
                dropletClipRef={dropletClipRef}
                dropletMoverRef={dropletMoverRef}
                leadRef={leadRef}
                trailRef={trailRef}
                onWeekStepReady={handleWeekStepReady}
              />
            )}
          </CalendarGrid>
        </div>
      </Calendar>
    </div>
  )
}

export default GlassCalendar
