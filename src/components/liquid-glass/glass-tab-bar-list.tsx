'use client'

import { TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { useEffect, useRef, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'

import { getGlassEngine } from './engine'
import { GlassLayer } from './glass-layer'
import { GlassLens } from './glass-lens'

export type GlassTabBarItem<T extends string> = {
  value: T
  label: string
  icon: ReactNode
  selectedIcon?: ReactNode
}

type GlassTabBarListProps<T extends string> = {
  items: readonly GlassTabBarItem<T>[]
  value: T | null
  'aria-label': string
  className?: string
}

const opaque = '(forced-colors: active), (prefers-reduced-transparency: reduce)'
const usesOpaqueSurface = () => window.matchMedia(opaque).matches
const serverOpaque = () => false
function watchOpacity(change: () => void) {
  const media = window.matchMedia(opaque)
  media.addEventListener('change', change)
  return () => media.removeEventListener('change', change)
}

// The shell stays still under a press. The shared lens handles lifting the selection,
// dragging it across tabs and handing it back to the resting capsule.
export function GlassTabBarList<T extends string>({ items, value, 'aria-label': label, className = '' }: GlassTabBarListProps<T>) {
  const host = useRef<HTMLDivElement>(null)
  const solid = useSyncExternalStore(watchOpacity, usesOpaqueSurface, serverOpaque)
  useEffect(() => {
    const list = host.current
    if (!list || solid || !getGlassEngine()) return

    // MutationObserver batches a panel edit. The layer takes the new picture on the
    // engine's next frame, including when several edits arrive before that frame.
    const repaint = () => list.dispatchEvent(new Event('glass-repaint'))
    const edits = new MutationObserver((records) => {
      if (records.some(({ target }) => !(target instanceof HTMLCanvasElement))) repaint()
    })
    let panel: HTMLElement | null = null
    const observePanel = () => {
      const id = list.querySelector('[role=tab][aria-selected=true]')?.getAttribute('aria-controls')
      const next = id ? list.ownerDocument.getElementById(id) : null
      if (next === panel) return
      edits.disconnect()
      panel = next
      if (panel) edits.observe(panel, { subtree: true, childList: true, characterData: true, attributes: true })
      repaint()
    }
    // UI SDK links a tab once its panel has mounted, including after hydration.
    const links = new MutationObserver(observePanel)
    links.observe(list, { subtree: true, attributes: true, attributeFilter: ['aria-controls', 'aria-selected'] })
    observePanel()
    return () => {
      edits.disconnect()
      links.disconnect()
    }
  }, [solid])

  return (
    <TabsList
      ref={host}
      aria-label={label}
      data-glass-host=""
      style={{ '--glass-tab-count': items.length } as CSSProperties}
      className={`pointer-events-auto relative isolate grid w-[calc(var(--glass-tab-count)*var(--glass-tab-width)+.625rem)] max-w-full grid-flow-col auto-cols-fr rounded-full p-[5px] @lg/tabbar:p-1
        [--glass-tab-width:5.125rem] @lg/tabbar:[--glass-tab-width:7rem]
        text-neutral-900 [--tab-accent:#074ba6] [--tab-indicator:#e4e7eb]
        dark:text-white dark:[--tab-accent:#acd5ff] dark:[--tab-indicator:#40444a]
        data-[glass-tone=light]:text-neutral-900 data-[glass-tone=light]:[--tab-accent:#074ba6] data-[glass-tone=light]:[--tab-indicator:#e4e7eb]
        data-[glass-tone=dark]:text-white data-[glass-tone=dark]:[--tab-accent:#acd5ff] data-[glass-tone=dark]:[--tab-indicator:#40444a]
        shadow-[inset_0_0_0_1px_#0001,0_3px_14px_#0002] forced-colors:outline forced-colors:outline-1
        ${solid ? 'bg-white dark:bg-neutral-900' : 'bg-white/80 backdrop-blur-lg dark:bg-neutral-900/80'} ${className}`}
    >
      <GlassLayer disabled={solid} swell={false} material="clear" tint={0.76} blur={5} backdrop="[data-glass-tab-bar]" />
      <GlassLens value={value} disabled={solid} />
      {items.map((item) => {
        const selected = value === item.value
        return (
          <TabsTab
            key={item.value}
            value={item.value}
            data-glass-item=""
            className={`relative flex min-h-[50px] min-w-0 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full px-1 font-semibold select-none
              @lg/tabbar:min-h-11 @lg/tabbar:flex-row @lg/tabbar:gap-1.5 @lg/tabbar:px-2
              focus-visible:z-40 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-current
              ${selected ? 'text-[color:var(--glass-tab-bar-accent,var(--tab-accent))] [[data-glass-traveling]_&]:text-inherit forced-colors:text-[HighlightText] forced-colors:forced-color-adjust-none' : 'text-inherit'}`}
          >
            {selected && (
              <span aria-hidden data-glass-highlight="" className="pointer-events-none absolute inset-0 rounded-full bg-(--tab-indicator) [[data-glass-moving]_&]:opacity-0 forced-colors:bg-[Highlight] forced-colors:forced-color-adjust-none" />
            )}
            <span key={selected && item.selectedIcon != null ? 'selected-icon' : 'icon'} aria-hidden className="relative z-20 grid size-[23px] shrink-0 place-items-center [&_svg]:size-full @lg/tabbar:size-5">
              {selected ? item.selectedIcon ?? item.icon : item.icon}
            </span>
            <span className="relative z-20 max-w-full min-w-0 truncate text-[.6875rem] leading-tight @lg/tabbar:text-[.8125rem]">
              {item.label}
            </span>
          </TabsTab>
        )
      })}
    </TabsList>
  )
}
