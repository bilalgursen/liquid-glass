import { Teleport, computed, defineComponent, h, inject, provide, ref, type InjectionKey, type PropType, type Ref } from 'vue'

import { cx } from '../core/cx'
import { useMounted } from '../core/mounted'
import type { GlassOptics } from '../core/glass-layer-core.generated'
import GlassCard from './GlassCard.vue'

export type GlassToastType = 'default' | 'success' | 'error' | 'warning' | 'info'

export type GlassToastData = {
  id: string
  title: string
  description?: string
  type?: GlassToastType
  duration?: number
  action?: { label: string; onAction?: () => void }
}

export type GlassToasterApi = {
  (title: string | Partial<GlassToastData> & { title: string }, options?: Omit<Partial<GlassToastData>, 'title' | 'id'>): string
  success: (title: string, options?: Omit<Partial<GlassToastData>, 'title' | 'id' | 'type'>) => string
  error: (title: string, options?: Omit<Partial<GlassToastData>, 'title' | 'id' | 'type'>) => string
  dismiss: (id?: string) => void
  clear: () => void
  toasts: Ref<GlassToastData[]>
}

type ToasterOptions = { duration?: number }

let uid = 0
const defaultStore = createToaster()

/** The default toaster, used when `<GlassToaster />` has no `toaster` of its own. */
export function toast(title: string | (Partial<GlassToastData> & { title: string }), options?: Omit<Partial<GlassToastData>, 'title' | 'id'>) {
  return defaultStore(title, options)
}
toast.success = defaultStore.success
toast.error = defaultStore.error
toast.dismiss = defaultStore.dismiss
toast.clear = defaultStore.clear

export function createToaster(options: ToasterOptions = {}): GlassToasterApi {
  const toasts = ref<GlassToastData[]>([])
  const timers = new Map<string, number>()
  const durationOf = (t: GlassToastData) => t.duration ?? options.duration ?? 4000

  const dismiss = (id?: string) => {
    if (!id) return clear()
    const t = timers.get(id)
    if (t) window.clearTimeout(t)
    timers.delete(id)
    toasts.value = toasts.value.filter((x) => x.id !== id)
  }
  const clear = () => {
    for (const t of timers.values()) window.clearTimeout(t)
    timers.clear()
    toasts.value = []
  }
  const arm = (item: GlassToastData) => {
    const d = durationOf(item)
    if (!Number.isFinite(d) || d <= 0) return
    if (typeof window === 'undefined') return
    timers.set(item.id, window.setTimeout(() => dismiss(item.id), d))
  }
  const add: GlassToasterApi = ((title, opts) => {
    const base = typeof title === 'string' ? { title, ...opts } : { ...title, ...opts }
    const item: GlassToastData = { id: `toast-${++uid}`, type: 'default', ...base, title: base.title }
    toasts.value = [...toasts.value, item]
    arm(item)
    return item.id
  }) as GlassToasterApi
  add.success = (title, opts) => add(title, { ...opts, type: 'success' })
  add.error = (title, opts) => add(title, { ...opts, type: 'error' })
  add.dismiss = dismiss
  add.clear = clear
  add.toasts = toasts
  return add
}

const TINT = 0.6
const BLUR = 10.25
const OPTICS: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#000000',
  borderAlpha: 0.08,
  borderWidth: 0.3,
  frostMix: 0.89,
  frostEdge: 1.15,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
}
const DARK = { tintColor: '#000000', borderColor: '#ffffff', borderAlpha: 0.79 }

type ToastCtx = { dismiss: (id: string) => void; toast: GlassToastData }
const ItemKey: InjectionKey<ToastCtx> = Symbol('GlassToast')

const SIDE: Record<string, string> = {
  'top-end': 'top-4 right-4',
  'top-start': 'top-4 left-4',
  'top-center': 'top-4 left-1/2 -translate-x-1/2',
  'bottom-end': 'bottom-4 right-4',
  'bottom-start': 'bottom-4 left-4',
  'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2',
}

export const GlassToaster = defineComponent({
  name: 'GlassToaster',
  props: {
    toaster: { type: Object as PropType<GlassToasterApi>, default: undefined },
    side: { type: String as PropType<'top' | 'bottom'>, default: 'top' },
    align: { type: String as PropType<'start' | 'center' | 'end'>, default: 'end' },
    offset: { type: Number, default: 16 },
    title: { type: String, default: '' },
    labels: { type: Object as PropType<{ less?: string; clear?: string }>, default: () => ({ less: 'Show less', clear: 'Clear' }) },
    tint: { type: Number, default: TINT },
    blur: { type: Number, default: BLUR },
    optics: { type: Object as PropType<GlassOptics> },
    class: { type: String, default: '' },
    expanded: { type: Boolean, default: false },
    gather: { type: Boolean, default: true },
    'aria-label': { type: String, default: 'Notifications' },
  },
  setup(props, { slots }) {
    const api = props.toaster ?? defaultStore
    const mounted = useMounted()
    const expanded = ref(props.expanded)
    const live = computed(() => api.toasts.value.map((t) => [t.title, t.description].filter(Boolean).join('. ')).join('. '))
    const place = computed(() => SIDE[`${props.side}-${props.align}`] ?? SIDE['top-end'])
    const glass: GlassOptics = { ...OPTICS, ...props.optics, dark: { ...DARK, ...props.optics?.dark } }

    return () => {
      const list = api.toasts.value
      const body = h('div', { class: 'flex flex-col gap-2' }, [
        list.length && (props.title || list.length > 1)
          ? h('div', { class: 'flex h-11 items-center justify-between gap-2 px-1 text-sm font-medium' }, [
              props.title ? h('span', props.title) : h('span'),
              h('div', { class: 'flex gap-2' }, [
                list.length > 1
                  ? h('button', { type: 'button', class: 'opacity-70 hover:opacity-100', onClick: () => (expanded.value = !expanded.value) }, expanded.value ? props.labels.less ?? 'Show less' : 'Show all')
                  : null,
                h('button', { type: 'button', class: 'opacity-70 hover:opacity-100', onClick: () => api.clear() }, props.labels.clear ?? 'Clear'),
              ]),
            ])
          : null,
        (expanded.value ? list : list.slice(-3)).map((t) => {
          const rendered = slots.default ? (slots.default as unknown as (toast: GlassToastData) => unknown) : null
          return h(ToastItem, { key: t.id, toast: t, tint: props.tint, blur: props.blur, optics: glass, dismiss: () => api.dismiss(t.id) }, slots.default ? { default: () => slots.default!({ ...t } as never) } : undefined)
        }),
      ])
      if (!mounted.value) return h('div', { class: 'sr-only', 'aria-live': 'polite', role: 'status' }, live.value)
      return h(Teleport, { to: 'body' }, [
        h(
          'div',
          {
            class: cx('pointer-events-none fixed z-50 w-[min(22.5rem,calc(100vw-2rem))]', place.value, props.class),
            style: { margin: `${props.offset}px` },
            'aria-label': props['aria-label'],
          },
          [
            h('div', { class: 'sr-only', 'aria-live': 'polite', 'aria-atomic': 'true', role: 'status' }, live.value),
            h('div', { class: 'pointer-events-auto flex flex-col gap-2' }, list.length ? body : undefined),
          ],
        ),
      ])
    }
  },
})

const ToastItem = defineComponent({
  name: 'GlassToastItem',
  props: {
    toast: { type: Object as PropType<GlassToastData>, required: true },
    tint: { type: Number, required: true },
    blur: { type: Number, required: true },
    optics: { type: Object as PropType<GlassOptics>, required: true },
    dismiss: { type: Function as PropType<() => void>, required: true },
  },
  setup(props, { slots }) {
    provide(ItemKey, { toast: props.toast, dismiss: props.dismiss })
    return () =>
      h(
        GlassCard,
        { tint: props.tint, blur: props.blur, optics: props.optics, class: 'rounded-[22px] p-4 text-[15px] text-neutral-900 data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900', 'data-type': props.toast.type },
        () => (slots.default ? slots.default() : h(GlassToast, { toast: props.toast })),
      )
  },
})

export const GlassToast = defineComponent({
  name: 'GlassToast',
  props: {
    toast: { type: Object as PropType<GlassToastData>, default: undefined },
    class: { type: String, default: '' },
  },
  setup(props, { slots }) {
    const ctx = inject(ItemKey, null)
    const data = computed(() => props.toast ?? ctx?.toast)
    return () => {
      const t = data.value
      if (!t) return slots.default?.()
      if (slots.default) return h('div', { class: props.class }, slots.default())
      return h('div', { class: cx('flex items-start gap-3', props.class) }, [
        t.type && t.type !== 'default' ? h('span', { 'aria-hidden': 'true', class: 'mt-0.5' }, t.type === 'success' ? '✓' : t.type === 'error' ? '!' : '•') : null,
        h('div', { class: 'min-w-0 flex-1' }, [
          h(GlassToastTitle, null, () => t.title),
          t.description ? h(GlassToastDescription, null, () => t.description) : null,
        ]),
        t.action ? h(GlassToastAction, { onClick: () => t.action?.onAction?.() }, () => t.action!.label) : null,
        h(GlassToastClose),
      ])
    }
  },
})

export const GlassToastTitle = defineComponent({
  name: 'GlassToastTitle',
  props: { class: { type: String, default: '' } },
  setup(props, { slots }) {
    return () => h('p', { class: cx('font-semibold leading-snug', props.class) }, slots.default?.())
  },
})

export const GlassToastDescription = defineComponent({
  name: 'GlassToastDescription',
  props: { class: { type: String, default: '' } },
  setup(props, { slots }) {
    return () => h('p', { class: cx('text-sm leading-relaxed opacity-70', props.class) }, slots.default?.())
  },
})

export const GlassToastAction = defineComponent({
  name: 'GlassToastAction',
  props: { class: { type: String, default: '' } },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        'button',
        {
          ...attrs,
          type: 'button',
          class: cx('shrink-0 rounded-full bg-current/10 px-3 py-1 text-sm font-semibold hover:bg-current/15', props.class),
        },
        slots.default?.(),
      )
  },
})

export const GlassToastClose = defineComponent({
  name: 'GlassToastClose',
  props: { class: { type: String, default: '' } },
  setup(props, { slots }) {
    const ctx = inject(ItemKey, null)
    return () =>
      h(
        'button',
        {
          type: 'button',
          'aria-label': 'Close',
          class: cx('ml-1 shrink-0 rounded-full p-1 opacity-60 hover:opacity-100', props.class),
          onClick: () => ctx?.dismiss(ctx.toast.id),
        },
        slots.default?.() ?? '×',
      )
  },
})

export default GlassToaster
