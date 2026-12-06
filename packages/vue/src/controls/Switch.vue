<script setup lang="ts">
// Switch — a glass knob that swells into a clear lens as it crosses the track. Vue port of
// upstream controls/Switch.tsx; drawn by the upstream controls renderer (verbatim). UI SDK's
// switch behaviour is rebuilt on a native <button role="switch">: Space/Enter and label clicks
// toggle, `aria-checked` follows, and with `name` a hidden input submits "on" while checked.
// The server (and a page without WebGL2) shows a plain CSS track and knob instead of the glass.
import { computed, useId, watch } from 'vue'

import { useGlassCanvas } from '../core/useGlassCanvas'
import { focusRing, useSyncedState, type Theme } from '../core/shared'
import { PRESS, drawTrack, pressedLens, saturate, scaleOptics, sliderOptics, stepControlSpring as stepSpring, type ControlSpring as Spring } from '../core/upstream'

const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    label?: string
    description?: string
    theme?: Theme
    /** Colour of the track while on: a hex, rgb() or named colour, not a CSS variable. */
    color?: string
    size?: 'sm' | 'md' | 'lg'
    labelSide?: 'left' | 'right'
    disabled?: boolean
    /** Submits with the form around it under this name while on. */
    name?: string
    lensScale?: number
    refraction?: number
    knobBounce?: number
  }>(),
  { modelValue: false, label: 'Notifications', size: 'md', labelSide: 'right', disabled: false, lensScale: 1.55, refraction: 26, knobBounce: 0.3 },
)
const emit = defineEmits<{ 'update:modelValue': [checked: boolean]; change: [checked: boolean] }>()

// Design units: a 60-unit-tall track with a 51-unit frosted knob (iOS proportions).
const TRACK = { w: 137, h: 60 }
const KNOB = { w: 81, h: 51 }
const PAD = (TRACK.h - KNOB.h) / 2
const MARGIN = { x: 60, top: 50, bottom: 130 }
const heights = { sm: 22, md: 28, lg: 36 }
/** A flick: let go while the knob still moves at least `speed` px per ms (over the last `window` ms). */
const FLICK = { speed: 0.11, window: 80 }

const id = useId()
const [on, setOn] = useSyncedState(
  () => props.modelValue,
  (v) => {
    emit('update:modelValue', v)
    emit('change', v)
  },
)
const unit = computed(() => heights[props.size] / TRACK.h)
const w = computed(() => TRACK.w * unit.value)
const h = computed(() => TRACK.h * unit.value)
const travel = TRACK.w - KNOB.w - PAD * 2

const sim = {
  pos: { x: on.value ? 1 : 0, v: 0 } as Spring,
  press: { x: 0, v: 0 } as Spring,
  pressed: false,
  dragPos: null as number | null,
}
let drag: { id: number; startX: number; startPos: number; moved: boolean; trail: { x: number; t: number }[] } | null = null
let pointerToggled = false

const { canvasRef, ready, invalidate } = useGlassCanvas(() => {
  const u = unit.value
  return {
    width: (TRACK.w + MARGIN.x * 2) * u,
    height: (TRACK.h + MARGIN.top + MARGIN.bottom) * u,
    unit: u,
    cursorLight: true,
    step(dt, reduced) {
      const s = sim
      const target = s.dragPos ?? (on.value ? 1 : 0)
      if (reduced) {
        s.pos = { x: target, v: 0 }
        s.press = { x: s.pressed ? 1 : 0, v: 0 }
        return false
      }
      // The knob swells into the clear lens while it crosses the track, then settles.
      const travelling = s.dragPos === null && Math.abs(s.pos.x - target) > 0.08
      const a = s.dragPos !== null ? stepSpring(s.pos, target, 40, 1, dt) : stepSpring(s.pos, target, 15, 1 - props.knobBounce, dt)
      const b = stepSpring(s.press, s.pressed || travelling ? 1 : 0, PRESS.omega, PRESS.zeta, dt)
      return a || b
    },
    draw(bg, _fg, tokens) {
      const s = sim
      drawTrack(bg, {
        x: MARGIN.x * u,
        y: (MARGIN.top + TRACK.h / 2) * u,
        length: w.value,
        height: h.value,
        fillEnd: (MARGIN.x + TRACK.w) * u,
        track: tokens.track,
        accent: props.color ?? tokens.accent,
        fillOpacity: saturate(s.pos.x),
      })
      const k = (KNOB.h * props.lensScale) / 120
      const o = { ...scaleOptics(sliderOptics, k), refraction: props.refraction, cornerRadius: 999 }
      const lens = pressedLens(s.press.x, KNOB, { w: KNOB.w * props.lensScale, h: KNOB.h * props.lensScale }, 1, o)
      return {
        ...lens,
        x: MARGIN.x + PAD + KNOB.w / 2 + s.pos.x * travel,
        y: MARGIN.top + TRACK.h / 2,
        stretchX: 1,
        stretchY: 1,
        shiftX: 0,
        // The resting knob stays a white pill in both themes.
        frostCenter: '#ffffff',
        frostEdge: '#e9ebef',
      }
    },
  }
})
watch([on, () => ({ ...props })], invalidate)

const localX = (e: PointerEvent) => e.clientX - (e.currentTarget as HTMLElement).getBoundingClientRect().left
function onPointerDown(e: PointerEvent) {
  if (props.disabled || e.button !== 0 || drag) return
  ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
  sim.pressed = true
  drag = { id: e.pointerId, startX: localX(e), startPos: on.value ? 1 : 0, moved: false, trail: [{ x: localX(e), t: e.timeStamp }] }
  invalidate()
}
function onPointerMove(e: PointerEvent) {
  const d = drag
  if (!d || e.pointerId !== d.id) return
  d.trail.push({ x: localX(e), t: e.timeStamp })
  while (d.trail.length > 2 && e.timeStamp - d.trail[0].t > FLICK.window) d.trail.shift()
  const dx = localX(e) - d.startX
  if (!d.moved && Math.abs(dx) < 3) return
  d.moved = true
  sim.dragPos = saturate(d.startPos + dx / (travel * unit.value))
  invalidate()
}
function onPointerUp(e: PointerEvent) {
  const d = drag
  if (d && e.pointerId !== d.id) return
  drag = null
  sim.pressed = false
  invalidate()
  if (!d) return
  // Taken by the browser (a scroll, a system gesture): nothing is toggled.
  if (e.type === 'pointercancel') {
    sim.dragPos = null
    return
  }
  const first = d.trail[0]
  const span = e.timeStamp - first.t
  const speed = span > 0 && span <= FLICK.window * 2 ? (localX(e) - first.x) / span : 0
  const next = !d.moved ? !on.value : Math.abs(speed) >= FLICK.speed ? speed > 0 : (sim.dragPos ?? 0) > 0.5
  sim.dragPos = null
  // Pointer presses toggle on pointerup; the click that follows is swallowed. (Cleared on the next
  // task in case no click follows: a drag released outside the switch.)
  pointerToggled = true
  setTimeout(() => (pointerToggled = false), 0)
  setOn(next)
}
// Keyboard (Space, Enter) and label clicks arrive here.
function onClick() {
  if (pointerToggled) {
    pointerToggled = false
    return
  }
  if (!props.disabled) setOn(!on.value)
}

const knob = computed(() => ({ w: KNOB.w * unit.value, h: KNOB.h * unit.value, pad: PAD * unit.value, travel: travel * unit.value }))
</script>

<template>
  <component
    :is="label ? 'div' : 'span'"
    :data-theme="theme"
    :class="label ? ['inline-flex items-center gap-3', labelSide === 'left' ? 'flex-row-reverse' : ''] : 'inline-flex'"
  >
    <button
      :id="id"
      type="button"
      role="switch"
      :aria-checked="on ? 'true' : 'false'"
      :disabled="disabled"
      :data-state="on ? 'checked' : 'unchecked'"
      :class="`relative shrink-0 cursor-pointer touch-none rounded-full disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`"
      :style="{ width: `${w}px`, height: `${h}px` }"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @click="onClick"
    >
      <!-- The plain CSS switch: what the server renders, and what stays without WebGL2. -->
      <span
        v-if="!ready"
        data-glass-fallback=""
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 rounded-full transition-colors"
        :class="on ? '' : 'bg-[#c6c5c9] dark:bg-[#34353b]'"
        :style="on ? { background: color ?? '#3291FF' } : undefined"
      >
        <span
          class="absolute rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)] transition-transform"
          :style="{ left: `${knob.pad}px`, top: `${knob.pad}px`, width: `${knob.w}px`, height: `${knob.h}px`, transform: `translateX(${on ? knob.travel : 0}px)` }"
        />
      </span>
      <canvas
        ref="canvasRef"
        aria-hidden="true"
        class="pointer-events-none absolute"
        :style="{
          left: `${-MARGIN.x * unit}px`,
          top: `${-MARGIN.top * unit}px`,
          width: `${(TRACK.w + MARGIN.x * 2) * unit}px`,
          height: `${(TRACK.h + MARGIN.top + MARGIN.bottom) * unit}px`,
        }"
      />
    </button>
    <input v-if="name && on" type="hidden" :name="name" value="on" />
    <label v-if="label" :for="id" class="relative flex cursor-pointer flex-col select-none">
      <span class="text-[13px] font-medium text-neutral-900 dark:text-white">{{ label }}</span>
      <span v-if="description" class="text-[12px] text-neutral-500">{{ description }}</span>
    </label>
  </component>
</template>
