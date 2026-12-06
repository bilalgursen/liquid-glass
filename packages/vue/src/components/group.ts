// Shared bits of GlassButtonGroup (Vue port of upstream glass-button-group.tsx).
import type { InjectionKey, Ref } from 'vue'

import type { GlassTempo } from '../core/upstream'

export type GlassButtonGroupSize = 'sm' | 'md' | 'lg'
export type GlassButtonGroupOrientation = 'horizontal' | 'vertical'

export type Group = { size: GlassButtonGroupSize; vertical: boolean }

/** The outermost group is the toolbar; groups nested in it are its groups. */
export type Bar = {
  root: Ref<HTMLElement | null>
  orientation: Ref<GlassButtonGroupOrientation>
  loop: Ref<boolean>
  disabled: Ref<boolean>
  /** The item that currently holds the group's one tab stop. */
  tabStop: Ref<HTMLElement | null>
}

export const groupKey: InjectionKey<Group> = Symbol('liquid-glass-group')
export const barKey: InjectionKey<Bar> = Symbol('liquid-glass-toolbar')

// The body: its padding, and its corners when stacked (an item's half height plus the padding,
// so the items sit concentric in the corners). Side by side it is a pill.
export const bodies: Record<GlassButtonGroupSize, { pad: string; stacked: string }> = {
  sm: { pad: 'p-0.5', stacked: 'rounded-[16px]' },
  md: { pad: 'p-1', stacked: 'rounded-[20px]' },
  lg: { pad: 'p-1', stacked: 'rounded-[24px]' },
}

// A separator in a row is half an item tall.
export const rules: Record<GlassButtonGroupSize, string> = { sm: 'h-3.5', md: 'h-4', lg: 'h-5' }

export const items: Record<GlassButtonGroupSize, string> = {
  sm: 'h-7 min-w-7 gap-1.5 px-3 text-[13px] [&_svg]:size-3.5',
  md: 'h-8 min-w-8 gap-2 px-3.5 text-sm [&_svg]:size-4',
  lg: 'h-10 min-w-10 gap-2 px-4.5 text-[15px] [&_svg]:size-[18px]',
}

// An item's padding at each end (px), as `items` has it: an item with `reveal` goes between none and this.
export const pads: Record<GlassButtonGroupSize, number> = { sm: 12, md: 14, lg: 18 }
/** The space between an item's icon and its word (px), as `items` has it. */
export const gaps: Record<GlassButtonGroupSize, number> = { sm: 6, md: 8, lg: 8 }
/** How long a word a finger brought stays after the finger has lifted (ms). */
export const TOUCH_HOLD = 1200

// The glass sizes its shadow by its height. A stack is several items tall: bring the shadow
// back to about one item's.
export const STACKED = { shadowOffset: 0.35, shadowSoftness: 0.35 }

// Tinted glass with no `bg-*` class of your own is white, in light and dark.
export const WHITE = 'bg-white text-neutral-900'

export type { GlassTempo }
