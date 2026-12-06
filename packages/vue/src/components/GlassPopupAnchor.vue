<script setup lang="ts">
// The anchor's share of the gooey popup glass: the first child of the control that opens it.
import { onBeforeUnmount, onMounted, ref } from 'vue'

import { ensureGlassStyles } from '../core/styles'
import type { GlassPopup } from '../core/glass-popup-core.generated'

const props = defineProps<{ popup: GlassPopup }>()
const canvasRef = ref<HTMLCanvasElement | null>(null)

onMounted(() => {
  ensureGlassStyles()
  props.popup.setTrigger(canvasRef.value)
})
onBeforeUnmount(() => props.popup.setTrigger(null))
</script>

<template>
  <canvas
    ref="canvasRef"
    aria-hidden="true"
    style="position: absolute; z-index: -1; max-width: none; pointer-events: none; width: 0; height: 0"
  />
</template>
