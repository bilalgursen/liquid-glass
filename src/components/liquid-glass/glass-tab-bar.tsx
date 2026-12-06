'use client'

// GlassTabBar — persistent destinations above their content. UI SDK pairs the tabs and
// panels and manages focus. The list draws the material and the travelling selection.
// https://developer.apple.com/design/human-interface-guidelines/tab-bars
// https://developer.apple.com/design/human-interface-guidelines/materials
import { Tabs, TabsPanel } from '@ui-sdk/react/tabs'
import type { ComponentProps, ReactNode } from 'react'

import { GlassTabBarList, type GlassTabBarItem } from './glass-tab-bar-list'

export type { GlassTabBarItem } from './glass-tab-bar-list'

export type GlassTabBarProps<T extends string> = {
  items: readonly GlassTabBarItem<T>[]
  /** An accessible name for the list of destinations. */
  'aria-label': string
  value?: NoInfer<T>
  defaultValue?: NoInfer<T>
  onValueChange?: (value: NoInfer<T>) => void
  /** Select with the arrow keys, or wait for Enter or Space. */
  activation?: 'automatic' | 'manual'
  placement?: 'bottom' | 'top'
  /** Classes on the floating glass. className and style apply to the surrounding frame. */
  barClassName?: string
  children: ReactNode
} & Omit<ComponentProps<'div'>, 'aria-label' | 'children' | 'defaultValue' | 'onChange'>

export function GlassTabBar<T extends string>({
  items,
  'aria-label': label,
  value,
  defaultValue,
  onValueChange,
  activation = 'automatic',
  placement = 'bottom',
  barClassName,
  className = '',
  children,
  ...rest
}: GlassTabBarProps<T>) {
  const atTop = placement === 'top'
  // Leave enough scrollable space to bring the last control clear of the floating bar.
  const clearance = atTop
    ? '[--glass-tab-bar-top-space:calc(5rem+env(safe-area-inset-top))] [--glass-tab-bar-bottom-space:0px]'
    : '[--glass-tab-bar-bottom-space:calc(5rem+env(safe-area-inset-bottom))] [--glass-tab-bar-top-space:0px]'
  const inset = atTop ? 'top-[calc(.5rem+env(safe-area-inset-top))]' : 'bottom-[calc(.5rem+env(safe-area-inset-bottom))]'
  return (
    <Tabs<T>
      {...rest}
      value={value}
      defaultValue={defaultValue ?? items[0]?.value}
      onValueChange={(next) => {
        if (next !== null) onValueChange?.(next)
      }}
      activation={activation}
      data-glass-tab-bar=""
      className={`@container/tabbar relative isolate min-w-0 ${items.length ? clearance : ''} ${className}`}
    >
      {({ value: selected }) => (
        <>
          {/* List first in reading order, at the safe edge of this frame on screen. */}
          {items.length > 0 && (
            <div className={`pointer-events-none absolute inset-x-0 z-10 flex justify-center pr-[max(.75rem,env(safe-area-inset-right))] pl-[max(.75rem,env(safe-area-inset-left))] ${inset}`}>
              <GlassTabBarList items={items} value={selected} aria-label={label} className={barClassName} />
            </div>
          )}
          {children}
        </>
      )}
    </Tabs>
  )
}

export type GlassTabBarPanelProps = Omit<ComponentProps<typeof TabsPanel>, 'className'> & { className?: string }

/** Each section keeps its form values and scroll position when another tab is selected. */
export function GlassTabBarPanel({ keepMounted = true, className = '', ...rest }: GlassTabBarPanelProps) {
  return (
    <TabsPanel
      {...rest}
      keepMounted={keepMounted}
      className={`h-full overflow-y-auto pt-(--glass-tab-bar-top-space) pb-(--glass-tab-bar-bottom-space) ${className}`}
    />
  )
}

export default GlassTabBar
