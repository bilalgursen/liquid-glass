import { Teleport, computed, defineComponent, h, inject, provide, ref, type InjectionKey, type PropType, type Ref } from 'vue'

import { cx } from '../core/cx'
import { useMounted } from '../core/mounted'
import type { GlassTempo } from '../core/upstream'
import type { PopupAlign, PopupSide } from '../core/place'
import GlassPopupAnchor from './GlassPopupAnchor.vue'
import GlassPopupSurface from './GlassPopupSurface.vue'
import { spellLabel } from './GlassPopupText'
import {
  OVER_CENTER,
  OVER_EDGE,
  injectGlassPopup,
  provideGlassPopup,
  useDismiss,
  useFloatingPanel,
  useGlassPopup,
  usePopupPresence,
  type GlassPopup,
  type GlassPopupFrom,
} from './popup'

type PopoverCtx = {
  open: Ref<boolean>
  setOpen: (v: boolean) => void
  trigger: Ref<HTMLElement | null>
  from: GlassPopupFrom
}
const Key: InjectionKey<PopoverCtx> = Symbol('GlassPopover')

const TRIGGER =
  'inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 text-[15px] font-medium whitespace-nowrap text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0'

const OVER = { center: OVER_CENTER, edge: OVER_EDGE }

export const GlassPopover = defineComponent({
  name: 'GlassPopover',
  props: {
    open: { type: Boolean, default: undefined },
    from: { type: String as PropType<GlassPopupFrom>, default: 'bottom' },
    tempo: { type: String as PropType<GlassTempo> },
    modal: { type: Boolean, default: false },
  },
  emits: ['update:open'],
  setup(props, { slots, emit }) {
    const popup = useGlassPopup({ opening: 'morph', from: props.from, tempo: props.tempo })
    const uncontrolled = ref(false)
    const open = computed({
      get: () => (props.open !== undefined ? props.open : uncontrolled.value),
      set: (v) => {
        uncontrolled.value = v
        emit('update:open', v)
      },
    })
    const trigger = ref<HTMLElement | null>(null)
    provideGlassPopup(popup)
    provide(Key, {
      open,
      setOpen: (v) => {
        open.value = v
      },
      trigger,
      from: props.from,
    })
    return () => slots.default?.()
  },
})

export const GlassPopoverTrigger = defineComponent({
  name: 'GlassPopoverTrigger',
  props: { class: { type: String, default: '' }, disabled: { type: Boolean, default: false } },
  setup(props, { slots, attrs }) {
    const ctx = inject(Key, null)
    const popup = injectGlassPopup()
    return () => {
      if (!ctx) return slots.default?.()
      return h(
        'button',
        {
          ...attrs,
          type: 'button',
          disabled: props.disabled,
          'data-glass-host': '',
          class: cx(TRIGGER, props.class),
          'aria-haspopup': 'dialog',
          'aria-expanded': ctx.open.value ? 'true' : 'false',
          ref: (el: Element | { $el?: Element } | null) => {
            ctx.trigger.value = el instanceof HTMLElement ? el : ((el as { $el?: HTMLElement })?.$el ?? null)
          },
          onClick: () => {
            if (!props.disabled) ctx.setOpen(!ctx.open.value)
          },
        },
        [popup ? h(GlassPopupAnchor, { popup }) : null, h('span', { class: 'inline-flex items-center gap-[inherit]' }, spellLabel(slots.default?.()))],
      )
    }
  },
})

export const GlassPopoverContent = defineComponent({
  name: 'GlassPopoverContent',
  props: {
    class: { type: String, default: '' },
    over: { type: String as PropType<'center' | 'edge'>, default: 'center' },
    side: { type: String as PropType<PopupSide>, default: 'bottom' },
    align: { type: String as PropType<PopupAlign>, default: 'center' },
    sideOffset: { type: Number, default: undefined },
  },
  setup(props, { slots, attrs }) {
    const ctx = inject(Key, null)!
    const popup = injectGlassPopup()
    const panel = ref<HTMLElement | null>(null)
    const { present, ending, starting } = usePopupPresence(ctx.open, panel)
    const mounted = useMounted()
    useDismiss(ctx.open, () => ctx.setOpen(false), { panel, trigger: ctx.trigger })
    useFloatingPanel(present, ctx.trigger, panel, () => ({
      side: props.over === 'center' ? 'bottom' : props.side,
      align: props.align,
      sideOffset: props.sideOffset ?? 0,
    }))
    return () => {
      if (!mounted.value || !present.value) return null
      return h(Teleport, { to: 'body' }, [
        h(
          'div',
          {
            ...attrs,
            ref: panel,
            role: 'dialog',
            'data-glass-popup': '',
            'data-glass-skip': '',
            'data-open': ctx.open.value && !ending.value ? '' : undefined,
            'data-starting-style': starting.value ? '' : undefined,
            'data-ending-style': ending.value ? '' : undefined,
            class: cx(
              'group/glass w-72 max-w-[calc(100vw-1rem)] rounded-[26px] p-4 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900',
              props.sideOffset === undefined ? OVER[props.over] : '',
              props.class,
            ),
          },
          [
            popup ? h(GlassPopupSurface, { popup }) : null,
            h('div', { 'data-glass-list': '', class: 'flex flex-col gap-3' }, slots.default?.()),
          ],
        ),
      ])
    }
  },
})

export const GlassPopoverTitle = defineComponent({
  name: 'GlassPopoverTitle',
  props: { class: { type: String, default: '' } },
  setup(props, { slots, attrs }) {
    return () => h('h2', { ...attrs, class: cx('px-1 text-base font-semibold tracking-tight', props.class) }, slots.default?.())
  },
})

export const GlassPopoverDescription = defineComponent({
  name: 'GlassPopoverDescription',
  props: { class: { type: String, default: '' } },
  setup(props, { slots, attrs }) {
    return () => h('p', { ...attrs, class: cx('-mt-2 px-1 text-sm leading-relaxed opacity-70', props.class) }, slots.default?.())
  },
})

const LOOK = {
  quiet: 'bg-current/10 hover:bg-current/15',
  solid:
    'bg-neutral-900 text-white hover:bg-neutral-800 group-data-[glass-tone=dark]/glass:bg-white group-data-[glass-tone=dark]/glass:text-neutral-900 group-data-[glass-tone=dark]/glass:hover:bg-neutral-200',
}

export const GlassPopoverClose = defineComponent({
  name: 'GlassPopoverClose',
  props: {
    class: { type: String, default: '' },
    variant: { type: String as PropType<'quiet' | 'solid'>, default: 'quiet' },
  },
  setup(props, { slots, attrs }) {
    const ctx = inject(Key, null)
    return () =>
      h(
        'button',
        {
          ...attrs,
          type: 'button',
          'data-glass-pick': '',
          class: cx(
            'inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold whitespace-nowrap outline-none transition-[background-color,scale] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.97] motion-reduce:active:scale-100 [&_svg]:size-4 [&_svg]:shrink-0',
            LOOK[props.variant],
            props.class,
          ),
          onClick: (event: MouseEvent) => {
            ;(attrs.onClick as ((e: MouseEvent) => void) | undefined)?.(event)
            ctx?.setOpen(false)
          },
        },
        slots.default?.(),
      )
  },
})

export default GlassPopover
