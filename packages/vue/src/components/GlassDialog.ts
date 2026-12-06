import { Teleport, computed, defineComponent, h, inject, nextTick, provide, ref, watch, type InjectionKey, type PropType, type Ref } from 'vue'

import { cx } from '../core/cx'
import { mergeChild } from '../core/as-child'
import { focusableIn, trapTab } from '../core/focus'
import { useMounted } from '../core/mounted'
import type { GlassMaterial, GlassOptics } from '../core/glass-layer-core.generated'
import type { GlassButtonSize } from './GlassButton.vue'
import GlassButton from './GlassButton.vue'
import GlassCard from './GlassCard.vue'

type DialogCtx = {
  open: Ref<boolean>
  setOpen: (v: boolean, returnValue?: string) => void
  alert: boolean
  modal: boolean
  titleId: string
  descriptionId: string
}
const Key: InjectionKey<DialogCtx> = Symbol('GlassDialog')

const DIM = 0.3
const TINT = 0.6
const BLUR = 10.25
const PANE: GlassOptics = { borderColor: '#000000', borderAlpha: 0.08, borderWidth: 0.3, frostMix: 0.89, frostEdge: 1.15, bendDepth: 0.7, bendCurve: 12 }
const PANE_DARK = { tintColor: '#000000', borderColor: '#ffffff', borderAlpha: 0.79 }
const MOTION =
  '[transition:opacity_.2s_ease-out,scale_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)] data-[starting-style]:scale-[0.92] data-[starting-style]:opacity-0 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[ending-style]:[transition:opacity_.15s_cubic-bezier(0.23,1,0.32,1),scale_.15s_cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100!'
const ACTION =
  'inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold whitespace-nowrap outline-none transition-[background-color,scale] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.97] motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-40 data-[pending]:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0'
const LOOK = {
  quiet: 'bg-current/10 hover:bg-current/15',
  solid:
    'bg-neutral-900 text-white hover:bg-neutral-800 group-data-[glass-tone=dark]/glass:bg-white group-data-[glass-tone=dark]/glass:text-neutral-900 group-data-[glass-tone=dark]/glass:hover:bg-neutral-200',
  destructive: 'bg-red-600 text-white hover:bg-red-700',
}

export const GlassDialog = defineComponent({
  name: 'GlassDialog',
  props: {
    open: { type: Boolean, default: undefined },
    alert: { type: Boolean, default: false },
    modal: { type: Boolean, default: true },
  },
  emits: ['update:open', 'openChange'],
  setup(props, { slots, emit }) {
    const uncontrolled = ref(false)
    const open = computed({
      get: () => (props.open !== undefined ? props.open : uncontrolled.value),
      set: (v) => {
        uncontrolled.value = v
        emit('update:open', v)
        emit('openChange', v)
      },
    })
    const uid = Math.random().toString(36).slice(2, 8)
    provide(Key, {
      open,
      setOpen: (v) => {
        open.value = v
      },
      alert: props.alert,
      modal: props.modal,
      titleId: `lg-dialog-title-${uid}`,
      descriptionId: `lg-dialog-desc-${uid}`,
    })
    return () => slots.default?.()
  },
})

export const GlassDialogTrigger = defineComponent({
  name: 'GlassDialogTrigger',
  props: {
    asChild: { type: Boolean, default: false },
    class: { type: String, default: '' },
    material: { type: String as PropType<GlassMaterial> },
    size: { type: String as PropType<GlassButtonSize> },
    iconPosition: { type: String as PropType<'start' | 'end'> },
    tint: { type: Number },
    pull: { type: Boolean },
  },
  setup(props, { slots }) {
    const ctx = inject(Key, null)
    const onClick = () => ctx?.setOpen(true)
    return () => {
      if (props.asChild) return mergeChild(slots.default?.(), { onClick })
      return h(
        GlassButton,
        { material: props.material, size: props.size, iconPosition: props.iconPosition, tint: props.tint, pull: props.pull, class: props.class, onClick },
        () => slots.default?.(),
      )
    }
  },
})

export const GlassDialogContent = defineComponent({
  name: 'GlassDialogContent',
  props: {
    class: { type: String, default: '' },
    dim: { type: Number, default: DIM },
    tint: { type: Number, default: TINT },
    blur: { type: Number, default: BLUR },
    optics: { type: Object as PropType<GlassOptics> },
    inline: { type: Boolean, default: false },
  },
  setup(props, { slots, attrs }) {
    const ctx = inject(Key)!
    const panel = ref<HTMLElement | null>(null)
    const present = ref(ctx.open.value)
    const ending = ref(false)
    const starting = ref(false)
    const mounted = useMounted()
    let previous: HTMLElement | null = null
    let token = 0

    watch(
      () => ctx.open.value,
      async (next) => {
        const n = ++token
        if (next) {
          ending.value = false
          present.value = true
          starting.value = true
          previous = (document.activeElement as HTMLElement) ?? null
          await nextTick()
          requestAnimationFrame(() => {
            if (n !== token) return
            starting.value = false
            const root = panel.value
            const first = root ? focusableIn(root)[0] : null
            ;(first ?? root)?.focus()
          })
          return
        }
        if (!present.value) return
        ending.value = true
        await new Promise((r) => setTimeout(r, 180))
        if (n !== token) return
        present.value = false
        ending.value = false
        previous?.focus?.()
        previous = null
      },
      { flush: 'sync' },
    )

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (ctx.alert) return
        event.preventDefault()
        event.stopPropagation()
        ctx.setOpen(false)
        return
      }
      if (panel.value) trapTab(event, panel.value)
    }

    const onBackdrop = () => {
      if (!ctx.alert && ctx.modal) ctx.setOpen(false)
    }

    return () => {
      if (!mounted.value || !present.value) return null
      const glass: GlassOptics = {
        ...PANE,
        ...props.optics,
        dark: { ...PANE_DARK, ...(props.optics?.borderColor ? { borderColor: props.optics.borderColor } : null), ...(props.optics?.borderAlpha !== undefined ? { borderAlpha: props.optics.borderAlpha } : null), ...props.optics?.dark },
      }
      const place = props.inline ? 'absolute z-50' : 'fixed'
      const within = props.inline ? 'max-h-[calc(100%-2rem)]' : 'max-h-[calc(100dvh-2rem)]'
      const node = h('div', { class: props.inline ? 'relative' : undefined }, [
        ctx.modal !== false && props.dim > 0
          ? h('div', {
              'data-glass-skip': '',
              'data-ending-style': ending.value ? '' : undefined,
              'data-starting-style': starting.value ? '' : undefined,
              class: `${place} inset-0 m-0 size-auto border-0 bg-black/(--glass-dialog-dim) p-0 transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:opacity-0`,
              style: { '--glass-dialog-dim': `${Math.min(1, props.dim) * 100}%` },
              onClick: onBackdrop,
            })
          : null,
        h(
          'div',
          {
            ...attrs,
            ref: panel,
            role: ctx.alert ? 'alertdialog' : 'dialog',
            'aria-modal': ctx.modal !== false ? 'true' : undefined,
            'aria-labelledby': ctx.titleId,
            'aria-describedby': ctx.descriptionId,
            tabindex: -1,
            'data-glass-skip': '',
            'data-open': ctx.open.value && !ending.value ? '' : undefined,
            'data-starting-style': starting.value ? '' : undefined,
            'data-ending-style': ending.value ? '' : undefined,
            class: cx(place, 'inset-0 m-auto flex h-fit', within, 'w-[min(28rem,calc(100%-2rem))] outline-none', MOTION),
            onKeydown: onKey,
          },
          [
            h(
              GlassCard,
              {
                tint: props.tint,
                blur: props.blur,
                optics: glass,
                class: cx('group/glass flex h-fit w-full flex-col gap-4 overflow-visible! p-6 text-[15px]', props.class),
              },
              () => [
                h('span', { 'aria-hidden': 'true', class: 'pointer-events-none absolute inset-0 -z-[3] rounded-[inherit] shadow-[0_28px_70px_rgb(0_0_0/0.16)]' }),
                slots.default?.(),
              ],
            ),
          ],
        ),
      ])
      return props.inline ? node : h(Teleport, { to: 'body' }, [node])
    }
  },
})

export const GlassDialogTitle = defineComponent({
  name: 'GlassDialogTitle',
  props: { class: { type: String, default: '' } },
  setup(props, { slots }) {
    const ctx = inject(Key, null)
    return () => h('h2', { id: ctx?.titleId, class: cx('text-lg leading-snug font-semibold tracking-tight', props.class) }, slots.default?.())
  },
})

export const GlassDialogDescription = defineComponent({
  name: 'GlassDialogDescription',
  props: { class: { type: String, default: '' } },
  setup(props, { slots }) {
    const ctx = inject(Key, null)
    return () => h('p', { id: ctx?.descriptionId, class: cx('-mt-2.5 text-sm leading-relaxed opacity-70', props.class) }, slots.default?.())
  },
})

export const GlassDialogFooter = defineComponent({
  name: 'GlassDialogFooter',
  props: { class: { type: String, default: '' } },
  setup(props, { slots, attrs }) {
    return () => h('div', { ...attrs, class: cx('mt-2 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', props.class) }, slots.default?.())
  },
})

export const GlassDialogClose = defineComponent({
  name: 'GlassDialogClose',
  props: {
    variant: { type: String as PropType<'quiet' | 'solid' | 'destructive'>, default: 'quiet' },
    class: { type: String, default: '' },
    type: { type: String as PropType<'button' | 'submit' | 'reset'>, default: 'button' },
    value: { type: String, default: undefined },
  },
  setup(props, { slots, attrs }) {
    const ctx = inject(Key, null)
    return () =>
      h(
        'button',
        {
          ...attrs,
          type: props.type,
          'data-glass-pick': '',
          value: props.value,
          class: cx(ACTION, LOOK[props.variant], props.class),
          onClick: (event: MouseEvent) => {
            if (props.type === 'submit') return
            ;(attrs.onClick as ((e: MouseEvent) => void) | undefined)?.(event)
            ctx?.setOpen(false)
          },
        },
        slots.default?.(),
      )
  },
})

export default GlassDialog
