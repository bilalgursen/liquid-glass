<script setup lang="ts">
// GlassButton — a button made of liquid glass. It swells under the pointer and grows when pressed;
// held and dragged away it follows the pointer, stretched like gel (`:pull="false"` keeps it still).
//
//   <GlassButton>Get started <template #icon><ArrowRight /></template></GlassButton>   clear glass
//   <GlassButton material="tinted" class="bg-blue-500 text-white">Save</GlassButton>
//   <GlassButton :as="NuxtLink" to="/docs">Read the docs</GlassButton>                any element
//
// Vue port of upstream glass-button.tsx. Upstream's `asChild` is `as` here (a tag or a component).
// UI SDK's button behaviour is rebuilt: `onClick` may return a Promise, and the button stays
// pending (no second press, `aria-busy`, `aria-disabled`) until it settles.
import { computed, normalizeClass, ref, useAttrs, type Component } from 'vue'

import type { GlassTempo } from '../core/upstream'
import type { GlassMaterial } from '../core/glass-layer-core.generated'
import GlassLayer from './GlassLayer.vue'
import { GlassSwap } from './GlassSwap'

export type GlassButtonSize = 'sm' | 'md' | 'lg' | 'xl'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    /** Glass look. Default `clear`. */
    material?: GlassMaterial
    size?: GlassButtonSize
    iconPosition?: 'start' | 'end'
    /** Clear glass: how much tint covers the backdrop (0–1). */
    tint?: number
    /** Hold and drag: the button follows the pointer a little way and swings back. Default `true`. */
    pull?: boolean
    /** Render the glass on this element or component (e.g. `'a'`, `NuxtLink`) instead of a `<button>`. */
    as?: string | Component
    /** `quick`: a label that changes comes in over 250 ms instead of about 400. */
    tempo?: GlassTempo
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    /** Return a Promise and the button stays pending until it settles. */
    onClick?: (event: MouseEvent) => unknown
  }>(),
  { material: 'clear', size: 'md', iconPosition: 'end', pull: true, as: 'button', type: 'button', disabled: false },
)

const attrs = useAttrs()
const pending = ref(false)
const isButton = computed(() => props.as === 'button')

const sizes: Record<GlassButtonSize, string> = {
  sm: 'h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5',
  md: 'h-10 gap-2 px-5 text-sm [&_svg]:size-4',
  lg: 'h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]',
  xl: 'h-16 gap-2.5 px-8 text-lg [&_svg]:size-5',
}
// The look before the glass draws (first paint, SSR, and the permanent look without WebGL2).
const fallback: Record<GlassMaterial, string> = {
  clear:
    'border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900',
  tinted: '',
}

const own = computed(() => normalizeClass(attrs.class))
const rest = computed(() => {
  const { class: _c, ...others } = attrs
  return others
})
const classes = computed(() => {
  // A pill unless you bring your own corners: any `rounded-*` class replaces `rounded-full`.
  const corners = /(^|\s)!?rounded-/.test(own.value) ? '' : 'rounded-full'
  return `inline-flex shrink-0 cursor-pointer items-center justify-center ${corners} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${sizes[props.size]} ${fallback[props.material]} ${own.value}`
})

function handleClick(event: MouseEvent) {
  if (props.disabled || pending.value) {
    event.preventDefault()
    event.stopImmediatePropagation()
    return
  }
  const result = props.onClick?.(event)
  if (result && typeof (result as Promise<unknown>).then === 'function') {
    pending.value = true
    Promise.resolve(result)
      .catch(() => {})
      .finally(() => (pending.value = false))
  }
}
</script>

<template>
  <component
    :is="as"
    v-bind="rest"
    :class="classes"
    data-glass-host=""
    :data-glass-tempo="tempo"
    :type="isButton ? type : undefined"
    :disabled="isButton && disabled ? true : undefined"
    :aria-disabled="(!isButton && disabled) || pending ? 'true' : undefined"
    :aria-busy="pending ? 'true' : undefined"
    :data-pending="pending ? '' : undefined"
    @click="handleClick"
  >
    <GlassLayer :material="material" :tint="tint" :pull="pull" />
    <GlassSwap v-if="$slots.icon && iconPosition === 'start'"><slot name="icon" /></GlassSwap>
    <GlassSwap><slot /></GlassSwap>
    <GlassSwap v-if="$slots.icon && iconPosition === 'end'"><slot name="icon" /></GlassSwap>
  </component>
</template>
