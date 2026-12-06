<script setup lang="ts">
// GlassSearch — a search field whose results grow out of the same body of liquid glass.
// Vue port of upstream glass-search.tsx. Ranking, async layers, chips, and the field's
// accessible combobox/listbox are rebuilt here; droplets use GlassLayer's data-glass-drop chain.
import { computed, onBeforeUnmount, ref, watch } from 'vue'

import type { GlassMaterial, GlassOptics } from '../core/glass-layer-core.generated'
import type { GlassTempo } from '../core/upstream'
import { cx } from '../core/cx'
import GlassLayer from './GlassLayer.vue'

export type GlassSearchItem = {
  value: string
  label: string
  description?: string
  keywords?: string[]
  disabled?: boolean
}

export type GlassSearchLayer = {
  value: string
  label: string
  items?: GlassSearchItem[]
  search?: (query: string, signal: AbortSignal) => Promise<GlassSearchItem[]>
}

const props = withDefaults(
  defineProps<{
    layers: GlassSearchLayer[]
    label: string
    placeholder?: string
    defaultLayer?: string | null
    layersAfter?: number
    arrive?: boolean
    empty?: string
    limit?: number
    material?: GlassMaterial
    tint?: number
    blur?: number
    optics?: GlassOptics
    tempo?: GlassTempo
    class?: string
    onAction?: (item: GlassSearchItem, layer: GlassSearchLayer) => unknown
    onQueryChange?: (query: string) => void
    onLayerChange?: (layer: string | null) => void
  }>(),
  { defaultLayer: null, layersAfter: 2000, arrive: false, empty: 'No results', limit: 50, material: 'clear', tint: 0.74, blur: 3.5 },
)

const emit = defineEmits<{
  action: [item: GlassSearchItem, layer: GlassSearchLayer]
  queryChange: [query: string]
  layerChange: [layer: string | null]
}>()

const SEARCH_QUICK = { opening: { mass: 1, stiffness: 545, damping: 47 }, closing: { mass: 1, stiffness: 841, damping: 58 }, rowMs: 250, rowBackMs: 200 }
const SEARCH = {
  gap: 8,
  bodyMin: 120,
  opening: { mass: 7, stiffness: 586, damping: 132 },
  closing: { mass: 4, stiffness: 307, damping: 132 },
  meltMs: 91,
  rowMs: 500,
  rowBackMs: 248,
}

const HEIGHT = 48
const DROPLETS = 4
const OPTICS: GlassOptics = {
  outlineColor: '#000000',
  outlineAlpha: 0.13,
  outlineWidth: 0.85,
  inner: 0.25,
  reflection: 0.25,
  caustic: 0.25,
  rim: 0.75,
  mirror: 0.25,
  saturation: 2,
  shadow: 1.74,
  shadowSoftness: 4.17,
  shadowOffset: 1.82,
  shadowFlush: true,
}
const fallback: Record<GlassMaterial, string> = {
  clear:
    'border border-black/10 bg-white/70 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900',
  tinted: '',
}

const fold = (text: string) =>
  text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .toLowerCase()

function rank(item: GlassSearchItem, typed: string) {
  if (!typed) return 1
  const text = fold(item.label)
  if (text.startsWith(typed)) return 5
  if (text.split(/[\s\-_./]+/).some((word) => word.startsWith(typed))) return 4
  if (text.includes(typed)) return 3
  if (item.keywords?.some((word) => fold(word).includes(typed))) return 2
  return 0
}

const query = ref('')
const layer = ref<string | null>(props.defaultLayer)
const remote = ref<Record<string, GlassSearchItem[]>>({})
const waiting = ref(0)
const focused = ref(false)
const hovered = ref(false)
const rested = ref(false)
const highlight = ref(0)
const host = ref<HTMLElement | null>(null)
const listId = `lg-search-${Math.random().toString(36).slice(2, 8)}`

const chosen = computed(() => props.layers.find((l) => l.value === layer.value) ?? null)
const active = computed(() => query.value !== '' || chosen.value !== null)

let searchAbort: AbortController | undefined
watch([query, layer, active], ([, , isActive]) => {
  searchAbort?.abort()
  if (!isActive) {
    remote.value = {}
    waiting.value = 0
    return
  }
  const asked = props.layers.filter((l) => l.search && (!layer.value || l.value === layer.value))
  if (!asked.length) return
  const abort = new AbortController()
  searchAbort = abort
  let live = true
  waiting.value = asked.length
  for (const l of asked) {
    Promise.resolve()
      .then(() => l.search!(query.value, abort.signal))
      .then(
        (items) => {
          if (live) remote.value = { ...remote.value, [l.value]: items }
        },
        () => {},
      )
      .finally(() => {
        if (live) waiting.value = Math.max(0, waiting.value - 1)
      })
  }
})
onBeforeUnmount(() => searchAbort?.abort())

type Row = { key: string; item: GlassSearchItem; layer: GlassSearchLayer; score: number }
const rows = computed(() => {
  if (!active.value) return [] as Row[]
  const typed = fold(query.value.trim())
  const seen = new Set<string>()
  const found: Row[] = []
  for (const l of props.layers) {
    if (chosen.value && l !== chosen.value) continue
    const own = (l.items ?? []).map((item) => ({ item, score: rank(item, typed) }))
    const sent = (remote.value[l.value] ?? []).map((item) => ({ item, score: Math.max(1, rank(item, typed)) }))
    for (const { item, score } of [...own, ...sent]) {
      const key = `${l.value}:${item.value}`
      if (score <= 0 || seen.has(key)) continue
      seen.add(key)
      found.push({ key, item, layer: l, score })
    }
  }
  return found.sort((a, b) => b.score - a.score).slice(0, Math.max(1, props.limit))
})
const chips = computed(() => (chosen.value ? [] : props.layers.filter((l) => rows.value.some((r) => r.layer === l))))
const open = computed(() => active.value && (rows.value.length > 0 || waiting.value === 0))
const top = computed(() => rows.value[0])
const completion = computed(() => {
  const t = top.value
  const q = query.value
  if (!t || !q || q.length >= 32 || t.item.label.length <= q.length) return ''
  return fold(t.item.label.slice(0, q.length)) === fold(q) ? t.item.label.slice(q.length) : ''
})

const fit = computed(() => {
  const width = host.value?.offsetWidth ?? 320
  return Math.min(DROPLETS, Math.floor((width - SEARCH.bodyMin) / (HEIGHT + SEARCH.gap)))
})
const droplets = computed(() => (props.layers.length > 1 && fit.value > 1 ? props.layers.slice(0, fit.value) : []))
const waitable = computed(() => (focused.value || hovered.value) && !active.value && droplets.value.length > 0)
let restTimer: number | undefined
watch(waitable, (ok) => {
  if (restTimer) window.clearTimeout(restTimer)
  if (!ok) {
    rested.value = false
    return
  }
  restTimer = window.setTimeout(() => (rested.value = true), Math.max(0, props.layersAfter))
})
const apart = computed(() => waitable.value && rested.value)

const pickLayer = (next: string | null) => {
  layer.value = next
  emit('layerChange', next)
  props.onLayerChange?.(next)
}
const type = (next: string) => {
  query.value = next
  emit('queryChange', next)
  props.onQueryChange?.(next)
  highlight.value = 0
}
const act = async (row: Row) => {
  if (row.item.disabled) return
  emit('action', row.item, row.layer)
  await props.onAction?.(row.item, row.layer)
  type('')
  pickLayer(null)
}

const onKey = (e: KeyboardEvent) => {
  const input = e.target as HTMLInputElement
  const atEnd = input.selectionStart === query.value.length && input.selectionEnd === query.value.length
  if (completion.value && top.value && ((e.key === 'Tab' && !e.shiftKey) || (e.key === 'ArrowRight' && atEnd))) {
    e.preventDefault()
    type(top.value.item.label)
  } else if (e.key === 'Backspace' && !query.value && chosen.value) {
    e.preventDefault()
    pickLayer(null)
  } else if (e.key === 'Escape' && (query.value || chosen.value)) {
    e.preventDefault()
    type('')
    pickLayer(null)
  } else if (e.key === 'ArrowDown' && rows.value.length) {
    e.preventDefault()
    highlight.value = (highlight.value + 1) % rows.value.length
  } else if (e.key === 'ArrowUp' && rows.value.length) {
    e.preventDefault()
    highlight.value = (highlight.value - 1 + rows.value.length) % rows.value.length
  } else if (e.key === 'Enter' && rows.value[highlight.value]) {
    e.preventDefault()
    void act(rows.value[highlight.value]!)
  }
}

const glass = computed<GlassOptics>(() => ({ ...OPTICS, ...props.optics, dark: { ...OPTICS.dark, ...props.optics?.dark } }))
</script>

<template>
  <div
    ref="host"
    data-glass-host=""
    :class="cx('relative flex flex-col overflow-hidden rounded-[24px] text-[15px]', fallback[material], props.class)"
    :data-glass-arrive="arrive ? '' : undefined"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
  >
    <GlassLayer :material="material" :tint="tint" :blur="blur" :optics="glass" :swell="false" />
    <div class="flex h-12 items-center gap-2 px-4">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-[18px] shrink-0 opacity-60">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <button v-if="chosen" type="button" class="shrink-0 rounded-full bg-current/10 px-2 py-0.5 text-xs font-medium" @click="pickLayer(null)">{{ chosen.label }} ×</button>
      <div class="relative min-w-0 flex-1">
        <input
          :value="query"
          :aria-label="label"
          role="combobox"
          :aria-expanded="open ? 'true' : 'false'"
          aria-autocomplete="list"
          :aria-controls="listId"
          :aria-activedescendant="open && rows[highlight] ? `${listId}-${rows[highlight]!.key}` : undefined"
          :placeholder="chosen ? '' : placeholder"
          class="peer w-full bg-transparent outline-none placeholder:text-current/50"
          @input="type(($event.target as HTMLInputElement).value)"
          @focus="focused = true"
          @blur="focused = false"
          @keydown="onKey"
        />
        <span v-if="completion" aria-hidden="true" class="pointer-events-none absolute inset-0 flex items-center text-current/40">
          <span class="invisible whitespace-pre">{{ query }}</span>{{ completion }}
        </span>
      </div>
    </div>
    <button
      v-for="l in droplets"
      :key="l.value"
      type="button"
      data-glass-drop=""
      :aria-label="l.label"
      class="absolute top-0 size-12 rounded-full"
      :class="apart ? 'pointer-events-auto' : 'pointer-events-none opacity-0'"
      @mousedown.prevent="pickLayer(l.value)"
    >
      <span class="sr-only">{{ l.label }}</span>
    </button>
    <div v-if="open || rows.length" :id="listId" role="listbox" :aria-label="label" class="px-2 pb-2" :hidden="!open">
      <div v-if="chips.length" class="flex flex-wrap gap-1 px-2 pb-1">
        <button v-for="c in chips" :key="c.value" type="button" class="rounded-full bg-current/10 px-2 py-0.5 text-xs font-medium" @click="pickLayer(c.value)">{{ c.label }}</button>
      </div>
      <div
        v-for="(row, i) in rows"
        :id="`${listId}-${row.key}`"
        :key="row.key"
        role="option"
        :aria-selected="i === highlight ? 'true' : 'false'"
        :aria-disabled="row.item.disabled ? 'true' : undefined"
        class="flex cursor-pointer flex-col rounded-2xl px-3 py-2"
        :class="i === highlight && 'bg-current/10'"
        @mousedown.prevent="act(row)"
        @mouseenter="highlight = i"
      >
        <span class="font-medium">{{ row.item.label }}</span>
        <span v-if="row.item.description" class="text-sm opacity-70">{{ row.item.description }}</span>
      </div>
      <div v-if="!rows.length && waiting === 0" class="px-3 py-2 text-sm opacity-70">{{ empty }}</div>
    </div>
  </div>
</template>
