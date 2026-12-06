<script setup lang="ts">
// GlassButtonGroup — related actions in one body of liquid glass. The buttons share a single
// lens: point at any of them and the whole body swells, press one and it grows.
//
//   <GlassButtonGroup aria-label="Message">
//     <GlassButtonGroupItem>Archive</GlassButtonGroupItem>
//     <GlassButtonGroupItem>Report</GlassButtonGroupItem>
//     <GlassButtonGroupSeparator />
//     <GlassButtonGroupItem aria-label="More">…</GlassButtonGroupItem>
//   </GlassButtonGroup>
//
// Nest groups to keep some actions together and some apart: the outer group only spaces them.
// An item that is an icon can show its word under the pointer or the keyboard's focus (`reveal`).
// The items are plain buttons with no glass of their own: do not put a GlassButton inside.
// The group is a toolbar: one tab stop for all of it, the arrow keys (Home and End too) move
// between its items, and a group nested in it is a `group` of the same toolbar. Vue port of
// upstream glass-button-group.tsx; UI SDK's toolbar is rebuilt here. Disabled items stay
// reachable with the arrow keys (`aria-disabled`, not the `disabled` attribute), so a fully
// disabled group keeps its tab stop.
import { computed, inject, onMounted, normalizeClass, provide, reactive, shallowRef, useAttrs, useSlots, watch, type HTMLAttributes } from 'vue'

import type { GlassMaterial } from '../core/glass-layer-core.generated'
import { flatten } from './GlassSwap'
import GlassLayer from './GlassLayer.vue'
import { barKey, bodies, groupKey, STACKED, WHITE, type Bar, type GlassButtonGroupOrientation, type GlassButtonGroupSize, type GlassTempo } from './group'

defineOptions({ inheritAttrs: false, name: 'GlassButtonGroup' })

const props = withDefaults(
  defineProps<{
    /** Side by side (default) or stacked. */
    orientation?: GlassButtonGroupOrientation
    /** Height of a horizontal group: 32, 40 or 48 px. Its items follow. */
    size?: GlassButtonGroupSize
    /** Glass look. Default `tinted`: white, or the colour of your own `bg-*` class. `clear` bends the page behind it. */
    material?: GlassMaterial
    /** Clear glass: how much tint covers the backdrop (0–1). */
    tint?: number
    /** Stops every item from being used. They stay reachable with the arrow keys, so the group keeps its tab stop. */
    disabled?: boolean
    /** Whether the arrow keys wrap from the last item to the first (default true). Set on the outermost group. */
    loop?: boolean
    /** `quick`: a label or an icon that changes comes in over 250 ms. Set on the outermost group. */
    tempo?: GlassTempo
  }>(),
  { orientation: 'horizontal', size: 'md', material: 'tinted', disabled: false, loop: true },
)

const attrs = useAttrs()
const slots = useSlots()
const own = computed(() => normalizeClass(attrs.class))
const rest = computed(() => {
  const { class: _c, ...others } = attrs
  return others as HTMLAttributes
})

const vertical = computed(() => props.orientation === 'vertical')
const parentBar = inject(barKey, null)
const nested = !!parentBar
const root = shallowRef<HTMLElement | null>(null)
const tabStop = parentBar?.tabStop ?? shallowRef<HTMLElement | null>(null)
const orientationRef = parentBar?.orientation ?? computed(() => props.orientation)
const loopRef = parentBar?.loop ?? computed(() => props.loop)
const disabledRef = parentBar?.disabled ?? computed(() => props.disabled)
if (!parentBar) provide(barKey, { root, orientation: orientationRef, loop: loopRef, disabled: disabledRef, tabStop } satisfies Bar)

const group = reactive({ size: props.size, vertical: vertical.value })
provide(groupKey, group)
watch(
  () => [props.size, vertical.value] as const,
  ([size, v]) => {
    group.size = size
    group.vertical = v
  },
)

// A group of groups is only a row (or a stack) with space between them: each inner group
// is its own body of glass, so some actions sit together and some apart.
const isGroupType = (type: unknown) => typeof type === 'object' && type !== null && (type as { name?: string }).name === 'GlassButtonGroup'
const hasNestedGroups = computed(() => flatten(slots.default?.()).some((n) => isGroupType(n.type)))

const fallback: Record<GlassMaterial, string> = {
  clear:
    'border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900',
  tinted: '',
}

const white = computed(() => (props.material === 'tinted' && !/(^|\s)!?bg-/.test(own.value) ? WHITE : ''))
const corners = computed(() => (/(^|\s)!?rounded-/.test(own.value) ? '' : vertical.value ? bodies[props.size].stacked : 'rounded-full'))
const frameClass = computed(() => `inline-flex shrink-0 ${vertical.value ? 'flex-col items-stretch' : 'items-center'}`)
const hostClass = computed(
  () => `${frameClass.value} ${corners.value} ${bodies[props.size].pad} font-semibold whitespace-nowrap select-none ${fallback[props.material]} ${white.value} ${own.value}`,
)

const hostEl = () => (root.value instanceof HTMLElement ? root.value : (root.value as { $el?: HTMLElement } | null)?.$el ?? null)

function applyTabStops(active?: HTMLElement | null) {
  const host = hostEl()
  if (!host) return
  const list = itemsOf(host)
  const current = active ?? tabStop.value ?? list[0]
  if (current && list.includes(current)) tabStop.value = current
  for (const el of list) el.tabIndex = el === tabStop.value ? 0 : -1
}

onMounted(() => {
  if (!nested) applyTabStops()
})

const itemsOf = (el: HTMLElement) => [...el.querySelectorAll<HTMLElement>('[data-glass-item]')]

function onKeydown(event: KeyboardEvent) {
  if (nested) return
  const host = root.value
  if (!host) return
  const list = itemsOf(host)
  if (!list.length) return
  const origin = event.target
  const current = origin instanceof HTMLElement ? list.find((el) => el === origin || el.contains(origin)) : null
  if (!current) return
  const rtl = getComputedStyle(host).direction === 'rtl'
  const horizontal = props.orientation !== 'vertical'
  const nextKey = horizontal ? (rtl ? 'ArrowLeft' : 'ArrowRight') : 'ArrowDown'
  const prevKey = horizontal ? (rtl ? 'ArrowRight' : 'ArrowLeft') : 'ArrowUp'
  // The other pair is an alias (a stacked group still answers Left/Right).
  const altNext = horizontal ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight'
  const altPrev = horizontal ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft'
  let dest = -1
  const i = list.indexOf(current)
  if (event.key === nextKey || event.key === altNext) dest = i + 1
  else if (event.key === prevKey || event.key === altPrev) dest = i - 1
  else if (event.key === 'Home') dest = 0
  else if (event.key === 'End') dest = list.length - 1
  else return
  event.preventDefault()
  if (event.key !== 'Home' && event.key !== 'End') {
    if (dest < 0) dest = loopRef.value ? list.length - 1 : 0
    if (dest >= list.length) dest = loopRef.value ? 0 : list.length - 1
  }
  applyTabStops(list[dest])
  list[dest].focus()
}

function onFocusIn(event: FocusEvent) {
  if (nested) return
  const t = event.target
  if (!(t instanceof HTMLElement)) return
  const item = t.closest<HTMLElement>('[data-glass-item]')
  if (item) applyTabStops(item)
}
</script>

<template>
  <!-- A group of groups is only spacing (no glass of its own). The outermost is the toolbar. -->
  <div
    ref="root"
    v-bind="rest"
    :role="nested ? 'group' : 'toolbar'"
    :aria-disabled="disabled ? 'true' : undefined"
    :aria-orientation="nested ? undefined : orientation"
    :data-glass-host="hasNestedGroups ? undefined : ''"
    :data-glass-tempo="tempo"
    :class="hasNestedGroups ? `${frameClass} gap-2 ${own}` : hostClass"
    @keydown="onKeydown"
    @focusin="onFocusIn"
  >
    <GlassLayer v-if="!hasNestedGroups" :material="material" :tint="tint" :optics="vertical ? STACKED : undefined" />
    <slot />
  </div>
</template>
