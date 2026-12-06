import { Teleport, computed, defineComponent, h, ref, type PropType } from 'vue'

import { cx } from '../core/cx'
import { rove } from '../core/focus'
import { useMounted } from '../core/mounted'
import type { GlassTempo } from '../core/upstream'
import GlassPopupAnchor from './GlassPopupAnchor.vue'
import GlassPopupSurface from './GlassPopupSurface.vue'
import { useDismiss, useFloatingPanel, useGlassPopup, usePopupPresence } from './popup'

export type GlassSelectOption = { value: string; label: string; disabled?: boolean }

export const GlassSelect = defineComponent({
  name: 'GlassSelect',
  props: {
    label: { type: [String, Object] as PropType<string>, required: true },
    options: { type: Array as PropType<GlassSelectOption[]>, required: true },
    modelValue: { type: String as PropType<string | null>, default: undefined },
    defaultValue: { type: String as PropType<string | null>, default: null },
    placeholder: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
    name: { type: String, default: undefined },
    tempo: { type: String as PropType<GlassTempo> },
    class: { type: String, default: '' },
  },
  emits: ['update:modelValue', 'valueChange'],
  setup(props, { emit, attrs }) {
    const popup = useGlassPopup({ matchWidth: true, tempo: props.tempo })
    const open = ref(false)
    const uncontrolled = ref(props.defaultValue)
    const value = computed({
      get: () => (props.modelValue !== undefined ? props.modelValue : uncontrolled.value),
      set: (v) => {
        uncontrolled.value = v
        emit('update:modelValue', v)
        emit('valueChange', v)
      },
    })
    const trigger = ref<HTMLElement | null>(null)
    const panel = ref<HTMLElement | null>(null)
    const active = ref<string | null>(value.value)
    const listId = `lg-select-${Math.random().toString(36).slice(2, 9)}`
    const { present, ending, starting } = usePopupPresence(open, panel)
    const mounted = useMounted()
    useDismiss(open, () => (open.value = false), { panel, trigger })
    useFloatingPanel(present, trigger, panel, () => ({ side: 'bottom', align: 'start', sideOffset: 12 }))

    const selected = computed(() => props.options.find((o) => o.value === value.value) ?? null)

    const enabled = () => props.options.filter((o) => !o.disabled)
    const focusOption = (v: string | null) => {
      active.value = v
      const el = panel.value?.querySelector<HTMLElement>(`[role="option"][data-value="${cssEscape(v ?? '')}"]`)
      el?.focus()
    }

    const pick = (opt: GlassSelectOption) => {
      if (opt.disabled) return
      value.value = opt.value
      open.value = false
      trigger.value?.focus()
    }

    const onTriggerKey = (event: KeyboardEvent) => {
      if (props.disabled) return
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        open.value = true
        const start = value.value ?? enabled()[0]?.value ?? null
        requestAnimationFrame(() => focusOption(start))
      }
    }

    const onListKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        open.value = false
        trigger.value?.focus()
        return
      }
      const items = [...(panel.value?.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])') ?? [])]
      const current = items.find((el) => el.dataset.value === active.value) ?? null
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        const opt = props.options.find((o) => o.value === (current?.dataset.value ?? active.value))
        if (opt) pick(opt)
        return
      }
      const next = rove(items, current, event.key)
      if (next) {
        event.preventDefault()
        focusOption(next.dataset.value ?? null)
      } else if (event.key.length === 1 && !event.metaKey && !event.ctrlKey) {
        const ch = event.key.toLowerCase()
        const found = props.options.find((o) => !o.disabled && o.label.toLowerCase().startsWith(ch))
        if (found) {
          event.preventDefault()
          focusOption(found.value)
        }
      }
    }

    return () => {
      const chosen = selected.value
      return h('div', { class: cx('flex w-64 flex-col gap-2', props.class), ...attrs }, [
        h('label', { class: 'text-sm font-medium text-neutral-900 dark:text-white', onClick: () => trigger.value?.focus() }, props.label),
        h(
          'button',
          {
            ref: trigger,
            type: 'button',
            disabled: props.disabled,
            'data-glass-host': '',
            class:
              'flex h-12 w-full cursor-pointer items-center justify-between rounded-full border border-black/10 bg-white/60 pr-4 pl-5 text-[15px] font-medium text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900',
            'aria-haspopup': 'listbox',
            'aria-expanded': open.value ? 'true' : 'false',
            'aria-controls': listId,
            'aria-labelledby': undefined,
            onClick: () => {
              if (!props.disabled) open.value = !open.value
            },
            onKeydown: onTriggerKey,
          },
          [
            h(GlassPopupAnchor, { popup }),
            h('span', { class: cx(!chosen && 'opacity-60') }, chosen?.label ?? props.placeholder ?? ''),
            h(
              'svg',
              { 'aria-hidden': 'true', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'size-4 shrink-0 opacity-60' },
              [h('path', { d: 'm6 9 6 6 6-6' })],
            ),
          ],
        ),
        props.name
          ? h('input', { type: 'hidden', name: props.name, value: value.value ?? '' })
          : null,
        mounted.value && present.value
          ? h(Teleport, { to: 'body' }, [
              h(
                'div',
                {
                  ref: panel,
                  id: listId,
                  role: 'listbox',
                  'data-glass-popup': '',
                  'data-glass-skip': '',
                  'data-open': open.value && !ending.value ? '' : undefined,
                  'data-starting-style': starting.value ? '' : undefined,
                  'data-ending-style': ending.value ? '' : undefined,
                  class: 'rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900',
                  tabindex: -1,
                  'aria-activedescendant': active.value ? `${listId}-${active.value}` : undefined,
                  onKeydown: onListKey,
                },
                [
                  h(GlassPopupSurface, { popup }),
                  h(
                    'div',
                    { class: 'max-h-72 overflow-y-auto rounded-[18px] outline-none' },
                    props.options.map((o, i) =>
                      h(
                        'div',
                        {
                          id: `${listId}-${o.value}`,
                          key: o.value,
                          role: 'option',
                          tabindex: -1,
                          'data-value': o.value,
                          'aria-selected': o.value === value.value ? 'true' : 'false',
                          'aria-disabled': o.disabled ? 'true' : undefined,
                          'data-disabled': o.disabled ? '' : undefined,
                          'data-highlighted': o.value === active.value ? '' : undefined,
                          style: { '--glass-i': String(i) },
                          class:
                            'relative flex h-10 cursor-pointer items-center rounded-2xl px-3.5 font-medium outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 data-[highlighted]:bg-black/8 data-[selected]:font-semibold dark:data-[highlighted]:bg-white/12',
                          onClick: () => pick(o),
                          onMouseenter: () => {
                            if (!o.disabled) active.value = o.value
                          },
                        },
                        o.label,
                      ),
                    ),
                  ),
                ],
              ),
            ])
          : null,
      ])
    }
  },
})

function cssEscape(value: string) {
  if (typeof CSS !== 'undefined' && CSS.escape) return CSS.escape(value)
  return value.replace(/["\\]/g, '\\$&')
}

export default GlassSelect
