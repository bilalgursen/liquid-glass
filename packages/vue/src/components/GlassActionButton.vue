<script setup lang="ts">
// GlassActionButton — a button for one async action, whose arrow is a separate glass droplet.
// Press it and the droplet melts into the body (the kit's one gooey effect) and stays merged
// while the action runs and after it succeeds:
//
//   idle      [ Deploy ]  ( → )      the arrow floats apart as a droplet
//   pending   [ Deploying     ◌ ]    merged; a spinner turns where the arrow was
//   success   [ Deployed      ✓ ]    still merged; a check draws itself in, and the glass
//                                    swells, stretching the label with it.
//
//   <GlassActionButton pending-label="Deploying" success-label="Deployed" :on-action="deploy">
//     Deploy
//   </GlassActionButton>
//
// If the action throws, the droplet splits off again, `errorLabel` takes the label's place until
// the next press and `onActionError` is called. `resetAfter` (ms) splits it off again after a
// success; change `resetKey` to split it off yourself. Vue port of upstream glass-action-button.tsx.
// `sweep` turns the whole page on a success, by calling upstream `sweepPage` (glass-sweep.ts,
// used verbatim) with the button's own action as the work.
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, useAttrs, useSlots, watch, type CSSProperties } from 'vue'

import type { GlassMaterial } from '../core/glass-layer-core.generated'
import { flatten } from './GlassSwap'
import GlassLayer from './GlassLayer.vue'
import type { GlassActionState, GlassActionSweep } from './action'

export type { GlassActionState, GlassActionSweep }

defineOptions({ inheritAttrs: false, name: 'GlassActionButton' })

const props = withDefaults(
  defineProps<{
    /** Runs on press. Return a promise to stay pending until it settles. */
    onAction: () => unknown
    /** Called when `onAction` throws or rejects; the button returns to idle. */
    onActionError?: (error: unknown) => void
    /** Label while `onAction` runs. Default: the idle label. */
    pendingLabel?: string
    /** Label after `onAction` succeeds. Default: the idle label. */
    successLabel?: string
    /** Replaces the idle label after a failure, until the next press. Default: the idle label. */
    errorLabel?: string
    /** Milliseconds after a success before the droplet splits off again. 0 (default) stays merged. */
    resetAfter?: number
    /** Change it to return to idle: the droplet splits off again, and a running action's result is dropped. */
    resetKey?: unknown
    /**
     * Turn the page on a success: the page leans in towards the button while the action runs,
     * then a band of colour crosses the screen. `true` is the band alone. Where no sweep can
     * play, the button behaves as it does without it, and `change` is still called.
     */
    sweep?: boolean | GlassActionSweep
    material?: GlassMaterial
    size?: 'sm' | 'md' | 'lg'
    /** Clear glass: how much tint covers the backdrop (0–1). */
    tint?: number
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
  }>(),
  { resetAfter: 0, sweep: false, material: 'clear', size: 'md', type: 'button', disabled: false },
)

const attrs = useAttrs()
const slots = useSlots()
const own = computed(() => (typeof attrs.class === 'string' ? attrs.class : Array.isArray(attrs.class) ? attrs.class.filter(Boolean).join(' ') : ''))
const rest = computed(() => {
  const { class: _c, style: _s, ...others } = attrs
  return others
})

// The droplet is as tall as the button. Apart, the body keeps 1.625 × that free at its end
// (droplet + gap); merged, just the icon's slot. The difference is a spacer that springs closed.
const sizes = {
  sm: { host: 'h-8 pl-4 text-[13px]', drop: 'size-8 [&_svg]:size-3.5', apart: 52, merged: 30, cap: 32 },
  md: { host: 'h-10 pl-5 text-sm', drop: 'size-10 [&_svg]:size-4', apart: 65, merged: 36, cap: 40 },
  lg: { host: 'h-12 pl-6 text-[15px]', drop: 'size-12 [&_svg]:size-[18px]', apart: 78, merged: 42, cap: 48 },
}
// Merged, the icon is no longer a droplet of its own: it sits by the label as an icon in a button does.
const MERGED_SHIFT = 3

const fallback: Record<GlassMaterial, string> = {
  clear:
    'border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900',
  tinted: '',
}

const LETTER = { duration: 0.25, gap: 0.01 }
const RISE = 0.25
const CHECK = 0.54
const SUCCESS_WAIT = 0.6

const fade = (to: string) => `linear-gradient(${to},transparent,#000 8px,#000 calc(100% - 8px),transparent)`
const LABEL_MASK: CSSProperties = {
  maskImage: `${fade('to right')},${fade('to bottom')}`,
  maskComposite: 'intersect',
  WebkitMaskImage: `${fade('to right')},${fade('to bottom')}`,
  WebkitMaskComposite: 'source-in',
}
const BEND: CSSProperties = { scale: 'var(--glass-bend, 1)' }
const ease = 'duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none'

const s = computed(() => sizes[props.size])
const state = ref<GlassActionState>('idle')
const failed = ref(false)
const touched = ref(false)
const labelWidth = ref<number>()
const landed = ref(0)
const sizer = shallowRef<HTMLSpanElement | null>(null)
const host = shallowRef<HTMLButtonElement | null>(null)
let alive = true
let runId = 0
let resetTimer = 0
let widthObserver: ResizeObserver | null = null

const idleText = computed(() => flatten(slots.default?.()).map((n) => (typeof n.children === 'string' ? n.children : '')).join(''))
const label = computed(() =>
  state.value === 'pending' ? (props.pendingLabel ?? idleText.value) : state.value === 'success' ? (props.successLabel ?? idleText.value) : failed.value ? (props.errorLabel ?? idleText.value) : idleText.value,
)
const spelled = computed(() => true) // labels here are strings (idle slot is flattened to text, matching the common case)

onMounted(() => {
  const el = sizer.value
  if (!el) return
  const update = () => (labelWidth.value = el.offsetWidth)
  update()
  widthObserver = new ResizeObserver(update)
  widthObserver.observe(el)
})
onBeforeUnmount(() => {
  alive = false
  clearTimeout(resetTimer)
  widthObserver?.disconnect()
})

watch(
  () => [state.value, props.resetAfter] as const,
  ([st, after]) => {
    clearTimeout(resetTimer)
    if (st !== 'success' || !after) return
    resetTimer = window.setTimeout(() => (state.value = 'idle'), after)
  },
)

const lastKey = ref(props.resetKey)
watch(
  () => props.resetKey,
  (key) => {
    if (Object.is(lastKey.value, key)) return
    lastKey.value = key
    runId++
    state.value = 'idle'
    failed.value = false
  },
)

function run(button: HTMLButtonElement) {
  if (state.value !== 'idle' || props.disabled) return
  const id = ++runId
  const current = () => alive && id === runId
  touched.value = true
  failed.value = false
  state.value = 'pending'
  const work = new Promise<unknown>((done) => done(props.onAction()))
  const land = () => {
    if (!current()) return
    state.value = 'success'
    landed.value++
  }
  const fail = (error: unknown) => {
    if (current()) {
      state.value = 'idle'
      failed.value = true
    }
    props.onActionError?.(error)
  }
  const turn = props.sweep === true ? {} : props.sweep || null
  if (!turn) return void work.then(land, fail)
  // The page turns on the success: it lands inside the sweep's change, with the caller's own,
  // so that it is behind the band and not ahead of it. Vue's flushSync stands in for React's.
  // Vue 3.5 has no flushSync (React's API). land() and the caller's change run now, then we
  // wait a tick so the new page is in the DOM when this returns — what the view transition needs.
  const change = async () => {
    const turned = (land(), turn.change?.())
    await turned
    await nextTick()
  }
  // The sweep engine is imported only when a sweep is asked for, so a page that never uses one
  // does not load it. It is the upstream file, used byte-for-byte.
  void import('../../../../src/components/liquid-glass/glass-sweep').then(({ sweepFrom, sweepPage }) => {
    if (!current()) return
    const from = sweepFrom(button, turn.from)
    // Clear glass shows the page, so the ring crosses it as it crosses the page.
    if (props.material === 'clear') from.under = null
    if (sweepPage({ ...from, colors: turn.colors, look: turn.look, tune: turn.tune, work, change })) work.catch(fail)
    else work.then(change, fail)
  })
}

const entrance = computed(() => (!touched.value ? 0 : spelled.value ? LETTER.duration + LETTER.gap * Math.max(0, Array.from(label.value).length - 1) : RISE))
const swollen = computed(() => Math.max(entrance.value, touched.value ? CHECK : 0) + SUCCESS_WAIT)
const droplet = computed(() => (state.value === 'idle' ? 'apart' : 'merged'))
</script>

<template>
  <button
    ref="host"
    v-bind="rest"
    :type="type"
    data-glass-host=""
    data-glass-tempo="quick"
    :data-state="state"
    :aria-busy="state === 'pending' ? 'true' : undefined"
    :aria-disabled="state !== 'idle' ? 'true' : undefined"
    :disabled="disabled"
    :style="{ paddingRight: `${s.merged}px`, ...(attrs.style as object) }"
    :class="`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${s.host} ${fallback[material]} ${own}`"
    @click="run(($event.currentTarget as HTMLButtonElement))"
  >
    <GlassLayer :material="material" :tint="tint" :droplet="droplet" :pulse="landed" :pulse-hold="swollen" />
    <!-- The label's box is 16px larger than the text on every side and fades out over its outer
         8px: a letter's blur has room, and is never cut off at a hard edge. -->
    <span aria-hidden="true" :class="`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${ease}`" :style="{ width: labelWidth === undefined ? undefined : `${labelWidth}px`, ...LABEL_MASK, ...BEND }">
      <span ref="sizer" class="invisible absolute">{{ label }}</span>
      <span :key="state">
        <span v-for="(char, i) in Array.from(label)" :key="i" v-bind="touched ? { 'data-glass-letter': '' } : {}" :style="{ '--glass-c': i }">{{ char }}</span>
      </span>
    </span>
    <span aria-hidden="true" :class="`shrink-0 transition-[width] ${ease}`" :style="{ width: state === 'idle' ? `${s.apart - s.merged}px` : '0px' }" />
    <!-- Divider for the plain CSS look; hidden once the glass draws the droplet itself. -->
    <span v-if="state === 'idle'" aria-hidden="true" data-glass-fallback="" class="pointer-events-none absolute inset-y-2 w-px bg-current opacity-20" :style="{ right: `${s.cap}px` }" />
    <span aria-hidden="true" data-glass-drop="" :class="`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${ease} ${s.drop}`" :style="{ ...BEND, translate: state === 'idle' ? undefined : `${-MERGED_SHIFT}px` }">
      <span :key="state" class="flex" v-bind="touched ? { 'data-glass-in': '' } : {}">
        <svg v-if="state === 'pending'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" aria-hidden="true" data-glass-spin=""><path d="M21 12a9 9 0 1 1-6.22-8.56" /></svg>
        <svg v-else-if="state === 'success'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" aria-hidden="true"><path data-glass-draw="" d="M4.5 12.75l6 6 9-13.5" /></svg>
        <slot v-else name="icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="M4 12h14" /><path d="m11 5 7 7-7 7" /></svg>
        </slot>
      </span>
    </span>
    <span class="sr-only">{{ idleText }}</span>
    <span role="status" class="sr-only">{{ state === 'pending' ? (pendingLabel ?? '') : state === 'success' ? (successLabel ?? '') : failed ? (errorLabel ?? '') : '' }}</span>
  </button>
</template>
