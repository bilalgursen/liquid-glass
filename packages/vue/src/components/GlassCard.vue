<script setup lang="ts">
// GlassCard — a card made of liquid glass. Your content sits on it; its face frosts and tints
// whatever lies behind, and its rim pulls it towards the centre. It stays still under the pointer.
//
//   <GlassCard class="w-64 p-5">…</GlassCard>                                  frosted glass
//   <GlassCard live class="size-44 p-4">…</GlassCard>                          something moves behind it
//   <GlassCard :blur="0" :tint="0.3" class="w-64 p-5">…</GlassCard>            clearer glass
//   <GlassCard material="tinted" class="bg-sky-500 p-5 text-white">…</GlassCard>
//
// Vue port of upstream glass-card.tsx (optics, shadow and fallback copied as they are).
import { computed, normalizeClass, useAttrs } from 'vue'

import type { GlassMaterial, GlassOptics } from '../core/glass-layer-core.generated'
import GlassLayer from './GlassLayer.vue'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    /** Glass look. Default `clear`: frosts and bends what is behind. `tinted` takes the card's own background colour. */
    material?: GlassMaterial
    /** Clear glass: how much tint covers the backdrop (0–1). Default 0.85 white on a light page, 0.62 dark grey on a dark one. */
    tint?: number
    /** Clear glass: how much the backdrop is frosted, in px like CSS `blur()` (default 3). */
    blur?: number
    /** Repaint the backdrop every frame, for content that moves behind the card. */
    live?: boolean
    /** Fine-tuning of the glass, merged over the card's own. */
    optics?: GlassOptics
  }>(),
  { material: 'clear', blur: 3, live: false },
)

const CARD_OPTICS: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#000000',
  borderAlpha: 0,
  borderWidth: 0.95,
  outlineColor: '#000000',
  outlineAlpha: 0,
  outlineWidth: 0.1,
  frostMix: 1,
  frostEdge: 1,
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
const SHADOW = '0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)'
const TINT = 0.85
const DARK = { tintColor: '#282828', tint: 0.62, borderColor: '#ffffff', borderAlpha: 0.45, outlineColor: '#000000', outlineAlpha: 0.17 }
const fallback: Record<GlassMaterial, string> = {
  clear:
    'border border-transparent bg-white/(--glass-card-tint) text-neutral-900 backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/(--glass-card-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900',
  tinted: '',
}

const attrs = useAttrs()
const own = computed(() => normalizeClass(attrs.class))
const rest = computed(() => {
  const { class: _c, style: _s, ...others } = attrs
  return others
})
const corners = computed(() => (/(^|\s)!?rounded-/.test(own.value) ? '' : 'rounded-[28px]'))
const look = computed(() => ({
  '--glass-card-tint': `${Math.min(1, Math.max(0, props.tint ?? TINT)) * 100}%`,
  '--glass-card-tint-dark': `${Math.min(1, Math.max(0, props.tint ?? DARK.tint)) * 100}%`,
  '--glass-card-blur': `${Math.max(0, props.blur)}px`,
}))
const glass = computed<GlassOptics>(() => ({
  ...CARD_OPTICS,
  ...props.optics,
  dark: {
    tintColor: DARK.tintColor,
    tint: props.tint ?? DARK.tint,
    borderColor: props.optics?.borderColor ?? DARK.borderColor,
    borderAlpha: props.optics?.borderAlpha ?? DARK.borderAlpha,
    outlineColor: props.optics?.outlineColor ?? DARK.outlineColor,
    outlineAlpha: props.optics?.outlineAlpha ?? DARK.outlineAlpha,
    ...props.optics?.dark,
  },
}))
</script>

<template>
  <div data-glass-host="" v-bind="rest" :class="`${corners} ${fallback[material]} ${own}`" :style="[look, attrs.style as any]">
    <GlassLayer :material="material" :tint="tint ?? TINT" :blur="blur" :live="live" :swell="false" :optics="glass" />
    <!-- The drop shadow, under the glass: an outer box-shadow never paints inside its own box. -->
    <span aria-hidden="true" class="pointer-events-none absolute inset-0 rounded-[inherit]" :style="{ zIndex: -2, boxShadow: SHADOW }" />
    <slot />
  </div>
</template>
