<script setup lang="ts">
// The surface's share of the gooey popup glass: the first child of the popup's content.
import { onBeforeUnmount, onMounted, ref } from 'vue'

import type { GlassPopup } from '../core/glass-popup-core.generated'

const props = defineProps<{ popup: GlassPopup }>()
const canvasRef = ref<HTMLCanvasElement | null>(null)
const holdRef = ref<HTMLElement | null>(null)
const shadowRef = ref<HTMLElement | null>(null)

onMounted(() => props.popup.setPanel(canvasRef.value, holdRef.value, shadowRef.value))
onBeforeUnmount(() => props.popup.setPanel(null, null, null))
</script>

<template>
  <canvas
    ref="canvasRef"
    aria-hidden="true"
    style="position: absolute; z-index: -1; max-width: none; pointer-events: none; width: 0; height: 0"
  />
  <span ref="holdRef" aria-hidden="true" data-glass-hold="" />
  <span ref="shadowRef" aria-hidden="true" data-glass-card-shadow="" />
</template>
