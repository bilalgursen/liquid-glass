// Vue version of upstream controls/glass/useGlassCanvas.ts: registers a canvas with the shared
// controls renderer (controls/glass/runtime.ts, used verbatim). The spec is read fresh every frame.
import { onBeforeUnmount, onMounted, onUpdated, ref, shallowRef } from 'vue'

import type { GlassViewHandle, GlassViewSpec, GlassViewStats } from './upstream'

export function useGlassCanvas(spec: () => GlassViewSpec) {
  const canvasRef = shallowRef<HTMLCanvasElement | null>(null)
  /** True once the renderer has taken the canvas: the CSS fallback can step aside. */
  const ready = ref(false)
  let handle: GlassViewHandle | null = null
  let disposed = false

  onMounted(() => {
    const canvas = canvasRef.value
    if (!canvas) return
    // The renderer loads lazily, as upstream: its own chunk, fetched when a control is on the page.
    import('../../../../src/components/liquid-glass/controls/glass/runtime')
      .then(({ getGlassRuntime }) => getGlassRuntime())
      .then((runtime) => runtime.createView(canvas, spec))
      .then((view) => {
        if (disposed) return view.dispose()
        handle = view
        requestAnimationFrame(() => (ready.value = !disposed))
      })
      .catch((error) => console.warn('Liquid glass renderer unavailable', error))
  })
  // Any render (new props, theme, size) repaints once.
  onUpdated(() => handle?.invalidate())
  onBeforeUnmount(() => {
    disposed = true
    handle?.dispose()
    handle = null
  })

  const invalidate = () => handle?.invalidate()
  const stats = (): GlassViewStats => handle?.stats() ?? { renders: 0, ms: 0 }
  return { canvasRef, ready, invalidate, stats }
}
