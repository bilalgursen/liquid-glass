<script setup lang="ts">
// One action of the group: a plain button that lies in the group's glass. Vue port of
// upstream GlassButtonGroupItem. `as` (upstream `asChild`) renders on your own element (a
// router link, a menu trigger) instead of a `<button>`. `reveal` is the item's word, for an
// item that is an icon: under the pointer or with the keyboard's focus the word comes in
// beside the icon (`GlassReveal`); under a finger it stays a moment. It is the item's
// `aria-label` too, unless you give one. `--glass-open: 1` on the item keeps the word shown.
import { computed, inject, normalizeClass, onBeforeUnmount, onMounted, ref, shallowRef, useAttrs, type Component } from 'vue'

import { followGlass } from '../core/glass-layer-core.generated'
import { GLASS_REVEAL, GlassReveal } from './GlassReveal'
import { GlassSwap } from './GlassSwap'
import { barKey, gaps, groupKey, items, pads, TOUCH_HOLD } from './group'

defineOptions({ inheritAttrs: false, name: 'GlassButtonGroupItem' })

const props = withDefaults(
  defineProps<{
    /** Render the item on this element or component (e.g. `'a'`, `NuxtLink`) instead of a `<button>`. Not with `reveal`. */
    as?: string | Component
    /**
     * The item's word, for an item that is an icon: under the pointer or with the keyboard's focus
     * on it the word comes in beside the icon, and goes again after; under a finger it stays a
     * moment. It is the item's `aria-label` too, unless you give one. Not with `as`.
     */
    reveal?: string
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
  }>(),
  { as: 'button', type: 'button', disabled: false },
)

const attrs = useAttrs()
const group = inject(groupKey, { size: 'md' as const, vertical: false })
const bar = inject(barKey, null)
const el = shallowRef<HTMLElement | null>(null)
const setEl = (n: unknown) => {
  el.value = n instanceof HTMLElement ? n : ((n as { $el?: HTMLElement } | null)?.$el ?? null)
}

const own = computed(() => normalizeClass(attrs.class))
const rest = computed(() => {
  const { class: _c, onPointerenter, onPointerleave, onFocus, onBlur, ...others } = attrs
  return others
})

// No fill of its own, under the pointer either: the glass answers for the whole group.
const classes = computed(
  () =>
    `inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full ${items[group.size]} outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:shrink-0`,
)

const opening = computed(() => props.reveal !== undefined && props.as === 'button')
const open = ref(false)
let closing = 0
onMounted(() => {
  // The first item to mount takes the toolbar's one tab stop until something else is focused.
  if (bar && !bar.tabStop.value && el.value) bar.tabStop.value = el.value
})
onBeforeUnmount(() => clearTimeout(closing))

function turn(node: Element, next: boolean, after = 0) {
  clearTimeout(closing)
  const go = () => {
    open.value = next
    followGlass(node.closest('[role="toolbar"]') ?? node.closest('[data-glass-host]') ?? node)
  }
  if (after) closing = window.setTimeout(go, after)
  else go()
}

function onPointerEnter(event: PointerEvent) {
  ;(attrs.onPointerenter as ((e: PointerEvent) => void) | undefined)?.(event)
  if (opening.value) turn(event.currentTarget as Element, true)
}
function onPointerLeave(event: PointerEvent) {
  ;(attrs.onPointerleave as ((e: PointerEvent) => void) | undefined)?.(event)
  if (opening.value) turn(event.currentTarget as Element, false, event.pointerType === 'touch' ? TOUCH_HOLD : 0)
}
function onFocus(event: FocusEvent) {
  ;(attrs.onFocus as ((e: FocusEvent) => void) | undefined)?.(event)
  if (opening.value && (event.currentTarget as HTMLElement).matches(':focus-visible')) turn(event.currentTarget as Element, true)
}
function onBlur(event: FocusEvent) {
  ;(attrs.onBlur as ((e: FocusEvent) => void) | undefined)?.(event)
  if (opening.value) turn(event.currentTarget as Element, false)
}

function onActivate(event: Event) {
  if (!off.value) return
  event.preventDefault()
  event.stopImmediatePropagation()
}

const isButton = computed(() => props.as === 'button')
// In a toolbar: disabled items stay reachable (`aria-disabled`), so the group keeps its tab stop.
const off = computed(() => props.disabled || !!bar?.disabled.value)
const padStyle = computed(() =>
  opening.value ? ({ '--glass-gap': `${gaps[group.size]}px`, paddingInline: `calc(${pads[group.size]}px * max(var(--glass-open, 0), ${open.value ? 1 : 0}))` } as Record<string, string>) : undefined,
)
const shape = computed(() => (opening.value ? `transition-[padding] ${GLASS_REVEAL}` : ''))
</script>

<template>
  <component
    :is="as"
    :ref="setEl"
    v-bind="rest"
    data-glass-item=""
    :class="`${classes} ${shape} ${own}`"
    :style="[padStyle, attrs.style as object]"
    :type="isButton ? type : undefined"
    :aria-label="opening && !(attrs['aria-label'] as string | undefined) ? reveal : (attrs['aria-label'] as string | undefined)"
    :aria-disabled="bar && off ? 'true' : undefined"
    :tabindex="bar ? -1 : undefined"
    :disabled="!bar && isButton && disabled ? true : undefined"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @focus="onFocus"
    @blur="onBlur"
    @click.capture="onActivate"
  >
    <GlassReveal v-if="opening" :word="reveal!" :shown="open" keep>
      <slot />
    </GlassReveal>
    <GlassSwap v-else>
      <slot />
    </GlassSwap>
  </component>
</template>
