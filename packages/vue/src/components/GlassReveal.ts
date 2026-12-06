// GlassReveal — an icon that opens into its word, and back. Vue port of upstream GlassReveal
// (glass-layer.tsx). The button grows or shrinks to what it shows (the word is measured) and its
// far edge cuts the word; nothing slides.
// - `keep`: the icon stays where it is and the word comes in beside it. `--glass-open: 1` on
//   anything around it keeps the word shown whatever `shown` says (a breakpoint, say).
// - Otherwise the word takes the icon's place: the two lie one over the other and fade through
//   each other, as the buttons of a notification centre do.
// Hand it `shown` from something a GlassSwap around it does not read.
import { defineComponent, h, onBeforeUnmount, onMounted, ref, type PropType, type VNode } from 'vue'

/** How a button changes between its icon and its word: 320 ms that begin as gently as they end. */
export const GLASS_REVEAL = 'duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none'

export const GlassReveal = defineComponent({
  name: 'GlassReveal',
  props: {
    word: { type: String, required: true },
    shown: { type: Boolean, required: true },
    keep: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const text = ref<HTMLSpanElement | null>(null)
    const mark = ref<HTMLSpanElement | null>(null)
    const wide = ref<{ word: number; icon: number }>()
    let watch: ResizeObserver | null = null
    const measure = () => {
      const a = text.value
      const b = mark.value
      if (!a) return
      const word = parseFloat(getComputedStyle(a).width)
      const icon = b ? parseFloat(getComputedStyle(b).width) : 0
      if (word > 0 && (icon > 0 || !b)) wide.value = wide.value && wide.value.word === word && wide.value.icon === icon ? wide.value : { word, icon }
    }
    onMounted(() => {
      measure()
      watch = new ResizeObserver(measure)
      if (text.value) watch.observe(text.value)
      if (mark.value) watch.observe(mark.value)
    })
    onBeforeUnmount(() => watch?.disconnect())

    return (): VNode => {
      const icon = slots.default?.()
      if (props.keep) {
        const open = `max(var(--glass-open, 0), ${props.shown ? 1 : 0})`
        return h('span', { class: 'inline-flex items-center' }, [
          icon,
          h(
            'span',
            {
              'aria-hidden': props.shown ? undefined : 'true',
              class: `block overflow-hidden transition-[width,opacity] ${GLASS_REVEAL}`,
              style: wide.value ? { width: `calc(${wide.value.word}px * ${open})`, opacity: open } : { maxWidth: `calc(999px * ${open})`, opacity: open },
            },
            [h('span', { ref: text, class: 'block w-max ps-[var(--glass-gap,0.5em)] whitespace-nowrap' }, props.word)],
          ),
        ])
      }
      const unseen = wide.value || props.shown ? '' : 'w-0'
      const fade = `col-start-1 row-start-1 transition-opacity ${GLASS_REVEAL}`
      return h('span', { class: `relative grid items-center overflow-hidden transition-[width] ${GLASS_REVEAL}`, style: { width: wide.value && (props.shown ? wide.value.word : wide.value.icon) } }, [
        h('span', { 'aria-hidden': props.shown ? undefined : 'true', class: `block ${fade} ${unseen}`, style: { opacity: props.shown ? 1 : 0 } }, [
          h('span', { ref: text, class: 'block w-max whitespace-nowrap' }, props.word),
        ]),
        h('span', { ref: mark, 'aria-hidden': props.shown ? 'true' : undefined, class: `flex w-max items-center justify-self-start ${fade}`, style: { opacity: props.shown ? 0 : 1 } }, icon),
      ])
    }
  },
})

export default GlassReveal
