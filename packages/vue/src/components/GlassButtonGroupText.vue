<script setup lang="ts">
// Text that is not a button: a unit, a count, a label for the items next to it.
import { computed, inject, normalizeClass, useAttrs } from 'vue'

import { groupKey, items } from './group'

defineOptions({ inheritAttrs: false, name: 'GlassButtonGroupText' })
const attrs = useAttrs()
const group = inject(groupKey, { size: 'md' as const, vertical: false })
const own = computed(() => normalizeClass(attrs.class))
const rest = computed(() => {
  const { class: _c, ...others } = attrs
  return others
})
</script>

<template>
  <span v-bind="rest" :class="`inline-flex shrink-0 items-center justify-center ${items[group.size]} font-medium opacity-70 ${own}`">
    <slot />
  </span>
</template>
