<script setup lang="ts" generic="T extends string">
// GlassTabs — a segmented control whose selection travels as a magnifying glass lens. Vue port of
// upstream glass-tabs.tsx. UI SDK's segmented control is rebuilt as a WAI-ARIA radio group: one tab
// stop (roving tabindex), arrow keys / Home / End move the selection, and with `name` a hidden
// input submits the selected value. The lens is GlassLens (upstream glass-lens.tsx, generated).
//
//   <GlassTabs v-model="view" aria-label="View" :options="[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }]" />
import { computed, ref, type Component } from 'vue'

import GlassLens from './GlassLens.vue'

export type GlassTabOption<V extends string = string> = { value: V; label?: string; icon?: Component; 'aria-label'?: string; disabled?: boolean }

const props = withDefaults(
  defineProps<{
    options: readonly GlassTabOption<T>[]
    modelValue: T | null
    /** Required: what the group is, for screen readers. */
    ariaLabel: string
    /** Submits the selected value under this name with the form around it. */
    name?: string
    size?: 'sm' | 'md' | 'lg'
    /** Classes of the selected (resting) pill; its background colour is the lens colour. */
    highlightClass?: string
    disabled?: boolean
  }>(),
  { size: 'md', highlightClass: 'bg-white dark:bg-neutral-700', disabled: false },
)
const emit = defineEmits<{ 'update:modelValue': [value: T] }>()
defineSlots<{ option?: (props: { option: GlassTabOption<T>; selected: boolean }) => unknown }>()

const sizes = {
  sm: 'h-7 px-3 text-xs gap-1.5 [&_svg]:size-3.5',
  md: 'h-8 px-3.5 text-[13px] gap-1.5 [&_svg]:size-4',
  lg: 'h-10 px-4 text-sm gap-2 [&_svg]:size-4',
}

const items = ref<HTMLButtonElement[]>([])
const enabled = computed(() => props.options.map((o, i) => ({ o, i })).filter(({ o }) => !o.disabled && !props.disabled))
const focusable = computed(() => {
  const at = props.options.findIndex((o) => o.value === props.modelValue && !o.disabled)
  return at >= 0 ? at : (enabled.value[0]?.i ?? -1)
})

function choose(o: GlassTabOption<T>) {
  if (o.disabled || props.disabled) return
  if (o.value !== props.modelValue) emit('update:modelValue', o.value)
}
function onKeydown(e: KeyboardEvent, index: number) {
  const list = enabled.value
  if (!list.length) return
  const pos = Math.max(0, list.findIndex(({ i }) => i === index))
  const rtl = getComputedStyle(e.currentTarget as Element).direction === 'rtl'
  let next = -1
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (pos + ((e.key === 'ArrowRight' && rtl) ? -1 : 1) + list.length) % list.length
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (pos + ((e.key === 'ArrowLeft' && rtl) ? 1 : -1) + list.length) % list.length
  else if (e.key === 'Home') next = 0
  else if (e.key === 'End') next = list.length - 1
  else return
  e.preventDefault()
  const { o, i } = list[next]
  choose(o)
  items.value[i]?.focus()
}
</script>

<template>
  <div
    role="radiogroup"
    :aria-label="ariaLabel"
    :aria-disabled="disabled ? 'true' : undefined"
    data-glass-host=""
    class="relative isolate inline-flex items-center gap-1 rounded-full bg-black/[0.05] p-1 dark:bg-white/[0.08]"
  >
    <GlassLens :value="modelValue" :disabled="disabled" />
    <button
      v-for="(o, i) in options"
      :key="o.value"
      ref="items"
      type="button"
      role="radio"
      :aria-checked="o.value === modelValue ? 'true' : 'false'"
      :aria-label="o['aria-label']"
      :disabled="o.disabled || disabled"
      :data-state="o.value === modelValue ? 'checked' : 'unchecked'"
      :tabindex="i === focusable ? 0 : -1"
      :class="[
        'relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-200 outline-none [[data-glass-moving]_&]:transition-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:shrink-0',
        sizes[size],
        o.value === modelValue
          ? 'text-neutral-900 dark:text-white [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400'
          : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white',
      ]"
      @click="choose(o)"
      @keydown="onKeydown($event, i)"
    >
      <span v-if="o.value === modelValue" aria-hidden="true" data-glass-highlight="" :class="['absolute inset-0 rounded-full [[data-glass-moving]_&]:opacity-0', highlightClass]" />
      <slot name="option" :option="o" :selected="o.value === modelValue">
        <span v-if="o.icon" class="relative z-20 flex"><component :is="o.icon" /></span>
        <span v-if="o.label" class="relative z-20">{{ o.label }}</span>
      </slot>
    </button>
    <input v-if="name && modelValue !== null" type="hidden" :name="name" :value="modelValue" />
  </div>
</template>
