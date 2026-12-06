export type PopupSide = 'top' | 'bottom' | 'left' | 'right'
export type PopupAlign = 'start' | 'center' | 'end'

export type PlaceOptions = {
  side?: PopupSide
  align?: PopupAlign
  sideOffset?: number
  /** Flip to the opposite side when the preferred side does not fit. Default true. */
  flip?: boolean
}

/** Place a `position:fixed` panel next to its anchor. Writes `--anchor-height` and `data-side`. */
export function placePopup(anchor: Element, panel: HTMLElement, opts: PlaceOptions = {}) {
  const sidePref = opts.side ?? 'bottom'
  const align = opts.align ?? 'center'
  const offset = opts.sideOffset ?? 8
  const flip = opts.flip !== false
  const a = anchor.getBoundingClientRect()
  const pw = panel.offsetWidth
  const ph = panel.offsetHeight
  const vw = window.innerWidth
  const vh = window.innerHeight
  const pad = 8

  const space: Record<PopupSide, number> = {
    top: a.top - pad,
    bottom: vh - a.bottom - pad,
    left: a.left - pad,
    right: vw - a.right - pad,
  }
  const opposite: Record<PopupSide, PopupSide> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }
  let side = sidePref
  const need = (sidePref === 'top' || sidePref === 'bottom' ? ph : pw) + offset
  if (flip && space[side] < need && space[opposite[side]] > space[side]) side = opposite[side]

  let top = 0
  let left = 0
  if (side === 'bottom') top = a.bottom + offset
  else if (side === 'top') top = a.top - ph - offset
  else if (side === 'right') left = a.right + offset
  else left = a.left - pw - offset

  if (side === 'top' || side === 'bottom') {
    if (align === 'start') left = a.left
    else if (align === 'end') left = a.right - pw
    else left = a.left + a.width / 2 - pw / 2
  } else {
    if (align === 'start') top = a.top
    else if (align === 'end') top = a.bottom - ph
    else top = a.top + a.height / 2 - ph / 2
  }

  left = Math.min(Math.max(pad, left), vw - pw - pad)
  top = Math.min(Math.max(pad, top), vh - ph - pad)

  panel.style.position = 'fixed'
  panel.style.left = `${Math.round(left)}px`
  panel.style.top = `${Math.round(top)}px`
  panel.style.setProperty('--anchor-height', `${a.height}px`)
  panel.style.setProperty('--anchor-width', `${a.width}px`)
  panel.dataset.side = side
  return side
}
