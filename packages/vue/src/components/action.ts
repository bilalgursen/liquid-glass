import type { SWEEP, SweepFrom, SweepLook } from '../../../../src/components/liquid-glass/glass-sweep'

export type GlassActionState = 'idle' | 'pending' | 'success'

/** The page's turn on a success: `sweepPage`'s own options, with the action as its work. */
export type GlassActionSweep = {
  /**
   * Turns the page as the band leaves: a navigation, or a state update (flushed for you). It runs
   * inside a view transition, so the new page has to be there when it returns or resolves.
   * Left out, the band crosses the page as it is, and the button's success is what has changed.
   */
  change?: () => unknown
  /** Where the band comes from: a side of the screen, or `center`, a ring out of the button. Default: `SWEEP.from`. */
  from?: SweepFrom
  /** Four colours of your own (hex), from the back of the band's wake to its front; `null` is the kit's palette. */
  colors?: readonly string[] | null
  /** What crosses the screen: `wave`, or `band`, the band of colour that came before it. */
  look?: SweepLook
  /** Numbers of `SWEEP` for this button's turn alone, as `sweepPage` takes them. `from` and `colors` win over it. */
  tune?: Partial<typeof SWEEP>
}
