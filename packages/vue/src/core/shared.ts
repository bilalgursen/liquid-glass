// Vue versions of upstream controls/shared.ts.
import { onBeforeUnmount, onMounted, ref, shallowRef, watch, type Ref } from 'vue'

/** Per-component theme override; omit it to follow the page (data-theme="dark" or class="dark"). */
export type Theme = 'light' | 'dark'

export const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]'

/** Mirrors a prop into local state, so a control works without v-model yet follows the prop when it changes. */
export function useSyncedState<T>(value: () => T, emit: (value: T) => void): [Ref<T>, (next: T) => void] {
  const state = ref(value()) as Ref<T>
  watch(value, (next) => (state.value = next))
  const update = (next: T) => {
    state.value = next
    emit(next)
  }
  return [state, update]
}

/** Tracks an element's border-box size (0 × 0 until mounted). */
export function useElementSize<T extends HTMLElement>() {
  const el = shallowRef<T | null>(null)
  const size = ref({ width: 0, height: 0 })
  let observer: ResizeObserver | null = null
  onMounted(() => {
    const node = el.value
    if (!node) return
    const update = () => (size.value = { width: node.offsetWidth, height: node.offsetHeight })
    update()
    observer = new ResizeObserver(update)
    observer.observe(node)
  })
  onBeforeUnmount(() => observer?.disconnect())
  return [el, size] as const
}
