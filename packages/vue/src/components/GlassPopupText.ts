import { Text, defineComponent, h, type VNode } from 'vue'

/**
 * The label of a morphing control, coming back letter by letter the moment the surface is back in.
 * Read aloud as one string (the visible letters are aria-hidden).
 */
export const GlassPopupText = defineComponent({
  name: 'GlassPopupText',
  props: {
    delay: { type: Number, default: 0 },
  },
  setup(props, { slots }) {
    return () => {
      const text = (slots.default?.() ?? [])
        .map((n) => (typeof n.children === 'string' ? n.children : ''))
        .join('')
      return h('span', [
        h('span', { class: 'sr-only' }, text),
        h(
          'span',
          { 'aria-hidden': 'true', style: { '--glass-at': `${props.delay}s` } },
          Array.from(text, (char, i) => h('span', { 'data-glass-char': '', style: { '--glass-c': String(i) } }, char)),
        ),
      ])
    }
  },
})

/** Wrap each plain text child in GlassPopupText so the label comes back letter by letter. */
export function spellLabel(nodes: VNode[] | undefined): VNode[] | undefined {
  if (!nodes) return nodes
  return nodes.map((child) => {
    if (child.type === Text && typeof child.children === 'string' && child.children.trim()) {
      const text = child.children
      return h(GlassPopupText, null, { default: () => text })
    }
    return child
  })
}
