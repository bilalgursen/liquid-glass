import { onMounted, ref } from 'vue'

/** False during SSR and the first client render, true after mount. Use this to Teleport safely. */
export function useMounted() {
  const mounted = ref(false)
  onMounted(() => {
    mounted.value = true
  })
  return mounted
}
