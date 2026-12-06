<script setup lang="ts">
// Vue port of upstream controls/Icon.tsx.
import { computed } from 'vue'

import { iconShapes, type IconName } from './icons'

const props = withDefaults(defineProps<{ name?: IconName; size?: number; strokeWidth?: number }>(), { name: 'sparkle', size: 15, strokeWidth: 2 })
const shape = computed(() => iconShapes[props.name])
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" :stroke-width="strokeWidth" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle v-for="[cx, cy, r] in shape.circles ?? []" :key="`${cx}-${cy}-${r}`" :cx="cx" :cy="cy" :r="r" />
    <path v-for="d in shape.paths" :key="d" :d="d" />
  </svg>
</template>
