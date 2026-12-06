import { Teleport, computed, defineComponent, h, inject, provide, ref, type InjectionKey, type PropType, type Ref } from 'vue'

import { cx } from '../core/cx'
import { mergeChild } from '../core/as-child'
import { rove } from '../core/focus'
import { useMounted } from '../core/mounted'
import type { PopupAlign, PopupSide } from '../core/place'
import type { GlassTempo } from '../core/upstream'
import GlassPopupAnchor from './GlassPopupAnchor.vue'
import GlassPopupSurface from './GlassPopupSurface.vue'
import { SURFACE_CARD, injectGlassPopup, provideGlassPopup, useDismiss, useFloatingPanel, useGlassPopup, usePopupPresence, type GlassPopup } from './popup'
import GlassCard from './GlassCard.vue'

type MenuCtx = {
  open: Ref<boolean>
  setOpen: (v: boolean) => void
  trigger: Ref<HTMLElement | null>
  popup: GlassPopup
  highlight: Ref<HTMLElement | null>
}
const Key: InjectionKey<MenuCtx> = Symbol('GlassMenu')

const TRIGGER =
  'inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 text-[15px] font-medium whitespace-nowrap text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0'
const ROW =
  'relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-current/10 [&_svg]:size-4 [&_svg]:shrink-0'
const SURFACE = 'min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900'

function menuItems(panel: HTMLElement | null) {
  if (!panel) return []
  return [...panel.querySelectorAll<HTMLElement>('[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]')].filter((el) => el.getAttribute('data-disabled') == null && !el.closest('[data-glass-sub][data-closed]'))
}

function wireHighlight(panel: HTMLElement | null, highlight: Ref<HTMLElement | null>) {
  for (const el of menuItems(panel)) {
    const on = el === highlight.value
    el.tabIndex = on ? 0 : -1
    if (on) el.dataset.highlighted = ''
    else delete el.dataset.highlighted
  }
}

export const GlassMenu = defineComponent({
  name: 'GlassMenu',
  props: {
    open: { type: Boolean, default: undefined },
    tempo: { type: String as PropType<GlassTempo> },
  },
  emits: ['update:open'],
  setup(props, { slots, emit }) {
    const popup = useGlassPopup({ opening: 'grow', tempo: props.tempo })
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
    provide(Key, { open, setOpen: (v) => (open.value = v), trigger, popup, highlight })
    return () => slots.default?.()
  },
})

export const GlassMenuTrigger = defineComponent({
  name: 'GlassMenuTrigger',
  props: {
    class: { type: String, default: '' },
    asChild: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  },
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
        onClick: (event: MouseEvent) => {
          ;(attrs.onClick as ((e: MouseEvent) => void) | undefined)?.(event)
          if (!props.disabled) ctx.setOpen(!ctx.open.value)
        },
      }
      if (props.asChild) return mergeChild(slots.default?.(), extra)
      return h(
        'button',
        { ...extra, type: 'button', 'data-glass-host': '', class: cx(TRIGGER, props.class) },
        [popup ? h(GlassPopupAnchor, { popup }) : null, h('span', { class: 'inline-flex items-center gap-[inherit]' }, slots.default?.())],
      )
    }
  },
})

export const GlassMenuContent = defineComponent({
  name: 'GlassMenuContent',
  props: {
    class: { type: String, default: '' },
    side: { type: String as PropType<PopupSide>, default: 'bottom' },
    align: { type: String as PropType<PopupAlign>, default: 'start' },
    sideOffset: { type: Number, default: 8 },
  },
  setup(props, { slots, attrs }) {
    const ctx = inject(Key)!
    const popup = injectGlassPopup()
    const panel = ref<HTMLElement | null>(null)
    const { present, ending, starting } = usePopupPresence(ctx.open, panel)
    const mounted = useMounted()
    useDismiss(ctx.open, () => ctx.setOpen(false), { panel, trigger: ctx.trigger })
    useFloatingPanel(present, ctx.trigger, panel, () => ({ side: props.side, align: props.align, sideOffset: props.sideOffset }))

    const onKey = (event: KeyboardEvent) => {
      const items = menuItems(panel.value)
      if (event.key === 'Escape') {
        event.preventDefault()
        ctx.setOpen(false)
        ctx.trigger.value?.focus()
        return
      }
      const next = rove(items, ctx.highlight.value, event.key)
      if (next) {
        event.preventDefault()
        ctx.highlight.value = next
        wireHighlight(panel.value, ctx.highlight)
        next.focus()
      } else if (event.key.length === 1 && !event.metaKey && !event.ctrlKey) {
        const ch = event.key.toLowerCase()
        const found = items.find((el) => (el.textContent ?? '').trim().toLowerCase().startsWith(ch))
        if (found) {
          event.preventDefault()
          ctx.highlight.value = found
          wireHighlight(panel.value, ctx.highlight)
          found.focus()
        }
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
                const items = menuItems(el as HTMLElement)
                if (!ctx.highlight.value || !items.includes(ctx.highlight.value)) ctx.highlight.value = items[0] ?? null
                wireHighlight(el as HTMLElement, ctx.highlight)
                requestAnimationFrame(() => ctx.highlight.value?.focus())
              }
            },
            role: 'menu',
            'data-glass-popup': '',
            'data-glass-skip': '',
            'data-open': ctx.open.value && !ending.value ? '' : undefined,
            'data-starting-style': starting.value ? '' : undefined,
            'data-ending-style': ending.value ? '' : undefined,
            class: cx('group/glass', SURFACE, props.class),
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

function useItem() {
  const ctx = inject(Key, null)
  return {
    ctx,
    closeAnd: (fn?: () => void) => {
      fn?.()
      ctx?.setOpen(false)
      ctx?.trigger.value?.focus()
    },
  }
}

export const GlassMenuItem = defineComponent({
  name: 'GlassMenuItem',
  props: {
    class: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
    destructive: { type: Boolean, default: false },
  },
  emits: ['select'],
  setup(props, { slots, attrs, emit }) {
    const { ctx, closeAnd } = useItem()
    return () =>
      h(
        'div',
        {
          ...attrs,
          role: 'menuitem',
          tabindex: -1,
          'data-disabled': props.disabled ? '' : undefined,
          'data-destructive': props.destructive ? '' : undefined,
          class: cx(ROW, props.destructive && 'data-[destructive]:text-red-600 group-data-[glass-tone=dark]/glass:data-[destructive]:text-red-400', props.class),
          onClick: () => {
            if (!props.disabled) closeAnd(() => emit('select'))
          },
          onMouseenter: (event: MouseEvent) => {
            if (props.disabled || !ctx) return
            ctx.highlight.value = event.currentTarget as HTMLElement
            wireHighlight((event.currentTarget as HTMLElement).closest('[role=menu]'), ctx.highlight)
          },
        },
        slots.default?.(),
      )
  },
})

export const GlassMenuCheckboxItem = defineComponent({
  name: 'GlassMenuCheckboxItem',
  props: {
    class: { type: String, default: '' },
    checked: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:checked', 'checkedChange'],
  setup(props, { slots, emit }) {
    const { ctx } = useItem()
    const toggle = () => {
      if (props.disabled) return
      emit('update:checked', !props.checked)
      emit('checkedChange', !props.checked)
    }
    return () =>
      h(
        'div',
        {
          role: 'menuitemcheckbox',
          tabindex: -1,
          'aria-checked': props.checked ? 'true' : 'false',
          'data-disabled': props.disabled ? '' : undefined,
          class: cx(ROW, props.class),
          onClick: toggle,
          onKeydown: (e: KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              toggle()
            }
          },
          onMouseenter: (event: MouseEvent) => {
            if (props.disabled || !ctx) return
            ctx.highlight.value = event.currentTarget as HTMLElement
            wireHighlight((event.currentTarget as HTMLElement).closest('[role=menu]'), ctx.highlight)
          },
        },
        [h('span', { 'aria-hidden': 'true', class: 'w-4' }, props.checked ? '✓' : ''), slots.default?.()],
      )
  },
})

const RadioKey: InjectionKey<{ value: Ref<string>; set: (v: string) => void }> = Symbol('GlassMenuRadio')

export const GlassMenuRadioGroup = defineComponent({
  name: 'GlassMenuRadioGroup',
  props: { class: { type: String, default: '' }, modelValue: { type: String, default: '' } },
  emits: ['update:modelValue'],
  setup(props, { slots, emit }) {
    const value = computed({
      get: () => props.modelValue,
      set: (v) => emit('update:modelValue', v),
    })
    provide(RadioKey, { value, set: (v) => (value.value = v) })
    return () => h('div', { role: 'group', class: props.class }, slots.default?.())
  },
})

export const GlassMenuRadioItem = defineComponent({
  name: 'GlassMenuRadioItem',
  props: { class: { type: String, default: '' }, value: { type: String, required: true }, disabled: { type: Boolean, default: false } },
  setup(props, { slots }) {
    const group = inject(RadioKey, null)
    const { ctx } = useItem()
    return () => {
      const checked = group?.value.value === props.value
      return h(
        'div',
        {
          role: 'menuitemradio',
          tabindex: -1,
          'aria-checked': checked ? 'true' : 'false',
          'data-disabled': props.disabled ? '' : undefined,
          class: cx(ROW, props.class),
          onClick: () => {
            if (!props.disabled) group?.set(props.value)
          },
          onMouseenter: (event: MouseEvent) => {
            if (props.disabled || !ctx) return
            ctx.highlight.value = event.currentTarget as HTMLElement
            wireHighlight((event.currentTarget as HTMLElement).closest('[role=menu]'), ctx.highlight)
          },
        },
        [h('span', { 'aria-hidden': 'true', class: 'w-4' }, checked ? '●' : '○'), slots.default?.()],
      )
    }
  },
})

export const GlassMenuGroup = defineComponent({
  name: 'GlassMenuGroup',
  props: { class: { type: String, default: '' } },
  setup(props, { slots }) {
    return () => h('div', { role: 'group', class: props.class }, slots.default?.())
  },
})

export const GlassMenuLabel = defineComponent({
  name: 'GlassMenuLabel',
  props: { class: { type: String, default: '' } },
  setup(props, { slots }) {
    return () => h('div', { class: cx('px-3.5 py-1.5 text-xs font-medium opacity-60', props.class) }, slots.default?.())
  },
})

export const GlassMenuShortcut = defineComponent({
  name: 'GlassMenuShortcut',
  props: { class: { type: String, default: '' } },
  setup(props, { slots }) {
    return () => h('span', { class: cx('ml-auto pl-4 text-xs tracking-widest opacity-50', props.class) }, slots.default?.())
  },
})

export const GlassMenuSeparator = defineComponent({
  name: 'GlassMenuSeparator',
  props: { class: { type: String, default: '' } },
  setup(props) {
    return () => h('div', { role: 'separator', 'data-glass-item': '', class: cx('mx-3.5 my-1 h-px shrink-0 bg-current/15', props.class) })
  },
})

type SubCtx = { open: Ref<boolean>; trigger: Ref<HTMLElement | null> }
const SubKey: InjectionKey<SubCtx> = Symbol('GlassMenuSub')

export const GlassMenuSub = defineComponent({
  name: 'GlassMenuSub',
  setup(_, { slots }) {
    const open = ref(false)
    const trigger = ref<HTMLElement | null>(null)
    provide(SubKey, { open, trigger })
    return () => h('div', { 'data-glass-sub': '', 'data-closed': open.value ? undefined : '' }, slots.default?.())
  },
})

export const GlassMenuSubTrigger = defineComponent({
  name: 'GlassMenuSubTrigger',
  props: { class: { type: String, default: '' }, disabled: { type: Boolean, default: false } },
  setup(props, { slots }) {
    const sub = inject(SubKey, null)
    const { ctx } = useItem()
    return () =>
      h(
        'div',
        {
          role: 'menuitem',
          tabindex: -1,
          'aria-haspopup': 'menu',
          'aria-expanded': sub?.open.value ? 'true' : 'false',
          'data-disabled': props.disabled ? '' : undefined,
          class: cx(ROW, props.class),
          ref: (el: Element | { $el?: Element } | null) => {
            if (sub) sub.trigger.value = el instanceof HTMLElement ? el : ((el as { $el?: HTMLElement })?.$el ?? null)
          },
          onClick: () => {
            if (!props.disabled && sub) sub.open.value = !sub.open.value
          },
          onKeydown: (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              if (sub) sub.open.value = true
            }
          },
          onMouseenter: (event: MouseEvent) => {
            if (props.disabled) return
            if (ctx) {
              ctx.highlight.value = event.currentTarget as HTMLElement
              wireHighlight((event.currentTarget as HTMLElement).closest('[role=menu]'), ctx.highlight)
            }
            if (sub) sub.open.value = true
          },
        },
        [slots.default?.(), h('span', { 'aria-hidden': 'true', class: 'ml-auto opacity-60' }, '›')],
      )
  },
})

export const GlassMenuSubContent = defineComponent({
  name: 'GlassMenuSubContent',
  props: { class: { type: String, default: '' }, sideOffset: { type: Number, default: 14 }, alignOffset: { type: Number, default: -6 } },
  setup(props, { slots }) {
    const sub = inject(SubKey, null)
    const panel = ref<HTMLElement | null>(null)
    const mounted = useMounted()
    const open = computed(() => sub?.open.value ?? false)
    useFloatingPanel(open, sub?.trigger ?? ref(null), panel, () => ({ side: 'right', align: 'start', sideOffset: props.sideOffset }))
    return () => {
      if (!mounted.value || !sub?.open.value) return null
      return h(Teleport, { to: 'body' }, [
        h(
          'div',
          {
            ref: panel,
            role: 'menu',
            'data-glass-popup': '',
            'data-open': '',
            class: cx('group/glass', SURFACE, props.class),
            style: { marginTop: `${props.alignOffset}px` },
            onKeydown: (e: KeyboardEvent) => {
              if (e.key === 'ArrowLeft' || e.key === 'Escape') {
                e.preventDefault()
                e.stopPropagation()
                sub.open.value = false
                sub.trigger.value?.focus()
              }
            },
          },
          [h(GlassCard, { ...SURFACE_CARD, class: 'contents' }, () => slots.default?.())],
        ),
      ])
    }
  },
})

export default GlassMenu
