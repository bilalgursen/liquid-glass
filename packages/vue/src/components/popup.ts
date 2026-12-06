import { inject, nextTick, onBeforeUnmount, provide, ref, watch, type InjectionKey, type Ref } from 'vue'

import type { GlassTempo } from '../core/upstream'
import { useMounted } from '../core/mounted'
import { placePopup, type PlaceOptions } from '../core/place'
import {
  createMorph,
  OVER_CENTER,
  OVER_EDGE,
  SURFACE_CARD,
  type GlassPopup,
  type GlassPopupFrom,
  type GlassPopupOpening,
} from '../core/glass-popup-core.generated'

export { OVER_CENTER, OVER_EDGE, SURFACE_CARD, createMorph, useMounted }
export type { GlassPopup, GlassPopupFrom, GlassPopupOpening, PlaceOptions }

export const GlassPopupKey: InjectionKey<GlassPopup | null> = Symbol('GlassPopup')

/** One gooey popup: hand the result to GlassPopupAnchor and GlassPopupSurface. */
export function useGlassPopup({
  matchWidth = false,
  opening = 'stretch',
  from = 'top',
  tempo,
}: {
  matchWidth?: boolean
  opening?: GlassPopupOpening
  from?: GlassPopupFrom
  tempo?: GlassTempo
} = {}): GlassPopup {
  const popup = createMorph(matchWidth, opening, from)
  popup.setTempo(tempo)
  return popup
}

export function provideGlassPopup(popup: GlassPopup | null) {
  provide(GlassPopupKey, popup)
}

export function injectGlassPopup() {
  return inject(GlassPopupKey, null)
}

/**
 * Keep a teleported surface mounted through its close animation. The content carries `data-open`
 * while open and `data-ending-style` while it closes (the GlassPopup contract).
 */
export function usePopupPresence(open: Ref<boolean>, panel: Ref<HTMLElement | null>) {
  const present = ref(open.value)
  const ending = ref(false)
  const starting = ref(false)
  let token = 0

  watch(
    open,
    async (next) => {
      const n = ++token
      if (next) {
        ending.value = false
        present.value = true
        starting.value = true
        await Promise.resolve()
        if (n !== token) return
        requestAnimationFrame(() => {
          if (n === token) starting.value = false
        })
        return
      }
      if (!present.value) return
      ending.value = true
      const el = panel.value
      const hold = el?.querySelector<HTMLElement>('[data-glass-hold]') ?? null
      await Promise.race([waitForClose(el, hold), sleep(900)])
      if (n !== token) return
      present.value = false
      ending.value = false
    },
    { flush: 'sync' },
  )

  return { present, ending, starting }
}

function sleep(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms))
}

function waitForClose(el: HTMLElement | null, hold: HTMLElement | null) {
  return new Promise<void>((resolve) => {
    if (!el) return resolve()
    let settled = false
    const done = () => {
      if (settled) return
      settled = true
      el.removeEventListener('transitionend', onEnd)
      el.removeEventListener('animationend', onEnd)
      resolve()
    }
    const onEnd = (event: Event) => {
      if (event.target === hold || event.target === el) done()
    }
    el.addEventListener('transitionend', onEnd)
    el.addEventListener('animationend', onEnd)
    const cs = getComputedStyle(el)
    const ms = parseMs(cs.transitionDuration) + parseMs(cs.animationDuration)
    setTimeout(done, Math.max(hold ? 400 : 180, ms || 0))
  })
}

function parseMs(value: string) {
  return Math.max(0, ...value.split(',').map((part) => (part.trim().endsWith('ms') ? parseFloat(part) : parseFloat(part) * 1000)))
}

/** Watch `open` and attach Escape / outside-press listeners while present. */
export function useDismiss(
  open: Ref<boolean>,
  close: () => void,
  opts: {
    panel: Ref<HTMLElement | null>
    trigger?: Ref<HTMLElement | null>
    escape?: boolean
    outside?: boolean
  },
) {
  const onKey = (event: KeyboardEvent) => {
    if (opts.escape !== false && event.key === 'Escape' && open.value) {
      event.preventDefault()
      event.stopPropagation()
      close()
    }
  }
  const onPointer = (event: Event) => {
    if (opts.outside === false || !open.value) return
    const t = event.target as Node | null
    if (!t) return
    if (opts.panel.value?.contains(t)) return
    if (opts.trigger?.value?.contains(t)) return
    close()
  }
  const bind = () => {
    if (typeof document === 'undefined') return
    document.addEventListener('keydown', onKey, true)
    document.addEventListener('pointerdown', onPointer, true)
  }
  const unbind = () => {
    if (typeof document === 'undefined') return
    document.removeEventListener('keydown', onKey, true)
    document.removeEventListener('pointerdown', onPointer, true)
  }
  watch(open, (v) => (v ? bind() : unbind()), { immediate: true })
  onBeforeUnmount(unbind)
}

/** Reposition a present panel against its trigger on scroll/resize and whenever it opens. */
export function useFloatingPanel(
  present: Ref<boolean>,
  trigger: Ref<HTMLElement | null>,
  panel: Ref<HTMLElement | null>,
  opts: () => PlaceOptions,
) {
  const place = () => {
    const a = trigger.value
    const p = panel.value
    if (!a || !p) return
    placePopup(a, p, opts())
  }
  watch(present, async (v) => {
    if (!v) return
    await nextTick()
    place()
    requestAnimationFrame(place)
  })
  const onWin = () => {
    if (present.value) place()
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('resize', onWin)
    window.addEventListener('scroll', onWin, true)
  }
  onBeforeUnmount(() => {
    if (typeof window === 'undefined') return
    window.removeEventListener('resize', onWin)
    window.removeEventListener('scroll', onWin, true)
  })
  return { place }
}
