import { computed, defineComponent, h, inject, provide, ref, type InjectionKey, type PropType, type Ref } from 'vue'

import { cx } from '../core/cx'
import type { GlassOptics } from '../core/glass-layer-core.generated'
import type { GlassTempo } from '../core/upstream'
import GlassButton from './GlassButton.vue'
import GlassLayer from './GlassLayer.vue'

export type GlassAccordionVariant = 'pills' | 'tiles'

type AccordionCtx = {
  variant: GlassAccordionVariant
  type: 'single' | 'multiple'
  values: Ref<string[]>
  toggle: (value: string) => void
  items: Ref<string[]>
  register: (value: string) => void
  unregister: (value: string) => void
  tint: number
  blur: number
  optics?: GlassOptics
}
const Key: InjectionKey<AccordionCtx> = Symbol('GlassAccordion')
const ItemKey: InjectionKey<{ value: string; open: Ref<boolean> }> = Symbol('GlassAccordionItem')

const TINT = 0.6
const BLUR = 10.25
const OPTICS: GlassOptics = {
  borderColor: '#000000',
  borderAlpha: 0.08,
  borderWidth: 0.3,
  frostMix: 0.89,
  frostEdge: 1.15,
  saturation: 1.5,
  bendDepth: 0.7,
  bendCurve: 12,
  light: 0,
  cursorLight: false,
  shadow: 0,
  dark: { tintColor: '#000000', borderColor: '#ffffff', borderAlpha: 0.79 },
}

export const GlassAccordion = defineComponent({
  name: 'GlassAccordion',
  props: {
    class: { type: String, default: '' },
    variant: { type: String as PropType<GlassAccordionVariant>, default: 'pills' },
    bounce: { type: Boolean, default: true },
    tempo: { type: String as PropType<GlassTempo> },
    tint: { type: Number, default: TINT },
    blur: { type: Number, default: BLUR },
    optics: { type: Object as PropType<GlassOptics> },
    type: { type: String as PropType<'single' | 'multiple'>, default: 'single' },
    modelValue: { type: [String, Array] as PropType<string | string[] | null>, default: undefined },
    defaultValue: { type: [String, Array] as PropType<string | string[] | null>, default: undefined },
    collapsible: { type: Boolean, default: true },
  },
  emits: ['update:modelValue'],
  setup(props, { slots, emit }) {
    const initial = props.defaultValue
    const uncontrolled = ref<string[]>(Array.isArray(initial) ? initial : initial ? [initial] : [])
    const values = computed({
      get: () => {
        if (props.modelValue === undefined) return uncontrolled.value
        if (props.modelValue == null) return []
        return Array.isArray(props.modelValue) ? props.modelValue : [props.modelValue]
      },
      set: (next) => {
        uncontrolled.value = next
        emit('update:modelValue', props.type === 'multiple' ? next : (next[0] ?? null))
      },
    })
    const items = ref<string[]>([])
    const toggle = (value: string) => {
      const cur = values.value
      if (props.type === 'multiple') {
        values.value = cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value]
        return
      }
      if (cur.includes(value)) values.value = props.collapsible ? [] : cur
      else values.value = [value]
    }
    provide(Key, {
      variant: props.variant,
      type: props.type,
      values,
      toggle,
      items,
      register: (v) => {
        if (!items.value.includes(v)) items.value = [...items.value, v]
      },
      unregister: (v) => {
        items.value = items.value.filter((x) => x !== v)
      },
      tint: props.tint,
      blur: props.blur,
      optics: { ...OPTICS, ...props.optics, dark: { ...OPTICS.dark, ...props.optics?.dark } },
    })
    return () =>
      h(
        'div',
        {
          class: cx(props.variant === 'tiles' ? 'flex flex-col overflow-hidden rounded-[22px]' : 'flex flex-col gap-2', props.class),
          'data-variant': props.variant,
        },
        slots.default?.(),
      )
  },
})

export const GlassAccordionList = defineComponent({
  name: 'GlassAccordionList',
  props: { class: { type: String, default: '' } },
  setup(props, { slots, attrs }) {
    return () => h('div', { ...attrs, class: cx('flex flex-col gap-2', props.class) }, slots.default?.())
  },
})

export const GlassAccordionItem = defineComponent({
  name: 'GlassAccordionItem',
  props: { class: { type: String, default: '' }, value: { type: String, required: true } },
  setup(props, { slots }) {
    const ctx = inject(Key)!
    ctx.register(props.value)
    const open = computed(() => ctx.values.value.includes(props.value))
    provide(ItemKey, { value: props.value, open })
    return () => {
      const pills = ctx.variant === 'pills'
      return h(
        'div',
        {
          class: cx(
            'relative',
            pills ? 'overflow-hidden rounded-[22px]' : 'border-b border-current/10 last:border-b-0',
            open.value && pills ? 'shadow-sm' : '',
            props.class,
          ),
          'data-open': open.value ? '' : undefined,
          'data-glass-host': pills ? '' : undefined,
        },
        [
          pills ? h(GlassLayer, { material: 'clear', tint: ctx.tint, blur: ctx.blur, swell: false, optics: ctx.optics }) : null,
          slots.default?.(),
        ],
      )
    }
  },
})

export const GlassAccordionTrigger = defineComponent({
  name: 'GlassAccordionTrigger',
  props: { class: { type: String, default: '' } },
  setup(props, { slots }) {
    const ctx = inject(Key)!
    const item = inject(ItemKey)!
    return () =>
      h(
        'button',
        {
          type: 'button',
          class: cx('flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-[15px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF]', props.class),
          'aria-expanded': item.open.value ? 'true' : 'false',
          'aria-controls': `lg-acc-${item.value}`,
          id: `lg-acc-t-${item.value}`,
          onClick: () => ctx.toggle(item.value),
        },
        [
          h('span', { class: 'flex-1' }, slots.default?.()),
          h('span', { 'aria-hidden': 'true', class: cx('transition-transform', item.open.value && 'rotate-180') }, '▾'),
        ],
      )
  },
})

export const GlassAccordionContent = defineComponent({
  name: 'GlassAccordionContent',
  props: { class: { type: String, default: '' } },
  setup(props, { slots }) {
    const item = inject(ItemKey)!
    return () =>
      h(
        'div',
        {
          id: `lg-acc-${item.value}`,
          role: 'region',
          'aria-labelledby': `lg-acc-t-${item.value}`,
          hidden: !item.open.value,
          class: cx('px-4 pb-4 text-[15px] leading-relaxed', !item.open.value && 'hidden', props.class),
        },
        item.open.value ? slots.default?.() : undefined,
      )
  },
})

function useStep(delta: number) {
  const ctx = inject(Key)!
  return () => {
    const list = ctx.items.value
    if (!list.length) return
    const current = list.findIndex((v) => ctx.values.value.includes(v))
    const next = list[Math.min(list.length - 1, Math.max(0, (current < 0 ? 0 : current) + delta))]
    if (next) ctx.values.value = [next]
  }
}

export const GlassAccordionPrevious = defineComponent({
  name: 'GlassAccordionPrevious',
  props: { class: { type: String, default: '' } },
  setup(props, { slots, attrs }) {
    const step = useStep(-1)
    return () =>
      h(GlassButton, { ...attrs, class: props.class, onClick: step, 'aria-label': (attrs['aria-label'] as string) ?? 'Previous' }, () => slots.default?.() ?? 'Up')
  },
})

export const GlassAccordionNext = defineComponent({
  name: 'GlassAccordionNext',
  props: { class: { type: String, default: '' } },
  setup(props, { slots, attrs }) {
    const step = useStep(1)
    return () =>
      h(GlassButton, { ...attrs, class: props.class, onClick: step, 'aria-label': (attrs['aria-label'] as string) ?? 'Next' }, () => slots.default?.() ?? 'Down')
  },
})

export const GlassAccordionClose = defineComponent({
  name: 'GlassAccordionClose',
  props: { class: { type: String, default: '' } },
  setup(props, { slots, attrs }) {
    const ctx = inject(Key)!
    return () =>
      h(
        GlassButton,
        {
          ...attrs,
          class: props.class,
          onClick: () => {
            ctx.values.value = []
          },
          'aria-label': (attrs['aria-label'] as string) ?? 'Close',
        },
        () => slots.default?.() ?? 'Close',
      )
  },
})

export default GlassAccordion
