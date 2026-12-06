<script setup lang="ts">
// Checkbox — a glass cap over a recessed box whose tick draws in beneath it. Vue port of upstream
// controls/Checkbox.tsx (useGlassCap inlined), drawn by the upstream controls renderer (verbatim).
// UI SDK's checkbox behaviour is rebuilt on a native <button role="checkbox">: Space and label
// clicks toggle, `aria-checked` follows, and with `name` a hidden input submits "on" while checked.
import { computed, useId, watch } from 'vue'

import { useGlassCanvas } from '../core/useGlassCanvas'
import { focusRing, useSyncedState, type Theme } from '../core/shared'
import { PRESS, pressedLens, roundRect, saturate, scaleOptics, sliderOptics, stepControlSpring as stepSpring, type ControlSpring as Spring } from '../core/upstream'

const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    label?: string
    description?: string
    theme?: Theme
    /** Colour of the box while checked: a hex, rgb() or named colour, not a CSS variable. */
    color?: string
    shape?: 'rounded' | 'circle'
    size?: 'sm' | 'md' | 'lg'
    disabled?: boolean
    /** Submits with the form around it under this name while checked. */
    name?: string
    /** Lens swell while pressed. */
    swell?: number
  }>(),
  { modelValue: true, label: 'Remember this device', shape: 'rounded', size: 'md', disabled: false, swell: 1.18 },
)
const emit = defineEmits<{ 'update:modelValue': [checked: boolean]; change: [checked: boolean] }>()

const boxSizes = { sm: 18, md: 22, lg: 28 }
// A 100-unit glass cap over a recessed box.
const BOX = 100
const MARGIN = { x: 40, top: 40, bottom: 120 }
// The cap overhangs the box and bends it at rest too, so the glass always reads as glass.
const CAP = 1.2
const REST_BEND = 0.55

const id = useId()
const [on, setOn] = useSyncedState(
  () => props.modelValue,
  (v) => {
    emit('update:modelValue', v)
    emit('change', v)
  },
)
const box = computed(() => boxSizes[props.size])
const unit = computed(() => box.value / BOX)
const radius = computed(() => (props.shape === 'circle' ? BOX / 2 : 30))
const size = computed(() => ({ width: (BOX + MARGIN.x * 2) * unit.value, height: (BOX + MARGIN.top + MARGIN.bottom) * unit.value }))
let pressed = false
const sim = { fill: { x: on.value ? 1 : 0, v: 0 } as Spring, press: { x: 0, v: 0 } as Spring }

function drawMark(ctx: CanvasRenderingContext2D, progress: number, cx: number, cy: number, b: number) {
  if (progress <= 0.02) return
  // The check stroke draws itself in as the fill arrives.
  const pts = [
    [-0.27, 0.02],
    [-0.08, 0.2],
    [0.29, -0.2],
  ].map(([px, py]) => [cx + px * b, cy + py * b])
  const l1 = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1])
  const l2 = Math.hypot(pts[2][0] - pts[1][0], pts[2][1] - pts[1][1])
  ctx.save()
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = b * 0.13
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.setLineDash([l1 + l2, l1 + l2])
  ctx.lineDashOffset = (l1 + l2) * (1 - progress)
  ctx.beginPath()
  ctx.moveTo(pts[0][0], pts[0][1])
  ctx.lineTo(pts[1][0], pts[1][1])
  ctx.lineTo(pts[2][0], pts[2][1])
  ctx.stroke()
  ctx.restore()
}

const { canvasRef, ready, invalidate } = useGlassCanvas(() => ({
  ...size.value,
  unit: unit.value,
  cursorLight: true,
  step(dt, reduced) {
    const s = sim
    if (reduced) {
      s.fill = { x: on.value ? 1 : 0, v: 0 }
      s.press = { x: pressed ? 1 : 0, v: 0 }
      return false
    }
    const a = stepSpring(s.fill, on.value ? 1 : 0, 18, 1, dt)
    const b = stepSpring(s.press, pressed ? 1 : 0, PRESS.omega, PRESS.zeta, dt)
    return a || b
  },
  draw(bg, _fg, tokens) {
    const s = sim
    const bx = box.value
    const u = unit.value
    const x = MARGIN.x * u
    const y = MARGIN.top * u
    const r = (radius.value / BOX) * bx
    // Recessed box, accent fill, then the mark — all beneath the glass.
    roundRect(bg, x, y, bx, bx, r)
    bg.fillStyle = tokens.well
    bg.fill()
    const p = saturate(s.fill.x)
    if (p > 0) {
      bg.save()
      bg.globalAlpha = p
      roundRect(bg, x, y, bx, bx, r)
      bg.fillStyle = props.color ?? tokens.accent
      bg.fill()
      drawMark(bg, p, x + bx / 2, y + bx / 2, bx)
      bg.restore()
    }
    const scaled = scaleOptics(sliderOptics, (BOX * CAP * props.swell) / 120)
    const o = { ...scaled, restRefraction: scaled.refraction * REST_BEND, cornerRadius: radius.value * CAP * props.swell }
    const lens = pressedLens(s.press.x, { w: BOX * CAP, h: BOX * CAP }, { w: BOX * CAP * props.swell, h: BOX * CAP * props.swell }, 0, o)
    lens.radius = radius.value * (lens.hy / (BOX / 2))
    return { ...lens, x: MARGIN.x + BOX / 2, y: MARGIN.top + BOX / 2, stretchX: 1, stretchY: 1, shiftX: 0 }
  },
}))
watch([on, () => ({ ...props })], invalidate)

const press = (down: boolean) => {
  pressed = down
  invalidate()
}
function onClick() {
  if (!props.disabled) setOn(!on.value)
}
const corner = computed(() => (props.shape === 'circle' ? box.value / 2 : box.value * 0.3))
</script>

<template>
  <div :data-theme="theme" class="inline-flex items-start gap-3">
    <button
      :id="id"
      type="button"
      role="checkbox"
      :aria-checked="on ? 'true' : 'false'"
      :disabled="disabled"
      :data-state="on ? 'checked' : 'unchecked'"
      :class="`relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`"
      :style="{ width: `${box}px`, height: `${box}px`, borderRadius: `${corner}px` }"
      @pointerdown="press(true)"
      @pointerup="press(false)"
      @pointerleave="press(false)"
      @pointercancel="press(false)"
      @keydown.enter.prevent
      @click="onClick"
    >
      <!-- The plain CSS checkbox: what the server renders, and what stays without WebGL2. -->
      <span
        v-if="!ready"
        data-glass-fallback=""
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 flex items-center justify-center border border-black/10 dark:border-white/15"
        :class="on ? 'text-white' : 'bg-black/5 dark:bg-white/5'"
        :style="{ borderRadius: `${corner}px`, background: on ? (color ?? '#3291FF') : undefined }"
      >
        <svg v-if="on" viewBox="0 0 24 24" :width="box * 0.7" :height="box * 0.7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
      </span>
      <canvas
        ref="canvasRef"
        aria-hidden="true"
        class="pointer-events-none absolute"
        :style="{ left: `${-MARGIN.x * unit}px`, top: `${-MARGIN.top * unit}px`, width: `${size.width}px`, height: `${size.height}px` }"
      />
    </button>
    <input v-if="name && on" type="hidden" :name="name" value="on" />
    <label v-if="label" :for="id" class="relative flex cursor-pointer flex-col justify-center select-none" :style="{ minHeight: `${box}px` }">
      <span class="text-[13px] leading-5 font-medium text-neutral-900 dark:text-white">{{ label }}</span>
      <span v-if="description" class="text-[12px] text-neutral-500">{{ description }}</span>
    </label>
  </div>
</template>
