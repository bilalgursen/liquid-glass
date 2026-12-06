<script setup lang="ts">
// A hairline between two items. It turns with the group.
import { computed, inject, normalizeClass, useAttrs } from 'vue'

import { groupKey, rules } from './group'

defineOptions({ inheritAttrs: false, name: 'GlassButtonGroupSeparator' })
const attrs = useAttrs()
const group = inject(groupKey, { size: 'md' as const, vertical: false })
const own = computed(() => normalizeClass(attrs.class))
const line = computed(
  () => `shrink-0 bg-current opacity-20 ${group.vertical ? 'mx-2.5 my-0.5 h-px' : `mx-0.5 ${rules[group.size]} w-px`} ${own.value}`,
)
</script>

<template>
  <span role="separator" :aria-orientation="group.vertical ? 'horizontal' : 'vertical'" :class="line" />
</template>
