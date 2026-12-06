// GlassSwap — what a button says or shows, changing as it does in every glass button: when it
// becomes something else, plain text comes in letter by letter out of a blur and the dark, and
// anything else (an icon) rises in as one piece out of a soft blur. Nothing plays for what was
// there from the start. Vue version of upstream GlassSwap (glass-layer.tsx); the animations are
// upstream GLASS_CSS (`data-glass-letter`, `data-glass-in`).
import { Comment, Fragment, Text, defineComponent, h, isVNode, type Component, type VNode, type VNodeArrayChildren } from 'vue'

const ids = new WeakMap<object, number>()
let nextId = 0
const idOf = (o: object) => {
  let id = ids.get(o)
  if (id === undefined) ids.set(o, (id = ++nextId))
  return id
}

/** Flattens fragments and drops comments and empty text: what is actually shown. */
export function flatten(nodes: VNodeArrayChildren | undefined): VNode[] {
  const out: VNode[] = []
  for (const n of nodes ?? []) {
    if (Array.isArray(n)) out.push(...flatten(n))
    else if (isVNode(n)) {
      if (n.type === Comment) continue
      if (n.type === Fragment) out.push(...flatten(n.children as VNodeArrayChildren))
      else if (n.type === Text && !String(n.children ?? '').trim()) continue
      else out.push(n)
    } else if (n !== null && n !== undefined && typeof n !== 'boolean' && String(n).trim()) out.push(h(Text, String(n)))
  }
  return out
}

/**
 * Whether two things look the same (upstream `sameLook`): the same text, or the same element with
 * the same look: its type and key, what it is given that is plain text or a number, and what is
 * inside it. Handlers, styles and other objects say nothing about the look and are not read.
 */
export function lookOf(nodes: VNode[]): string {
  return nodes
    .map((n) => {
      if (n.type === Text) return `t:${String(n.children)}`
      const type = typeof n.type === 'string' ? n.type : `c${idOf(n.type as object)}`
      const props = Object.entries(n.props ?? {})
        .filter(([, v]) => v === null || (typeof v !== 'object' && typeof v !== 'function'))
        .sort(([a], [b]) => (a < b ? -1 : 1))
        .map(([k, v]) => `${k}=${String(v)}`)
        .join(',')
      const kids = typeof n.children === 'string' ? `t:${n.children}` : Array.isArray(n.children) ? lookOf(flatten(n.children)) : ''
      return `${type}#${String(n.key ?? '')}[${props}](${kids})`
    })
    .join('|')
}

const textOf = (nodes: VNode[]) => (nodes.length === 1 && nodes[0].type === Text ? String(nodes[0].children) : null)

export const GlassSwap: Component = defineComponent({
  name: 'GlassSwap',
  setup(_, { slots }) {
    // (Not reactive: derived during render, so the new look is on the screen in the same paint as the change.)
    const shown = { look: null as string | null, turn: 0 }
    return (): VNode | VNode[] => {
      const nodes = flatten(slots.default?.())
      // Several things side by side (an icon and a word) each change by themselves.
      if (nodes.length > 1) return nodes.map((node, i): VNode => h(GlassSwap, { key: i }, () => [node]))
      const look = lookOf(nodes)
      if (shown.look === null) shown.look = look
      else if (shown.look !== look) {
        shown.look = look
        shown.turn++
      }
      if (shown.turn === 0 || nodes.length === 0) return nodes
      const text = textOf(nodes)
      if (text !== null) {
        return [
          h(
            'span',
            { key: shown.turn, 'aria-hidden': 'true' },
            Array.from(text, (char, i) => h('span', { key: i, 'data-glass-letter': '', style: { '--glass-c': i } }, char)),
          ),
          h('span', { class: 'sr-only' }, text),
        ]
      }
      return h('span', { key: shown.turn, 'data-glass-in': '', style: { display: 'inline-flex' } }, nodes)
    }
  },
})

export default GlassSwap
