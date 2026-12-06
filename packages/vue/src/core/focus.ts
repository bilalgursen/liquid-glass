const FOCUSABLE = 'a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])'

export function focusableIn(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => !el.hasAttribute('disabled') && el.tabIndex !== -1 && el.offsetParent !== null)
}

/** Keep Tab inside `root`. Call from a keydown listener on the dialog. */
export function trapTab(event: KeyboardEvent, root: HTMLElement) {
  if (event.key !== 'Tab') return
  const list = focusableIn(root)
  if (!list.length) {
    event.preventDefault()
    return
  }
  const first = list[0]
  const last = list[list.length - 1]
  const at = document.activeElement
  if (event.shiftKey && (at === first || !root.contains(at))) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && (at === last || !root.contains(at))) {
    event.preventDefault()
    first.focus()
  }
}

export function rove(items: HTMLElement[], current: HTMLElement | null, key: string): HTMLElement | null {
  if (!items.length) return null
  const i = current ? items.indexOf(current) : -1
  if (key === 'Home') return items[0]
  if (key === 'End') return items[items.length - 1]
  if (key === 'ArrowDown' || key === 'ArrowRight') return items[(i + 1) % items.length]
  if (key === 'ArrowUp' || key === 'ArrowLeft') return items[(i - 1 + items.length) % items.length]
  return null
}
