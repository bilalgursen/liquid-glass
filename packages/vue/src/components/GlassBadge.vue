<script setup lang="ts">
// GlassBadge — a small tinted glass drop with text flowing through it ("New ▪ New ▪ …"). The text
// is drawn beneath the glass, so the rim bends the letters as they pass. Colour: the badge's own
// CSS background (default blue) and text colour; hovering its positioned parent speeds the flow up.
//
//   <div class="relative"><Card /><GlassBadge class="absolute -top-2 -right-2">New</GlassBadge></div>
//
// Vue shell around upstream GlassBadge: the glass is `mountGlassBadge`, generated from
// glass-badge.tsx. The server renders the CSS marquee fallback (upstream's own).
import { computed, onBeforeUnmount, onMounted, shallowRef, useSlots, watch } from 'vue'

import { mountGlassBadge } from '../core/glass-badge-core.generated'
import { ensureGlassStyles } from '../core/styles'
import { flatten } from './GlassSwap'

const props = withDefaults(
  defineProps<{
    /** The text (or put it in the default slot, as plain text). */
    text?: string
    /** Separator colour (CSS). Default: the text colour. */
    dotColor?: string
    /** Loops per second at rest. */
    speed?: number
    /** Opacity of the tint over the backdrop (0–1). */
    tint?: number
  }>(),
  { speed: 0.4, tint: 0.82 },
)
const slots = useSlots()
const label = computed(() => props.text ?? flatten(slots.default?.()).map((n) => (typeof n.children === 'string' ? n.children : '')).join('').trim())

const canvas = shallowRef<HTMLCanvasElement | null>(null)
let teardown: (() => void) | undefined
const mount = () => {
  teardown?.()
  teardown = mountGlassBadge({ canvasRef: { current: canvas.value }, children: label.value, dotColor: props.dotColor, speed: props.speed, tint: props.tint })
}
onMounted(() => {
  ensureGlassStyles()
  mount()
})
onBeforeUnmount(() => teardown?.())
watch(() => [label.value, props.dotColor, props.speed, props.tint], mount)
</script>

<template>
  <span
    data-glass-host=""
    class="pointer-events-none inline-flex h-[22px] w-16 items-center overflow-visible rounded-full bg-[#3291FF] text-xs leading-none font-semibold tracking-[-0.01em] [:where(&)]:text-white"
  >
    <canvas ref="canvas" aria-hidden="true" style="position: absolute; max-width: none; pointer-events: none; width: 0; height: 0" />
    <span class="sr-only">{{ label }}</span>
    <!-- CSS fallback until the glass draws (and without WebGL2). -->
    <span
      aria-hidden="true"
      data-glass-fallback=""
      class="flex w-full overflow-hidden rounded-full [mask-image:linear-gradient(to_right,transparent,#000_18%,#000_82%,transparent)] motion-reduce:hidden"
    >
      <span data-glass-marquee="" class="flex w-max shrink-0 items-center">
        <span v-for="i in 4" :key="i" class="flex items-center">
          <span class="px-1">{{ label }}</span>
          <span class="size-1" :style="{ background: dotColor ?? 'currentColor' }" />
        </span>
      </span>
    </span>
    <span aria-hidden="true" data-glass-fallback="" class="hidden w-full text-center motion-reduce:block">{{ label }}</span>
  </span>
</template>
