<script setup lang="ts">
// GlassLens — the sliding glass lens of a segmented control / tab bar. Put it first in a container
// marked `data-glass-host` whose options carry role="radio" or role="tab"; the selected option holds
// a flat highlight marked `data-glass-highlight` (its background is the lens colour, its corners the
// lens's). Vue shell around upstream GlassLens: the lens is `mountGlassLens`, generated from
// glass-lens.tsx. While it moves the container carries data-glass-moving / data-glass-traveling.
import { nextTick, onBeforeUnmount, onMounted, shallowRef, watch } from 'vue'

import { mountGlassLens } from '../core/glass-lens-core.generated'
import { ensureGlassStyles } from '../core/styles'

const props = withDefaults(
  defineProps<{
    /** The selected value (any change slides the lens). `null` = nothing selected. */
    value: string | number | null
    disabled?: boolean
  }>(),
  { disabled: false },
)

const canvas = shallowRef<HTMLCanvasElement | null>(null)
const syncRef = { current: null as ((slide: boolean) => void) | null }
let teardown: (() => void) | undefined
const mount = () => {
  teardown?.()
  teardown = mountGlassLens({ canvasRef: { current: canvas.value }, disabled: props.disabled, syncRef })
}
onMounted(() => {
  ensureGlassStyles()
  mount()
  // (Upstream's value effect also runs once on mount.)
  syncRef.current?.(true)
})
onBeforeUnmount(() => teardown?.())
watch(() => props.disabled, mount)
// After the DOM has the new selection's highlight (React runs its effect after commit).
watch(
  () => props.value,
  () => nextTick(() => syncRef.current?.(true)),
  { flush: 'post' },
)
</script>

<template>
  <canvas ref="canvas" aria-hidden="true" style="position: absolute; z-index: 30; max-width: none; pointer-events: none; width: 0; height: 0" />
</template>
