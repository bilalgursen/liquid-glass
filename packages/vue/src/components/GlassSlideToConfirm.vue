<script setup lang="ts">
// GlassSlideToConfirm — a track you slide to the end to confirm an action.
// Vue port of upstream glass-slide-to-confirm.tsx. Pointer drag and a held Space/Enter glide
// the thumb to the end; crossing `threshold` (or a flick) confirms. A promise from `onConfirm`
// stays pending; success and error are announced on a role=status live region.
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import { cx } from '../core/cx'
import GlassLayer from './GlassLayer.vue'

export type GlassSlideState = 'idle' | 'pending' | 'success'
export type GlassSlideSize = 'sm' | 'md' | 'lg' | 'xl'

const props = withDefaults(
  defineProps<{
    onConfirm: () => unknown
    onConfirmError?: (error: unknown) => void
    pendingLabel?: string
    successLabel?: string
    errorLabel?: string
    threshold?: number
    resetAfter?: number
    hint?: boolean
    shimmer?: boolean
    size?: GlassSlideSize
    fillClassName?: string
    fill?: boolean
    disabled?: boolean
    class?: string
  }>(),
  {
    threshold: 0.9,
    resetAfter: 0,
    hint: true,
    shimmer: true,
    size: 'md',
    fillClassName: 'bg-[#3291FF] text-white',
    fill: true,
    disabled: false,
  },
)

const sizes: Record<GlassSlideSize, { host: string; thumb: string; thumbPx: number }> = {
  sm: { host: 'h-10 text-[13px] [&_svg]:size-4', thumb: 'size-8', thumbPx: 32 },
  md: { host: 'h-12 text-sm [&_svg]:size-[18px]', thumb: 'size-10', thumbPx: 40 },
  lg: { host: 'h-14 text-[15px] [&_svg]:size-5', thumb: 'size-12', thumbPx: 48 },
  xl: { host: 'h-24 text-[20px] [&_svg]:size-8', thumb: 'size-[88px]', thumbPx: 88 },
}

const FLICK = { speed: 0.6, from: 0.5, window: 80 }
const HOLD_SECONDS = 0.9
const HINT_EVERY = 4200

const state = ref<GlassSlideState>('idle')
const error = ref(false)
const x = ref(0)
const dragging = ref(false)
const host = ref<HTMLElement | null>(null)
const max = ref(1)
const samples: { t: number; x: number }[] = []
let resetTimer: number | undefined
let hintTimer: number | undefined
let holdRaf = 0
let touched = false

const s = computed(() => sizes[props.size])
const progress = computed(() => (max.value > 0 ? Math.max(0, Math.min(1, x.value / max.value)) : 0))
const label = computed(() => {
  if (state.value === 'pending') return props.pendingLabel ?? ''
  if (state.value === 'success') return props.successLabel ?? ''
  if (error.value) return props.errorLabel ?? ''
  return ''
})
const announced = computed(() => label.value)

function measure() {
  const el = host.value
  if (!el) return
  max.value = Math.max(1, el.clientWidth - s.value.thumbPx - 8)
}

function setX(next: number) {
  x.value = Math.max(0, Math.min(max.value * 1.08, next))
}

async function confirm() {
  if (state.value !== 'idle' || props.disabled) return
  x.value = max.value
  state.value = 'pending'
  error.value = false
  try {
    const result = props.onConfirm()
    if (result && typeof (result as Promise<unknown>).then === 'function') await result
    state.value = 'success'
    if (props.resetAfter > 0) {
      resetTimer = window.setTimeout(reset, props.resetAfter)
    }
  } catch (err) {
    error.value = true
    state.value = 'idle'
    props.onConfirmError?.(err)
    springHome()
  }
}

function reset() {
  state.value = 'idle'
  error.value = false
  springHome()
}

let homeRaf = 0
function springHome() {
  cancelAnimationFrame(homeRaf)
  const tick = () => {
    x.value += (0 - x.value) * 0.22
    if (Math.abs(x.value) < 0.5) {
      x.value = 0
      return
    }
    homeRaf = requestAnimationFrame(tick)
  }
  homeRaf = requestAnimationFrame(tick)
}

function maybeConfirm(release: boolean, vx: number) {
  if (progress.value >= props.threshold || (!release && progress.value >= 0.99)) {
    void confirm()
    return
  }
  if (release && vx >= FLICK.speed && progress.value >= FLICK.from) {
    void confirm()
    return
  }
  springHome()
}

function onPointerDown(event: PointerEvent) {
  if (props.disabled || state.value !== 'idle') return
  touched = true
  dragging.value = true
  measure()
  samples.length = 0
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  samples.push({ t: event.timeStamp, x: x.value })
}

function onPointerMove(event: PointerEvent) {
  if (!dragging.value) return
  setX(x.value + event.movementX)
  samples.push({ t: event.timeStamp, x: x.value })
  while (samples.length && event.timeStamp - samples[0]!.t > FLICK.window) samples.shift()
}

function velocity() {
  if (samples.length < 2) return 0
  const a = samples[0]!
  const b = samples[samples.length - 1]!
  const dt = b.t - a.t
  return dt > 0 ? (b.x - a.x) / dt : 0
}

function onPointerUp() {
  if (!dragging.value) return
  dragging.value = false
  maybeConfirm(true, velocity())
}

function onKeyDown(event: KeyboardEvent) {
  if (props.disabled || state.value !== 'idle') return
  if (event.key !== ' ' && event.key !== 'Enter') return
  event.preventDefault()
  if (holdRaf) return
  touched = true
  measure()
  const start = performance.now()
  const from = x.value
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / (HOLD_SECONDS * 1000))
    setX(from + (max.value - from) * t)
    if (t >= 1) {
      holdRaf = 0
      void confirm()
      return
    }
    holdRaf = requestAnimationFrame(tick)
  }
  holdRaf = requestAnimationFrame(tick)
}

function onKeyUp(event: KeyboardEvent) {
  if (event.key !== ' ' && event.key !== 'Enter') return
  if (holdRaf) {
    cancelAnimationFrame(holdRaf)
    holdRaf = 0
    maybeConfirm(true, 0)
  }
}

onMounted(() => {
  measure()
  if (props.hint) {
    hintTimer = window.setInterval(() => {
      if (touched || dragging.value || state.value !== 'idle' || props.disabled) return
      x.value = Math.min(max.value * 0.18, 24)
      setTimeout(() => {
        if (!dragging.value && state.value === 'idle') springHome()
      }, 280)
    }, HINT_EVERY)
  }
})
onBeforeUnmount(() => {
  if (resetTimer) window.clearTimeout(resetTimer)
  if (hintTimer) window.clearInterval(hintTimer)
  cancelAnimationFrame(holdRaf)
  cancelAnimationFrame(homeRaf)
})

const instruction = computed(() => (error.value && props.errorLabel ? props.errorLabel : undefined))
</script>

<template>
  <div
    ref="host"
    role="slider"
    :aria-label="instruction ?? 'Slide to confirm'"
    :aria-valuemin="0"
    :aria-valuemax="100"
    :aria-valuenow="Math.round(progress * 100)"
    :aria-disabled="disabled || state !== 'idle' ? 'true' : undefined"
    :aria-busy="state === 'pending' ? 'true' : undefined"
    tabindex="0"
    :data-state="state"
    data-glass-host=""
    :class="cx('relative isolate flex w-full max-w-md touch-none items-center overflow-visible rounded-full border border-black/10 bg-black/5 select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 dark:border-white/15 dark:bg-white/10', s.host, props.class)"
    @keydown="onKeyDown"
    @keyup="onKeyUp"
  >
    <div
      v-if="fill"
      aria-hidden="true"
      :class="cx('absolute inset-y-1 left-1 overflow-hidden rounded-full', fillClassName)"
      :style="{ width: `${Math.max(s.thumbPx, x + s.thumbPx)}px` }"
    />
    <span
      class="pointer-events-none absolute inset-0 flex items-center justify-center px-16 text-center font-medium"
      :class="shimmer && state === 'idle' ? 'opacity-50' : 'opacity-80'"
    >
      <slot v-if="state === 'idle' && !error" />
      <span v-else-if="label">{{ label }}</span>
      <slot v-else />
    </span>
    <span class="sr-only" role="status">{{ announced }}</span>
    <button
      type="button"
      class="absolute top-1/2 left-1 z-10 flex -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-neutral-900 shadow-sm dark:border-white/15 dark:bg-white/20 dark:text-white"
      :class="s.thumb"
      :disabled="disabled || state !== 'idle'"
      tabindex="-1"
      data-glass-host=""
      :style="{ transform: `translate(${x}px, -50%)` }"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
    >
      <GlassLayer material="clear" :swell="false" />
      <svg v-if="state === 'idle'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="relative">
        <path d="M9.5 5.5 16 12l-6.5 6.5" />
      </svg>
      <svg v-else-if="state === 'pending'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="relative animate-spin" data-glass-spin="">
        <path d="M21 12a9 9 0 1 1-6.22-8.56" />
      </svg>
      <svg v-else aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="relative">
        <path d="M4.5 12.75 10.5 18.75 19.5 5.25" />
      </svg>
    </button>
  </div>
</template>
