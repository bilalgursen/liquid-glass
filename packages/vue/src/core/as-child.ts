import { Comment, Text, cloneVNode, type ComponentPublicInstance, type Ref, type VNode } from 'vue'

/** Merge props onto the single non-empty child vnode (`asChild` in the React wrappers). */
export function mergeChild(nodes: VNode[] | undefined, props: Record<string, unknown>): VNode | null {
  const child = nodes?.find((node) => node.type !== Comment && !(node.type === Text && !String(node.children ?? '').trim()))
  if (!child) return null
  return cloneVNode(child, props, true)
}

/** A VNode ref callback that writes an element (or a component's $el) into a ref. */
export function bindEl(target: Ref<HTMLElement | null>) {
  return (el: Element | ComponentPublicInstance | null) => {
    target.value = el instanceof HTMLElement ? el : ((el as ComponentPublicInstance | null)?.$el as HTMLElement | undefined) ?? null
  }
}
