import { Teleport, computed, defineComponent, h, inject, provide, ref, type InjectionKey, type PropType, type Ref } from 'vue'

import { cx } from '../core/cx'
import { mergeChild } from '../core/as-child'
import { rove } from '../core/focus'
import { useMounted } from '../core/mounted'
import type { PopupAlign, PopupSide } from '../core/place'
import type { GlassTempo } from '../core/upstream'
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

type Over = 'center' | 'edge' | undefined
type DropCtx = {
  open: Ref<boolean>
  setOpen: (v: boolean) => void
  trigger: Ref<HTMLElement | null>
  popup: GlassPopup
  over: Over
  highlight: Ref<HTMLElement | null>
}
const Key: InjectionKey<DropCtx> = Symbol('GlassDropdownMenu')

const TRIGGER =
  'inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 text-sm font-semibold whitespace-nowrap text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0'
const ROW =
  'relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-current/10 data-[destructive]:text-red-600 group-data-[glass-tone=dark]/glass:data-[destructive]:text-red-400 [&_svg]:size-4 [&_svg]:shrink-0'

function itemsIn(panel: HTMLElement | null) {
  return panel ? [...panel.querySelectorAll<HTMLElement>('[role="menuitem"]')].filter((el) => el.getAttribute('data-disabled') == null) : []
}
function paint(panel: HTMLElement | null, highlight: Ref<HTMLElement | null>) {
  for (const el of itemsIn(panel)) {
    el.tabIndex = el === highlight.value ? 0 : -1
    if (el === highlight.value) el.dataset.highlighted = ''
    else delete el.dataset.highlighted
  }
}

export const GlassDropdownMenu = defineComponent({
  name: 'GlassDropdownMenu',
  props: {
    open: { type: Boolean, default: undefined },
    over: { type: String as PropType<'center' | 'edge'> },
    from: { type: String as PropType<GlassPopupFrom>, default: 'top' },
    tempo: { type: String as PropType<GlassTempo> },
  },
  emits: ['update:open'],
  setup(props, { slots, emit }) {
    const popup = useGlassPopup({ opening: props.over ? 'morph' : 'stretch', from: props.from, tempo: props.tempo })
    const uncontrolled = ref(false)
    const open = computed({
      get: () => (props.open !== undefined ? props.open : uncontrolled.value),
      set: (v) => {
        uncontrolled.value = v
        emit('update:open', v)
      },
    })
    const trigger = ref<HTMLElement | null>(null)
    const highlight = ref<HTMLElement | null>(null)
    provideGlassPopup(popup)
    provide(Key, { open, setOpen: (v) => (open.value = v), trigger, popup, over: props.over, highlight })
    return () => slots.default?.()
  },
})

export const GlassDropdownMenuTrigger = defineComponent({
  name: 'GlassDropdownMenuTrigger',
  props: { class: { type: String, default: '' }, asChild: { type: Boolean, default: false }, disabled: { type: Boolean, default: false } },
  setup(props, { slots, attrs }) {
    const ctx = inject(Key, null)
    const popup = injectGlassPopup()
    return () => {
      if (!ctx) return slots.default?.()
      const extra = {
        ...attrs,
        'aria-haspopup': 'menu' as const,
        'aria-expanded': ctx.open.value ? 'true' : 'false',
        disabled: props.disabled || undefined,
        ref: (el: Element | { $el?: Element } | null) => {
          ctx.trigger.value = el instanceof HTMLElement ? el : ((el as { $el?: HTMLElement })?.$el ?? null)
        },
        onClick: () => {
          if (!props.disabled) ctx.setOpen(!ctx.open.value)
        },
      }
      if (props.asChild) return mergeChild(slots.default?.(), extra)
      return h(
        'button',
        { ...extra, type: 'button', 'data-glass-host': '', class: cx(TRIGGER, props.class) },
        [popup ? h(GlassPopupAnchor, { popup }) : null, h('span', { class: 'inline-flex items-center gap-[inherit]' }, ctx.over ? spellLabel(slots.default?.()) : slots.default?.())],
      )
    }
  },
})

export const GlassDropdownMenuContent = defineComponent({
  name: 'GlassDropdownMenuContent',
  props: {
    class: { type: String, default: '' },
    side: { type: String as PropType<PopupSide>, default: 'bottom' },
    align: { type: String as PropType<PopupAlign>, default: 'center' },
    sideOffset: { type: Number, default: undefined },
  },
  setup(props, { slots, attrs }) {
    const ctx = inject(Key)!
    const popup = injectGlassPopup()
    const panel = ref<HTMLElement | null>(null)
    const { present, ending, starting } = usePopupPresence(ctx.open, panel)
    const mounted = useMounted()
    useDismiss(ctx.open, () => ctx.setOpen(false), { panel, trigger: ctx.trigger })
    const centered = ctx.over === 'center'
    useFloatingPanel(present, ctx.trigger, panel, () => ({
      side: centered ? 'bottom' : props.side,
      align: props.align,
      sideOffset: props.sideOffset ?? (ctx.over ? 0 : 12),
    }))
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        ctx.setOpen(false)
        ctx.trigger.value?.focus()
        return
      }
      const items = itemsIn(panel.value)
      const next = rove(items, ctx.highlight.value, event.key)
      if (next) {
        event.preventDefault()
        ctx.highlight.value = next
        paint(panel.value, ctx.highlight)
        next.focus()
      }
    }
    return () => {
      if (!mounted.value || !present.value) return null
      return h(Teleport, { to: 'body' }, [
        h(
          'div',
          {
            ...attrs,
            ref: (el: Element | { $el?: Element } | null) => {
              panel.value = el instanceof HTMLElement ? el : ((el as { $el?: HTMLElement })?.$el ?? null)
              if (el) {
                const items = itemsIn(el as HTMLElement)
                if (!ctx.highlight.value || !items.includes(ctx.highlight.value)) ctx.highlight.value = items[0] ?? null
                paint(el as HTMLElement, ctx.highlight)
                requestAnimationFrame(() => ctx.highlight.value?.focus())
              }
            },
            role: 'menu',
            'data-glass-popup': '',
            'data-glass-skip': '',
            'data-open': ctx.open.value && !ending.value ? '' : undefined,
            'data-starting-style': starting.value ? '' : undefined,
            'data-ending-style': ending.value ? '' : undefined,
            class: cx(
              'group/glass min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900',
              ctx.over && props.sideOffset === undefined ? (centered ? OVER_CENTER : OVER_EDGE) : '',
              props.class,
            ),
            tabindex: -1,
            onKeydown: onKey,
          },
          [
            popup ? h(GlassPopupSurface, { popup }) : null,
            h('div', { 'data-glass-list': '', class: 'flex flex-col' }, slots.default?.()),
          ],
        ),
      ])
    }
  },
})

export const GlassDropdownMenuItem = defineComponent({
  name: 'GlassDropdownMenuItem',
  props: { class: { type: String, default: '' }, disabled: { type: Boolean, default: false }, destructive: { type: Boolean, default: false } },
  emits: ['select'],
  setup(props, { slots, emit }) {
    const ctx = inject(Key, null)
    return () =>
      h(
        'div',
        {
          role: 'menuitem',
          tabindex: -1,
          'data-disabled': props.disabled ? '' : undefined,
          'data-destructive': props.destructive ? '' : undefined,
          class: cx(ROW, props.class),
          style: attrsStyle(slots),
          onClick: () => {
            if (props.disabled) return
            emit('select')
            ctx?.setOpen(false)
            ctx?.trigger.value?.focus()
          },
          onMouseenter: (event: MouseEvent) => {
            if (props.disabled || !ctx) return
            ctx.highlight.value = event.currentTarget as HTMLElement
            paint((event.currentTarget as HTMLElement).closest('[role=menu]'), ctx.highlight)
          },
        },
        slots.default?.(),
      )
  },
})

function attrsStyle(_slots: unknown): undefined {
  return undefined
}

export const GlassDropdownMenuSeparator = defineComponent({
  name: 'GlassDropdownMenuSeparator',
  props: { class: { type: String, default: '' } },
  setup(props) {
    return () => h('div', { role: 'separator', 'data-glass-item': '', class: cx('mx-3.5 my-1 h-px shrink-0 bg-current/15', props.class) })
  },
})

export default GlassDropdownMenu
