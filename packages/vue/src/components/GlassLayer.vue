<script setup lang="ts">
// GlassLayer — turns any positioned element into liquid glass. Put it as the FIRST child of the
// host and mark the host with `data-glass-host`. Vue shell around upstream GlassLayer: the glass
// itself is `mountGlassLayer`, generated from glass-layer.tsx (see scripts/generate-layer-core.mjs).
// The canvas renders on the server too (an empty, zero-size, hidden element), so SSR markup and
// hydration match; the glass only mounts in onMounted, on the client. Until it draws, the host
// keeps its own CSS look (`data-glass-ready` is set on the first glass frame).
import { onBeforeUnmount, onMounted, shallowRef, watch } from 'vue'

import { mountGlassLayer, type GlassDroplet, type GlassMaterial, type GlassOptics } from '../core/glass-layer-core.generated'
import { ensureGlassStyles } from '../core/styles'

const props = withDefaults(
  defineProps<{
    material?: GlassMaterial
    droplet?: GlassDroplet
    tint?: number
    blur?: number
    backdrop?: string
    live?: boolean
    slack?: number | { x?: number; y?: number; fixedWidth?: boolean }
    except?: string
    trigger?: string
    disabled?: boolean
    swell?: boolean
    pulse?: unknown
    pulseHold?: number
    pull?: boolean
    restHeight?: number
    optics?: GlassOptics
  }>(),
  { material: 'clear', droplet: 'none', tint: 0.6, blur: 0, live: false, slack: 0, disabled: false, swell: true, pull: true, pulse: undefined },
)

const canvas = shallowRef<HTMLCanvasElement | null>(null)
// The same `{ current }` boxes the upstream effect closes over.
const canvasRef = { current: null as HTMLCanvasElement | null }
const dropletRef = { current: props.droplet }
const tuneRef = { current: { tint: props.tint, blur: props.blur, optics: props.optics, restHeight: props.restHeight } }
const pokeRef = { current: null as (() => void) | null }
const pulseRef = { current: null as (() => void) | null }
const pulseHoldRef = { current: props.pulseHold }
const nodRef = { current: null as (() => void) | null }

const room = () => {
  const s = props.slack
  return {
    roomX: Math.max(0, typeof s === 'number' ? s : (s.x ?? 0)),
    roomY: Math.max(0, typeof s === 'number' ? s : (s.y ?? 0)),
    fixedWidth: typeof s === 'object' && !!s.fixedWidth,
  }
}

let teardown: (() => void) | undefined
const mount = () => {
  teardown?.()
  canvasRef.current = canvas.value
  teardown = mountGlassLayer({
    canvasRef,
    material: props.material,
    backdrop: props.backdrop,
    live: props.live,
    ...room(),
    except: props.except,
    trigger: props.trigger,
    disabled: props.disabled,
    swell: props.swell,
    pull: props.pull,
    dropletRef,
    tuneRef,
    pokeRef,
    pulseRef,
    pulseHoldRef,
    nodRef,
  })
}

onMounted(() => {
  ensureGlassStyles()
  mount()
})
onBeforeUnmount(() => {
  teardown?.()
  teardown = undefined
})

// What upstream rebuilds the glass for (the effect's dependencies).
watch(
  () => [props.material, props.backdrop, props.live, JSON.stringify(room()), props.except, props.trigger, props.disabled, props.swell, props.pull],
  () => {
    if (teardown !== undefined || canvas.value) mount()
  },
)
// Tint, frost and optics are read on every frame: changing them redraws, never rebuilds.
watch(
  () => [props.droplet, props.tint, props.blur, props.optics, props.restHeight],
  () => {
    tuneRef.current = { tint: props.tint, blur: props.blur, optics: props.optics, restHeight: props.restHeight }
    pokeRef.current?.()
  },
  { deep: true },
)
watch(
  () => props.pulseHold,
  (v) => (pulseHoldRef.current = v),
)
// The droplet splitting off or melting in: the glass swells once, as under a hover.
watch(
  () => props.droplet,
  (droplet, from) => {
    dropletRef.current = droplet
    if (from !== droplet && from !== 'none' && droplet !== 'none') nodRef.current?.()
  },
)
// A pulse plays when the value changes, never for the one the glass was mounted with.
watch(
  () => props.pulse,
  (next, prev) => {
    if (!Object.is(next, prev)) pulseRef.current?.()
  },
)
</script>

<template>
  <canvas ref="canvas" aria-hidden="true" style="position: absolute; z-index: -1; max-width: none; pointer-events: none; width: 0; height: 0" />
</template>
