'use client'

// GlassCalendar — an expandable week/month calendar on liquid glass whose selection
// travels as a real WebGL2 magnifying glass lens (like GlassTabs' GlassLens, in 2D)
// with optional per-day status dots.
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
// card resizes in lockstep with the grid. Selecting another day — or pressing and dragging
// across dates — opens a clear WebGL2 magnifying lens that glides horizontally in week view
// or diagonally across rows in month view, bending and magnifying the numbers and status
// dots underneath before settling into a frosted glass highlight pill.
//
// Behaviour (keyboard arrow navigation, roving tab stop, locale-aware month and weekday
// names, min/max bounds, unavailable matchers, ARIA grid semantics) comes from UI SDK's
// Calendar (`@ui-sdk/react/calendar`). Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 the card and highlight fall back to frosted CSS; with reduced motion
// the grid and highlight snap immediately without travel. COPY VERBATIM. MIT.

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

import { drawAround } from './dom-snapshot'
import {
  SPRINGS,
  clamp,
  getGlassEngine,
  lerp,
  stepSpring,
  surfaceColorOf,
  type GlassTempo,
  type GlassView,
  type Rgb,
  type Spring,
} from './engine'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from './glass-dropdown-menu'
import { GlassLayer, GlassStyles, GlassSwap, useGlassTempo, type GlassMaterial, type GlassOptics } from './glass-layer'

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
 *   row     — height of each week row in px
 *   expand  — spring for week ↔ month height and row-offset transition
 */
export const CALENDAR = {
  row: 44,
  expand: { omega: 17, zeta: 0.92 },
  expandQuick: { omega: 24, zeta: 0.96 },
} as const

// Lens optics matching GlassLens (glass-lens.tsx), tuned for a persistent clear liquid glass circle on the selected day.
const OPTION_UNITS = 80
const LENS_OPTICS = (OPTION_UNITS * 1.35) / 120
const TRAVEL_SWELL = 0.24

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
  reflection: 0,
  mirror: 0,
  cursorLight: false,
  shadow: 0,
}
const DARK = {
  tintColor: '#000000',
  tint: 0.58,
  borderColor: '#ffffff',
  borderAlpha: 0.28,
  outlineColor: '#000000',
  outlineAlpha: 0.17,
}
const SHADOW = '0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)'
const SLACK = { y: 280 }

const FALLBACK: Record<GlassMaterial, string> = {
  clear:
    'border border-black/8 bg-white/(--glass-calendar-tint) text-neutral-900 backdrop-blur-(--glass-calendar-blur) backdrop-saturate-150 dark:border-white/15 dark:bg-black/(--glass-calendar-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900',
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
    selectMonth: 'Select month',
    selectYear: 'Select year',
    expand: 'Expand to month view',
    collapse: 'Collapse to week view',
  },
  tr: {
    previousMonth: 'Önceki ay',
    nextMonth: 'Sonraki ay',
    previousWeek: 'Önceki hafta',
    nextWeek: 'Sonraki hafta',
    selectMonth: 'Ay seç',
    selectYear: 'Yıl seç',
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

const pad2 = (n: number) => String(n).padStart(2, '0')

function parseIsoMonth(isoMonth: string): { year: number; month: number } | null {
  const [y, m] = isoMonth.split('-').map(Number)
  if (y && m) return { year: y, month: m }
  return null
}

/** Today's ISO date (`YYYY-MM-DD`) in `timeZone` (or the browser's local time zone). Client-only. */
function todayIso(timeZone?: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  return `${get('year')}-${get('month')}-${get('day')}`
}

const CheckIcon = () => (
  <svg aria-hidden width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.5 8.5L6.5 11.5L12.5 4.5" />
  </svg>
)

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

// ── 2D WebGL2 Magnifying Lens (modeled on GlassLens for a 2D calendar grid) ──

type LensBox = { x: number; y: number; w: number; h: number }

const visibleColor = (c: string) => !!c && c !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(c) && !/\/\s*0\)$/.test(c)

/**
 * Paints visible day numbers, today rings, and status dots inside `root` into `back`
 * (beneath the clear lens) and `front` (in the selected colour, clipped to the lens edge).
 */
function paintCalendarCells(
  back: CanvasRenderingContext2D,
  front: CanvasRenderingContext2D,
  root: HTMLElement,
  selectedColor: string,
  through: (own: string) => string,
) {
  const o = root.getBoundingClientRect()
  const walk = (el: Element) => {
    if (el instanceof HTMLCanvasElement || el.tagName === 'THEAD' || el.hasAttribute('data-glass-highlight')) return
    const st = getComputedStyle(el)
    if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity) < 0.05) return
    const r = el.getBoundingClientRect()
    // Clip to the visible root viewport (hides collapsed rows in week view).
    if (r.bottom <= o.top + 1 || r.top >= o.bottom - 1) return
    const x = r.left - o.left
    const y = r.top - o.top
    if (st.display !== 'contents' && r.width >= 2 && r.height >= 2 && !el.hasAttribute('data-glass-cal-hover')) {
      const radius = Math.min(parseFloat(st.borderTopLeftRadius) || 0, r.width / 2, r.height / 2)
      if (visibleColor(st.backgroundColor)) {
        for (const ctx of [back, front]) {
          ctx.beginPath()
          ctx.roundRect(x, y, r.width, r.height, radius)
          ctx.fillStyle = st.backgroundColor
          ctx.fill()
        }
      }
      const bw = parseFloat(st.borderTopWidth) || 0
      if (bw > 0 && st.borderTopStyle !== 'none' && visibleColor(st.borderTopColor)) {
        back.beginPath()
        back.roundRect(x + bw / 2, y + bw / 2, r.width - bw, r.height - bw, Math.max(0, radius - bw / 2))
        back.lineWidth = bw
        back.strokeStyle = st.borderTopColor
        back.stroke()
      }
    }
    for (const n of el.childNodes) {
      if (n instanceof Element) walk(n)
      else if (n.nodeType === Node.TEXT_NODE && n.textContent?.trim()) {
        const range = document.createRange()
        range.selectNodeContents(n)
        const m = range.getBoundingClientRect()
        if (m.width < 1) continue
        const text = n.textContent.trim()
        for (const [ctx, color] of [
          [back, through(st.color)],
          [front, selectedColor],
        ] as const) {
          ctx.font = `${st.fontStyle} ${st.fontWeight} ${st.fontSize} ${st.fontFamily}`
          ctx.letterSpacing = st.letterSpacing === 'normal' ? '0px' : st.letterSpacing
          ctx.textAlign = 'left'
          ctx.textBaseline = 'alphabetic'
          const mt = ctx.measureText(text)
          ctx.fillStyle = color
          ctx.fillText(
            text,
            m.left - o.left,
            m.top - o.top + (m.height - mt.fontBoundingBoxAscent - mt.fontBoundingBoxDescent) / 2 + mt.fontBoundingBoxAscent,
          )
        }
      }
    }
  }
  walk(root)
}

function CalendarLens({
  value,
  month,
  view: calendarView,
  disabled = false,
}: {
  value: string | null
  month: string
  view: GlassCalendarView
  disabled?: boolean
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const syncRef = useRef<((slide: boolean) => void) | null>(null)
  const prevMonthRef = useRef(month)
  const prevViewRef = useRef(calendarView)

  useEffect(() => {
    const canvas = canvasRef.current
    const root = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    const engine = disabled ? null : getGlassEngine()
    if (!canvas || !root || !ctx || !engine) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

    let target: LensBox | null = null
    let pressTarget: LensBox | null = null
    let active = false
    let pressed = false
    let finger = -1
    let byKey = false
    let dragX: number | null = null
    let dragY: number | null = null
    let color: Rgb = [1, 1, 1]
    let surface: Rgb = [1, 1, 1]
    let selectedColor = 'white'
    let track: Rgb = [0.2, 0.2, 0.2]

    const luminance = (c: readonly number[]) => {
      const [r, g, b] = c.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    const reads = (css: string) => {
      const c = engine.resolveColor(css)
      const a = luminance([0, 1, 2].map((i) => lerp(track[i], c[i], c[3])))
      const b = luminance(track)
      return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
    }
    const through = (own: string) => (reads(selectedColor) >= reads(own) ? selectedColor : own)

    const mx: Spring = { x: 0, v: 0 }
    const my: Spring = { x: 0, v: 0 }
    const mw: Spring = { x: 0, v: 0 }
    const mh: Spring = { x: 0, v: 0 }
    const press: Spring = { x: 0, v: 0 }

    const place = (b: LensBox) => {
      mx.x = b.x
      my.x = b.y
      mw.x = b.w
      mh.x = b.h
      mx.v = my.v = mw.v = mh.v = 0
    }

    const dayCells = () => {
      const a = root.getBoundingClientRect()
      return [...root.querySelectorAll<HTMLElement>('[data-glass-cal-day]')]
        .filter((el) => {
          const st = getComputedStyle(el)
          if (parseFloat(st.opacity) < 0.1 || el.hasAttribute('data-disabled')) return false
          const r = el.getBoundingClientRect()
          return r.bottom > a.top + 2 && r.top < a.bottom - 2
        })
        .map((el) => {
          const b = el.getBoundingClientRect()
          const size = Math.min(38, Math.round(Math.min(b.width, b.height) - 2))
          return { el, x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2, w: size, h: size }
        })
    }

    const nearest = (x: number, y: number, list = dayCells()) => {
      let best: ReturnType<typeof dayCells>[number] | null = null
      let d = Infinity
      for (const o of list) {
        const dd = Math.hypot(o.x - x, o.y - y)
        if (dd < d) {
          d = dd
          best = o
        }
      }
      return best
    }

    const clampGoal = (x: number, y: number, all: ReturnType<typeof dayCells>, near: ReturnType<typeof dayCells>[number]): LensBox => {
      const xs = all.map((o) => o.x)
      const ys = all.map((o) => o.y)
      return {
        x: clamp(x, Math.min(...xs), Math.max(...xs)),
        y: clamp(y, Math.min(...ys), Math.max(...ys)),
        w: near.w,
        h: near.h,
      }
    }

    const hide = () => {
      active = false
      pressTarget = null
      press.x = press.v = 0
      delete root.dataset.glassMoving
      delete root.dataset.glassTraveling
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      view.dirty = true
    }

    const activate = (b: LensBox) => {
      if (!active) {
        place(b)
        active = true
      }
      root.dataset.glassMoving = ''
    }

    const view: GlassView = {
      canvas,
      ctx,
      dirty: false,
      visible: false,
      step: (dt, still) => {
        if (!active || !target) return false
        if (still) {
          pressTarget = null
          press.x = press.v = 0
          place(target)
          delete root.dataset.glassTraveling
          view.dirty = true
          return false
        }
        let goal: LensBox = pressTarget ?? target
        const dragging = dragX !== null && dragY !== null
        if (dragging) {
          const all = dayCells()
          const near = nearest(dragX!, dragY!, all)
          if (near && all.length) goal = clampGoal(dragX!, dragY!, all, near)
        }
        const spring = dragging ? SPRINGS.drag : SPRINGS.slide
        const a = stepSpring(mx, goal.x, spring, dt)
        const b = stepSpring(my, goal.y, spring, dt)
        const c = stepSpring(mw, goal.w, spring, dt)
        const d = stepSpring(mh, goal.h, spring, dt)
        const traveling = !dragging && Math.hypot(mx.x - goal.x, my.x - goal.y) > target.w * 0.08
        const open = pressed || traveling
        if (!open) delete root.dataset.glassTraveling
        else root.dataset.glassTraveling = ''
        const e = stepSpring(press, open ? 1 : 0, SPRINGS.press, dt)
        return a || b || c || d || e
      },
      lens: () => {
        if (!active || !target) return null
        const p = clamp(press.x, -0.12, 1.15)
        const pc = clamp(press.x)
        const padX = 16
        const tall = Math.max(target.h, mh.x)
        const padTop = Math.round(tall * 0.35 + 8)
        const padBottom = Math.round(tall * 1.0 + 10)
        const box = root.getBoundingClientRect()
        const unit = mh.x / OPTION_UNITS
        const swell = 1 + TRAVEL_SWELL * p
        const hx = (mw.x / 2) * swell
        const hy = (mh.x / 2) * swell
        const bevel = lerp(54, 62, pc) * LENS_OPTICS
        return {
          left: -padX,
          top: -padTop,
          width: root.offsetWidth + 2 * padX,
          height: root.offsetHeight + padTop + padBottom,
          unit,
          cx: padX + mx.x,
          cy: padTop + my.x,
          hx,
          hy,
          radius: 999,
          bodyX: 0,
          bevel,
          shadow: 0.12 * lerp(0.75, 1, pc),
          shadowSoftness: 34 * LENS_OPTICS * lerp(0.75, 1, pc),
          shadowOffset: 22 * LENS_OPTICS * lerp(0.65, 1, pc),
          strength: 1,
          color,
          surface,
          edgeClear: 0,
          refraction: {
            paint: (back, front) => {
              back.translate(padX, padTop)
              front.translate(padX, padTop)
              paintCalendarCells(back, front, root, selectedColor, through)
            },
            refract: lerp(26, 37, pc) * LENS_OPTICS,
            magnify: lerp(0.1, 0.16, pc),
            dispersion: lerp(0.11, 0.16, pc),
            blurCenter: 0.25,
            blurEdge: 1.8,
            frost: 0,
          },
          cursorLight: false,
          pointerLight: false,
          reflection: {
            height: tall,
            paint: (around, reach) => {
              drawAround(
                around,
                document.body,
                { left: box.left - padX, top: box.top - padTop, width: root.offsetWidth + 2 * padX, height: root.offsetHeight + padTop + padBottom },
                reach,
                {
                  skip: (el) => el === canvas || el.hasAttribute('data-glass-skip'),
                  onStale: () => {
                    view.dirty = true
                    engine.wake()
                  },
                },
              )
            },
          },
          screenX: box.left + mx.x,
          screenY: box.top + my.x,
        }
      },
      drawn: () => {
        if (!active) return
        root.dataset.glassMoving = ''
      },
      lost: () => {
        pressed = false
        finger = -1
        dragX = dragY = null
        pressTarget = null
        hide()
      },
    }

    const measure = (): LensBox | null => {
      const hl = root.querySelector<HTMLElement>('[data-glass-highlight]')
      const el = hl?.parentElement
      if (!hl || !el) return null
      const a = root.getBoundingClientRect()
      const b = hl.getBoundingClientRect()
      if (b.width < 2 || b.height < 2) return null
      // Skip if the selected row is outside the visible clip (e.g. different week in week view)
      if (b.bottom <= a.top + 2 || b.top >= a.bottom - 2) return null
      const s = engine.resolveColor(surfaceColorOf(root.closest('[data-glass-host]') ?? root.parentElement))
      surface = [s[0], s[1], s[2]]
      track = surface
      const c = engine.resolveColor(getComputedStyle(hl).backgroundColor)
      color = [lerp(s[0], c[0], c[3]), lerp(s[1], c[1], c[3]), lerp(s[2], c[2], c[3])]
      selectedColor = getComputedStyle(el).color
      return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2, w: b.width, h: b.height }
    }

    const sync = (slide: boolean) => {
      const old = target
      const next = measure()
      if (!next) {
        target = null
        hide()
        return
      }
      const same =
        !!old &&
        Math.abs(next.x - old.x) < 0.5 &&
        Math.abs(next.y - old.y) < 0.5 &&
        Math.abs(next.w - old.w) < 0.5 &&
        Math.abs(next.h - old.h) < 0.5
      if (same && active) {
        pressTarget = null
        view.dirty = true
        engine.wake()
        return
      }
      pressTarget = null
      target = next
      if (!slide || byKey || !old || reduced.matches) {
        place(next)
        active = true
        root.dataset.glassMoving = ''
        delete root.dataset.glassTraveling
        view.dirty = true
        engine.wake()
        return
      }
      activate(old)
      view.dirty = true
      engine.wake()
    }
    syncRef.current = sync
    sync(false)

    // 2D press, travel, drag-to-scrub, release — always a single lens travelling from the old selection.
    let downX = 0
    let downY = 0
    let moved = false
    const localX = (e: PointerEvent) => e.clientX - root.getBoundingClientRect().left
    const localY = (e: PointerEvent) => e.clientY - root.getBoundingClientRect().top

    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== finger) return
      const x = localX(e)
      const y = localY(e)
      if (!moved && Math.hypot(x - downX, y - downY) < 4) return
      moved = true
      dragX = x
      dragY = y
      engine.wake()
    }

    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== finger) return
      finger = -1
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerup', onUp)
      removeEventListener('pointercancel', onUp)
      pressed = false
      if (moved && dragX !== null && dragY !== null && e.type === 'pointerup') {
        const near = nearest(dragX, dragY)
        if (near && !near.el.querySelector('[data-glass-highlight]')) {
          near.el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, button: 0 }))
          near.el.click()
        }
      }
      if (e.type === 'pointercancel' || moved) pressTarget = null
      dragX = dragY = null
      engine.wake()
    }

    const onDown = (e: PointerEvent) => {
      byKey = false
      if (e.button !== 0 || finger !== -1 || reduced.matches || !target || !view.visible) return
      const cell = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-glass-cal-day]') : null
      if (!cell || cell.hasAttribute('data-disabled')) return
      // Re-sample live theme colours before lifting the lens (handles light <-> dark theme switches).
      const fresh = measure()
      if (fresh) {
        target = fresh
        activate(fresh)
      }
      pressed = true
      finger = e.pointerId
      moved = false
      downX = localX(e)
      downY = localY(e)
      const a = root.getBoundingClientRect()
      const b = cell.getBoundingClientRect()
      const size = Math.min(38, Math.round(Math.min(b.width, b.height) - 2))
      pressTarget = { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2, w: size, h: size }
      root.dataset.glassTraveling = ''
      view.dirty = true
      addEventListener('pointermove', onMove)
      addEventListener('pointerup', onUp)
      addEventListener('pointercancel', onUp)
      engine.wake()
    }

    const onKey = () => {
      byKey = true
    }
    const onDragStart = (e: DragEvent) => {
      if (finger !== -1) e.preventDefault()
    }

    root.addEventListener('pointerdown', onDown)
    root.addEventListener('keydown', onKey, { capture: true })
    root.addEventListener('dragstart', onDragStart)
    const io = new IntersectionObserver(([entry]) => {
      view.visible = entry.isIntersecting
      if (view.visible) {
        sync(false)
        engine.wake()
      }
    })
    io.observe(root)
    const ro = new ResizeObserver(() => {
      if (!pressed) sync(false)
    })
    ro.observe(root)
    // Follow the selected day row smoothly while the calendar expands or collapses.
    const onLayout = () => {
      if (pressed) return
      const fresh = measure()
      if (!fresh) {
        target = null
        hide()
        return
      }
      target = fresh
      place(fresh)
      active = true
      root.dataset.glassMoving = ''
      view.dirty = true
      engine.wake()
    }
    root.addEventListener('glass-cal-layout', onLayout)
    // Re-sample live colours on light <-> dark theme switch.
    const themeMo = new MutationObserver(() => {
      const fresh = measure()
      if (fresh) {
        target = fresh
        view.dirty = true
        engine.wake()
      }
    })
    themeMo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] })
    engine.add(view)

    return () => {
      engine.remove(view)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      io.disconnect()
      ro.disconnect()
      themeMo.disconnect()
      root.removeEventListener('glass-cal-layout', onLayout)
      root.removeEventListener('pointerdown', onDown)
      root.removeEventListener('keydown', onKey, { capture: true })
      root.removeEventListener('dragstart', onDragStart)
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerup', onUp)
      removeEventListener('pointercancel', onUp)
      syncRef.current = null
      delete root.dataset.glassMoving
      delete root.dataset.glassTraveling
    }
  }, [disabled])

  useEffect(() => {
    const monthChanged = prevMonthRef.current !== month
    const viewChanged = prevViewRef.current !== calendarView
    prevMonthRef.current = month
    prevViewRef.current = calendarView
    // Slide smoothly when picking another date in the same month/view; snap cleanly on month or view change.
    syncRef.current?.(!monthChanged && !viewChanged)
  }, [value, month, calendarView])

  return (
    <>
      <GlassStyles />
      <canvas
        ref={canvasRef}
        aria-hidden
        style={{ position: 'absolute', zIndex: 30, maxWidth: 'none', pointerEvents: 'none', width: 0, height: 0 }}
      />
    </>
  )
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
  'inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-neutral-600 transition-[background-color,color,transform,box-shadow] duration-150 hover:bg-black/[0.06] hover:text-neutral-950 hover:ring-1 hover:ring-inset hover:ring-black/10 active:scale-95 disabled:pointer-events-none disabled:opacity-30 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] dark:text-neutral-300 dark:hover:bg-white/[0.12] dark:hover:text-white dark:hover:ring-white/20'

const HEADER_TRIGGER = '!h-8 !px-2.5 !text-[13px] font-semibold tracking-[-0.015em]'
const HEADER_MENU =
  'min-w-36 p-1.5 text-[13px] overscroll-contain [&_[data-glass-list]]:max-h-60 [&:not([data-ending-style])_[data-glass-list]]:overflow-y-auto! [&_[data-glass-list]]:overscroll-contain [&_[data-glass-list]]:[scrollbar-width:thin] [&_[data-glass-list]]:[scrollbar-color:transparent_transparent] [&_[data-glass-list][data-scrolling]]:[scrollbar-color:rgba(128,128,128,0.45)_transparent] [&_[data-glass-list]::-webkit-scrollbar]:w-1 [&_[data-glass-list]::-webkit-scrollbar-track]:bg-transparent [&_[data-glass-list]::-webkit-scrollbar-thumb]:rounded-full [&_[data-glass-list]::-webkit-scrollbar-thumb]:bg-transparent [&_[data-glass-list][data-scrolling]::-webkit-scrollbar-thumb]:bg-neutral-500/45'
const HEADER_ITEM =
  '!h-[38px] shrink-0 justify-between rounded-full !px-3.5 text-[13px] data-[active]:font-semibold data-[active]:bg-current/[0.06] data-[active]:ring-1 data-[active]:ring-inset data-[active]:ring-current/12'

const scrollActiveIntoView = (open: boolean, menuId: string) => {
  if (!open) return
  requestAnimationFrame(() => {
    const active = document.querySelector<HTMLElement>(`[data-glass-cal-menu="${menuId}"] [data-active]`)
    active?.scrollIntoView({ block: 'center', behavior: 'instant' })
  })
}

const scrollTimers = new WeakMap<HTMLElement, number>()
function onMenuScroll(e: React.UIEvent<HTMLElement>) {
  const el = e.target instanceof HTMLElement ? e.target : null
  if (!el) return
  el.dataset.scrolling = ''
  const prev = scrollTimers.get(el)
  if (prev) window.clearTimeout(prev)
  scrollTimers.set(
    el,
    window.setTimeout(() => {
      delete el.dataset.scrolling
      scrollTimers.delete(el)
    }, 700),
  )
}

type GridInnerProps = {
  gridState: CalendarGridState
  view: GlassCalendarView
  selected: string | null
  anchorDate: string | null
  fallbackToday: string | null
  indicators?: Record<string, GlassCalendarIndicator | readonly GlassCalendarIndicator[]>
  quick: boolean
  hostRef: React.RefObject<HTMLDivElement | null>
  onWeekStepReady: (info: { activeWeek: CalendarGridCell[]; weekCount: number }) => void
  onGridMonth: (month: string) => void
}

function CalendarGridBody({
  gridState,
  view,
  selected,
  anchorDate,
  fallbackToday,
  indicators,
  quick,
  hostRef,
  onWeekStepReady,
  onGridMonth,
}: GridInnerProps) {
  const tbodyRef = useRef<HTMLTableSectionElement>(null)
  const quickRef = useRef(quick)
  quickRef.current = quick

  const weeks = gridState.weeks
  const weekCount = weeks.length

  // Keep header month/year triggers synced with UI SDK's actual rendered month.
  useEffect(() => {
    onGridMonth(gridState.month)
  }, [gridState.month, onGridMonth])

  // Locate which week row holds the anchor date (focused, selected, or today), else first week of current month.
  const activeWeekIndex = useMemo(() => {
    const target = anchorDate ?? selected ?? fallbackToday
    if (target) {
      const idx = weeks.findIndex((w) => w.some((c) => c.date === target))
      if (idx !== -1) return idx
    }
    const firstCurrent = weeks.findIndex((w) => w.some((c) => !c.outside))
    return firstCurrent === -1 ? 0 : firstCurrent
  }, [weeks, anchorDate, selected, fallbackToday])

  useEffect(() => {
    const activeWeek = weeks[activeWeekIndex] ?? weeks[0] ?? []
    onWeekStepReady({ activeWeek, weekCount })
  }, [weeks, activeWeekIndex, weekCount, onWeekStepReady])

  const targetHeight = view === 'week' ? CALENDAR.row : weekCount * CALENDAR.row
  const targetOffset = view === 'week' ? -activeWeekIndex * CALENDAR.row : 0

  const animRef = useRef({
    initialized: false,
    height: { x: targetHeight, v: 0 } as Spring,
    offset: { x: targetOffset, v: 0 } as Spring,
    targetHeight,
    targetOffset,
  })

  const framesRef = useRef<ReturnType<typeof onFrames> | null>(null)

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
      tbody.closest('[data-glass-cal-grid]')?.dispatchEvent(new Event('glass-cal-layout'))
    }
  }, [])

  useEffect(() => {
    const frames = onFrames((dt) => {
      const a = animRef.current
      const expandSpring = quickRef.current ? CALENDAR.expandQuick : CALENDAR.expand
      const hMoving = stepSpring(a.height, a.targetHeight, expandSpring, dt)
      const oMoving = stepSpring(a.offset, a.targetOffset, expandSpring, dt)
      paintLayout()
      if (hMoving || oMoving) {
        hostRef.current?.dispatchEvent(new Event('glass-measure'))
      }
      return hMoving || oMoving
    })
    framesRef.current = frames
    return () => {
      frames.stop()
      framesRef.current = null
    }
  }, [hostRef, paintLayout])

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

  useEffect(() => {
    paintLayout()
  }, [gridState.month, gridState.weeks, paintLayout])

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
              data-glass-cal-day={cell.date}
              className={(state) =>
                `group/day relative flex h-[44px] cursor-pointer flex-col items-center justify-center rounded-full text-[13px] font-medium tabular-nums select-none outline-none transition-[opacity,color] duration-200 [[data-glass-moving]_&]:transition-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] motion-reduce:transition-none ${
                  rowHidden ? 'pointer-events-none opacity-0' : 'opacity-100'
                } ${
                  state.disabled
                    ? 'cursor-not-allowed opacity-35'
                    : state.selected
                      ? 'font-semibold text-neutral-950 dark:text-white [[data-glass-traveling]_&]:font-medium [[data-glass-traveling]_&]:text-neutral-700 dark:[[data-glass-traveling]_&]:text-neutral-200'
                      : state.outside
                        ? 'text-neutral-400 hover:text-neutral-700 dark:text-neutral-500 dark:hover:text-neutral-300'
                        : 'text-neutral-900 hover:text-neutral-950 dark:text-neutral-100 dark:hover:text-white'
                }`
              }
            >
              {(state) => (
                <>
                  {/* Resting frosted glass highlight pill (hides while WebGL2 GlassLens is travelling/held) */}
                  {state.selected && (
                    <span
                      aria-hidden
                      data-glass-highlight=""
                      className="pointer-events-none absolute size-[38px] rounded-full bg-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_8px_rgba(0,0,0,0.08)] ring-1 ring-inset ring-black/10 [[data-glass-moving]_&]:opacity-0 dark:bg-neutral-600/60 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_10px_rgba(0,0,0,0.3)] dark:ring-white/25"
                    />
                  )}
                  {/* Frosted glass hover pill (hides while WebGL2 GlassLens is travelling/pressed) + subtle today ring */}
                  {!state.selected && (
                    <span
                      aria-hidden
                      data-glass-cal-hover=""
                      className={`pointer-events-none absolute size-[38px] rounded-full transition-[background-color,box-shadow,transform,opacity] duration-150 [[data-glass-traveling]_&]:opacity-0 group-hover/day:bg-white/55 group-hover/day:shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_2px_6px_rgba(0,0,0,0.06)] group-hover/day:ring-1 group-hover/day:ring-inset group-hover/day:ring-black/10 group-active/day:scale-95 dark:group-hover/day:bg-white/[0.12] dark:group-hover/day:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2px_8px_rgba(0,0,0,0.22)] dark:group-hover/day:ring-white/25 ${
                        state.today ? 'ring-1 ring-neutral-900/25 dark:ring-white/30' : ''
                      }`}
                    />
                  )}
                  <span className="relative z-20 leading-none">{state.label}</span>
                  {dots.length > 0 && (
                    <span aria-hidden className="relative z-20 mt-1 flex items-center gap-[3px]">
                      {dots.map((color, i) => (
                        <span
                          key={i}
                          data-glass-cal-dot=""
                          className="size-[4px] rounded-full"
                          style={{ backgroundColor: color }}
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
  const [internalController] = useState(createCalendarController)
  const ctrl = externalController ?? internalController

  const quick = useGlassTempo(tempo) === 'quick'

  const pageLang = useSyncExternalStore(
    onPageLang,
    () => document.documentElement.lang || '',
    () => '',
  )
  const effectiveLang = (locale ?? pageLang).toLowerCase()
  const copy = effectiveLang.startsWith('tr') ? COPY.tr : COPY.en

  const [uncontrolledView, setUncontrolledView] = useState<GlassCalendarView>(defaultView)
  const view = controlledView ?? uncontrolledView
  const toggleView = () => {
    if (!expandable || disabled) return
    const next: GlassCalendarView = view === 'week' ? 'month' : 'week'
    if (controlledView === undefined) setUncontrolledView(next)
    onViewChange?.(next)
  }

  const [uncontrolledValue, setUncontrolledValue] = useState<string | null>(defaultValue ?? null)
  const selected = value !== undefined ? value : uncontrolledValue
  const [clientToday, setClientToday] = useState<string | null>(today ?? null)
  const [anchorDate, setAnchorDate] = useState<string | null>(selected ?? today ?? null)
  const [visibleMonth, setVisibleMonth] = useState<string>(
    month ?? defaultMonth ?? (selected ? monthOf(selected) : today ? monthOf(today) : ''),
  )

  // Resolve today on the client when `today` prop is omitted (SSR-safe, avoids hardcoded fallback month/week).
  useEffect(() => {
    const resolved = today ?? todayIso(timeZone)
    setClientToday(resolved)
    setVisibleMonth((prev) => prev || monthOf(resolved))
  }, [today, timeZone])

  const handleGridMonth = useCallback((m: string) => {
    setVisibleMonth((prev) => (prev === m ? prev : m))
  }, [])

  const activeMonthStr = month ?? visibleMonth
  const parsedMonth = parseIsoMonth(activeMonthStr)
  const activeYear = parsedMonth?.year ?? null
  const activeMonthNum = parsedMonth?.month ?? null
  const resolvedLocale = locale ?? (pageLang || 'en-US')

  const monthOptions = useMemo(() => {
    if (activeYear === null) return []
    const fmt = new Intl.DateTimeFormat(resolvedLocale, { month: monthFormat, timeZone: 'UTC' })
    const minYm = min ? monthOf(min) : null
    const maxYm = max ? monthOf(max) : null
    return Array.from({ length: 12 }, (_, i) => {
      const m = i + 1
      const ym = `${String(activeYear).padStart(4, '0')}-${pad2(m)}` as `${number}-${number}`
      const isDisabled = Boolean((minYm && ym < minYm) || (maxYm && ym > maxYm))
      return {
        value: m,
        ym,
        label: fmt.format(new Date(Date.UTC(activeYear, i, 1))),
        disabled: isDisabled,
      }
    })
  }, [resolvedLocale, monthFormat, activeYear, min, max])

  const yearOptions = useMemo(() => {
    if (activeYear === null) return []
    const minY = min ? Number(min.slice(0, 4)) : activeYear - 10
    const maxY = max ? Number(max.slice(0, 4)) : activeYear + 10
    const start = Math.min(minY, activeYear)
    const end = Math.max(maxY, activeYear)
    return Array.from({ length: end - start + 1 }, (_, i) => start + i)
  }, [activeYear, min, max])

  const activeMonthLabel = activeMonthNum !== null ? (monthOptions[activeMonthNum - 1]?.label ?? '') : ''

  const selectMonthYear = (nextYear: number, nextMonth: number) => {
    if (disabled) return
    let ym = `${String(nextYear).padStart(4, '0')}-${pad2(nextMonth)}` as `${number}-${number}`
    if (min && ym < monthOf(min)) ym = monthOf(min)
    if (max && ym > monthOf(max)) ym = monthOf(max)
    setVisibleMonth(ym)
    ctrl.setMonth(ym)
    setAnchorDate(clampIsoDate(`${ym}-01`, min, max))
  }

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
    const base = anchorDate ?? selected ?? clientToday ?? weekInfoRef.current.activeWeek[0]?.date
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
        onMonthChange={(next, details) => {
          setVisibleMonth(next)
          if (details.reason === 'select-change' || (anchorDate && monthOf(anchorDate) !== next)) {
            setAnchorDate(clampIsoDate(`${next}-01`, min, max))
          }
          onMonthChange?.(next, details)
        }}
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
        {/* Header: GlassDropdownMenu Month & Year selectors + Expand/Collapse toggle + Prev/Next */}
        <div className="flex flex-wrap items-center justify-between gap-x-1 gap-y-1.5 px-0.5">
          <CalendarHeading className="sr-only" />
          <div className="flex min-w-0 items-center gap-1">
            <GlassDropdownMenu tempo={tempo} onOpenChange={(open) => scrollActiveIntoView(open, 'month')}>
              <GlassDropdownMenuTrigger
                disabled={disabled || activeYear === null}
                aria-label={copy.selectMonth}
                className={`${HEADER_TRIGGER} max-w-[116px] [&_span]:truncate`}
              >
                {parsedMonth ? <GlassSwap>{activeMonthLabel}</GlassSwap> : '\u00A0'}
              </GlassDropdownMenuTrigger>
              <GlassDropdownMenuContent align="start" data-glass-cal-menu="month" onScrollCapture={onMenuScroll} className={HEADER_MENU}>
                {monthOptions.map((opt) => (
                  <GlassDropdownMenuItem
                    key={opt.value}
                    disabled={opt.disabled}
                    data-active={opt.value === activeMonthNum ? '' : undefined}
                    aria-current={opt.value === activeMonthNum ? 'true' : undefined}
                    onSelect={() => activeYear !== null && selectMonthYear(activeYear, opt.value)}
                    className={HEADER_ITEM}
                  >
                    <span>{opt.label}</span>
                    {opt.value === activeMonthNum && <CheckIcon />}
                  </GlassDropdownMenuItem>
                ))}
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>

            <GlassDropdownMenu tempo={tempo} onOpenChange={(open) => scrollActiveIntoView(open, 'year')}>
              <GlassDropdownMenuTrigger
                disabled={disabled || activeYear === null}
                aria-label={copy.selectYear}
                className={`${HEADER_TRIGGER} tabular-nums`}
              >
                {parsedMonth ? <GlassSwap>{String(parsedMonth.year)}</GlassSwap> : '\u00A0'}
              </GlassDropdownMenuTrigger>
              <GlassDropdownMenuContent align="start" data-glass-cal-menu="year" onScrollCapture={onMenuScroll} className={`${HEADER_MENU} min-w-28`}>
                {yearOptions.map((y) => (
                  <GlassDropdownMenuItem
                    key={y}
                    data-active={y === activeYear ? '' : undefined}
                    aria-current={y === activeYear ? 'true' : undefined}
                    onSelect={() => activeMonthNum !== null && selectMonthYear(y, activeMonthNum)}
                    className={`${HEADER_ITEM} tabular-nums`}
                  >
                    <span>{y}</span>
                    {y === activeYear && <CheckIcon />}
                  </GlassDropdownMenuItem>
                ))}
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>
          </div>

          <div className="ms-auto flex shrink-0 items-center gap-0.5">
            {expandable && (
              <button
                type="button"
                onClick={toggleView}
                disabled={disabled}
                aria-expanded={view === 'month'}
                aria-label={view === 'month' ? copy.collapse : copy.expand}
                className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-neutral-500 transition-[background-color,color,transform,box-shadow] duration-150 hover:bg-black/[0.05] hover:text-neutral-900 hover:ring-1 hover:ring-inset hover:ring-black/8 active:scale-95 disabled:pointer-events-none disabled:opacity-40 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] dark:text-neutral-400 dark:hover:bg-white/[0.1] dark:hover:text-white dark:hover:ring-white/18"
              >
                <ChevronDown flipped={view === 'month'} />
              </button>
            )}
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

        {/* Grid + 2D WebGL2 magnifying glass lens (GlassTabs-style selection travel & drag) */}
        <div data-glass-cal-grid="" className="relative isolate">
          <CalendarLens value={selected} month={month ?? visibleMonth} view={view} disabled={disabled} />
          <CalendarGrid className="relative z-10 block w-full border-collapse">
            {(gridState) => (
              <CalendarGridBody
                gridState={gridState}
                view={view}
                selected={selected}
                anchorDate={anchorDate}
                fallbackToday={clientToday}
                indicators={indicators}
                quick={quick}
                hostRef={hostRef}
                onWeekStepReady={handleWeekStepReady}
                onGridMonth={handleGridMonth}
              />
            )}
          </CalendarGrid>
        </div>
      </Calendar>
    </div>
  )
}

export default GlassCalendar
