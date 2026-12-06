<script setup lang="ts">
// RangeSlider — a white pill thumb that turns to clear glass while held. Vue port of upstream
// controls/RangeSlider.tsx, drawn by the upstream controls renderer (verbatim). UI SDK's slider
// behaviour is rebuilt on a native, visually hidden <input type="range">: arrow keys, Home/End,
// PageUp/PageDown (a tenth of the range), the label, screen-reader gestures and form submission
// (`name`) all come from it. The drag is the glass's own, as upstream.
import { computed, useId, watch } from 'vue'

import { useGlassCanvas } from '../core/useGlassCanvas'
import { useElementSize, useSyncedState, type Theme } from '../core/shared'
import { PRESS, drawTrack, pressedLens, saturate, sliderOptics, stepControlSpring as stepSpring, type ControlSpring as Spring } from '../core/upstream'
import Icon from './Icon.vue'
import type { IconName } from './icons'

const props = withDefaults(
  defineProps<{
    modelValue?: number
    min?: number
    max?: number
    step?: number
    label?: string
    /** Submits the value with the form around it under this name. */
    name?: string
    theme?: Theme
    /** Colour of the filled part of the track: a hex, rgb() or named colour, not a CSS variable. */
    color?: string
    size?: 'sm' | 'md' | 'lg' | 'xl'
    startIcon?: IconName | 'none'
    endIcon?: IconName | 'none'
    showValue?: boolean
    disabled?: boolean
    /** At rest: 1 (default) = a flat white pill, 0 = clear glass. Held, it is always clear glass. */
    restFrost?: number
    refraction?: number
    dispersion?: number
    rimIntensity?: number
    magnification?: number
    motionStretch?: number
    motionSmoothing?: number
    pressSpeed?: number
    pressBounce?: number
  }>(),
  {
    modelValue: 50,
    min: 0,
    max: 100,
    step: 1,
    label: 'Volume',
    size: 'md',
    startIcon: 'none',
    endIcon: 'none',
    showValue: true,
    disabled: false,
    restFrost: 1,
    refraction: 37,
    dispersion: 0.12,
    rimIntensity: 0.55,
    magnification: 0,
    motionStretch: 3,
    motionSmoothing: 30,
    pressSpeed: PRESS.omega,
    pressBounce: 1 - PRESS.zeta,
  },
)
const emit = defineEmits<{ 'update:modelValue': [value: number]; change: [value: number] }>()

// The hero slider's design units (params.ts / engine.ts).
const TRACK = 32
const LENS = { w: 245, h: 120 }
const REST = { w: 132, h: 68 }
const PRESS_LEAD = 22
const MARGIN = { x: 80, top: 80, bottom: 220 }
const trackHeights = { sm: 8, md: 12, lg: 18, xl: 26 }

const id = useId()
const [current, setCurrent] = useSyncedState(
  () => props.modelValue,
  (v) => {
    emit('update:modelValue', v)
    emit('change', v)
  },
)
const [areaRef, areaSize] = useElementSize<HTMLDivElement>()
const areaW = computed(() => areaSize.value.width)
const unit = computed(() => trackHeights[props.size] / TRACK)
const length = computed(() => Math.max(areaW.value / unit.value, 1))
const areaH = computed(() => REST.h * unit.value + 8)
const fraction = computed(() => (props.max > props.min ? saturate((current.value - props.min) / (props.max - props.min)) : 0))
const iconSize = computed(() => Math.max(14, trackHeights[props.size] + 4))

const sim = { value: { x: fraction.value, v: 0 } as Spring, press: { x: 0, v: 0 } as Spring, stretch: 0, pressed: false }
let drag: { id: number; startX: number; startFraction: number; before: number; moved: boolean } | null = null
const optics = () => ({ ...sliderOptics, refraction: props.refraction, dispersion: props.dispersion, rimIntensity: props.rimIntensity, magnification: props.magnification })

const glassCenter = () => {
  const s = sim
  const lens = pressedLens(s.press.x, REST, LENS, props.restFrost, optics())
  const pc = saturate(s.press.x)
  const inset = lens.hx * (1 - 0.44 * pc)
  return { lens, x: Math.min(length.value - inset, Math.max(inset, s.value.x * length.value - PRESS_LEAD * pc)) }
}

const { canvasRef, ready, invalidate } = useGlassCanvas(() => {
  const u = unit.value
  return {
    width: areaW.value + MARGIN.x * 2 * u,
    height: (MARGIN.top + MARGIN.bottom) * u,
    unit: u,
    cursorLight: true,
    step(dt, reduced) {
      const s = sim
      const pressTarget = s.pressed ? 1 : 0
      if (reduced) {
        s.value = { x: fraction.value, v: 0 }
        s.press = { x: pressTarget, v: 0 }
        s.stretch = 0
        return false
      }
      const moving = stepSpring(s.value, fraction.value, Math.max(props.motionSmoothing, 0.01), 1, dt)
      // Velocity-driven squash & stretch
      const speed = s.value.v * length.value
      const stretch = Math.max(-0.04, Math.min(0.04, speed * 3e-5 * props.motionStretch))
      s.stretch += (stretch - s.stretch) * Math.min(1, dt * 18)
      const zeta = Math.min(1, Math.max(0.05, 1 - props.pressBounce))
      const pressing = stepSpring(s.press, pressTarget, Math.max(props.pressSpeed, 0.01), zeta, dt)
      return moving || pressing || Math.abs(s.stretch) > 1e-4
    },
    draw(bg, _fg, tokens) {
      const s = sim
      drawTrack(bg, {
        x: MARGIN.x * u,
        y: MARGIN.top * u,
        length: areaW.value,
        height: TRACK * u,
        fillEnd: (MARGIN.x + s.value.x * length.value) * u,
        track: tokens.track,
        accent: props.color ?? tokens.accent,
      })
      const { lens, x } = glassCenter()
      return {
        ...lens,
        x: MARGIN.x + x,
        y: MARGIN.top,
        stretchX: 1 + Math.abs(s.stretch),
        stretchY: 1 - Math.abs(s.stretch) * 0.45,
        shiftX: s.stretch * -60,
        // The resting thumb is a white pill in both themes; it turns to glass only while held.
        frostCenter: '#ffffff',
        frostEdge: '#e9ebef',
      }
    },
  }
})
watch([current, areaW, () => ({ ...props })], invalidate)

const setFraction = (f: number) => {
  const raw = props.min + saturate(f) * (props.max - props.min)
  setCurrent(Math.min(props.max, Math.max(props.min, Math.round(raw / props.step) * props.step)))
}
const localX = (e: PointerEvent) => e.clientX - (e.currentTarget as HTMLElement).getBoundingClientRect().left

function onPointerDown(e: PointerEvent) {
  if (props.disabled || e.button !== 0 || drag) return
  ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
  sim.pressed = true
  const x = localX(e)
  const { lens, x: gx } = glassCenter()
  let start = fraction.value
  // Clicked the track rather than the glass: jump there, then drag relative to it.
  if (Math.abs(x / unit.value - gx) > lens.hx + 8) {
    start = x / areaW.value
    setFraction(start)
  }
  drag = { id: e.pointerId, startX: x, startFraction: start, before: current.value, moved: false }
  e.preventDefault()
  invalidate()
}
function onPointerMove(e: PointerEvent) {
  const d = drag
  if (!d || e.pointerId !== d.id) return
  const dx = localX(e) - d.startX
  if (Math.abs(dx) > 3) d.moved = true
  setFraction(d.startFraction + dx / areaW.value)
}
function onPointerUp(e: PointerEvent) {
  const d = drag
  if (d && e.pointerId !== d.id) return
  // A touch the page took for a scroll leaves the value as it found it.
  if (d && e.type === 'pointercancel' && !d.moved) setCurrent(d.before)
  drag = null
  sim.pressed = false
  invalidate()
}

function onInput(e: Event) {
  setCurrent(Number((e.target as HTMLInputElement).value))
}
// PageUp/PageDown move a tenth of the range (UI SDK's `largeStep`); browsers differ without this.
function onKeydown(e: KeyboardEvent) {
  if (e.key !== 'PageUp' && e.key !== 'PageDown') return
  e.preventDefault()
  const large = (props.max - props.min) / 10
  const next = current.value + (e.key === 'PageUp' ? large : -large)
  setCurrent(Math.min(props.max, Math.max(props.min, Math.round(next / props.step) * props.step)))
}
</script>

<template>
  <div :data-theme="theme" class="flex w-full max-w-md flex-col gap-2" :class="disabled ? 'opacity-40' : ''">
    <div v-if="label || showValue" class="flex items-center justify-between px-1 text-[13px] font-medium">
      <label :for="id" class="text-neutral-900 dark:text-white">{{ label }}</label>
      <span v-if="showValue" class="text-neutral-500 tabular-nums" aria-hidden="true">{{ Math.round(current) }}</span>
    </div>
    <div class="flex items-center gap-4 text-neutral-500">
      <Icon v-if="startIcon !== 'none'" :name="startIcon" :size="iconSize" class="relative z-10" />
      <div
        ref="areaRef"
        class="relative flex-1 cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full select-none active:cursor-grabbing has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[#3291FF]"
        :style="{ height: `${areaH}px` }"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
      >
        <!-- The plain CSS slider: what the server renders, and what stays without WebGL2. -->
        <span v-if="!ready" data-glass-fallback="" aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2">
          <span class="block w-full rounded-full bg-[#c6c5c9] dark:bg-[#34353b]" :style="{ height: `${TRACK * unit}px` }">
            <span class="block h-full rounded-full" :style="{ width: `${fraction * 100}%`, background: color ?? '#3291FF' }" />
          </span>
          <span
            class="absolute top-1/2 rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.25)]"
            :style="{
              width: `${REST.w * unit}px`,
              height: `${REST.h * unit}px`,
              left: `clamp(0px, calc(${fraction * 100}% - ${(REST.w * unit) / 2}px), calc(100% - ${REST.w * unit}px))`,
              transform: 'translateY(-50%)',
            }"
          />
        </span>
        <canvas
          ref="canvasRef"
          aria-hidden="true"
          class="pointer-events-none absolute"
          :style="{
            left: `${-MARGIN.x * unit}px`,
            top: `${areaH / 2 - MARGIN.top * unit}px`,
            width: `${areaW + MARGIN.x * 2 * unit}px`,
            height: `${(MARGIN.top + MARGIN.bottom) * unit}px`,
          }"
        />
        <!-- The input that takes focus, keys and the form; the canvas draws the glass. -->
        <input
          :id="id"
          type="range"
          class="pointer-events-none absolute top-1/2 left-0 m-0 size-px appearance-none opacity-0"
          :min="min"
          :max="max"
          :step="step"
          :value="current"
          :name="name"
          :disabled="disabled"
          :aria-label="label ? undefined : 'Value'"
          @input="onInput"
          @keydown="onKeydown"
        />
      </div>
      <Icon v-if="endIcon !== 'none'" :name="endIcon" :size="iconSize" class="relative z-10" />
    </div>
  </div>
</template>
