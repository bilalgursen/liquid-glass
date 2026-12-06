import { GLASS_CSS } from './glass-layer-core.generated'
import { POPUP_CSS } from './glass-popup-core.generated'

let injected = false

/**
 * The CSS the glass relies on (upstream GLASS_CSS and the popup contract). `style.css` ships it
 * for SSR; when that stylesheet is not on the page this puts it in a <style> once, on the client.
 * (Upstream: <GlassStyles /> plus a second style for the popup.)
 */
export function ensureGlassStyles() {
  if (injected || typeof document === 'undefined') return
  injected = true
  if (document.querySelector('style[data-liquid-glass]')) {
    if (!document.querySelector('style[data-liquid-glass-popup]')) injectPopup()
    return
  }
  if (!getComputedStyle(document.documentElement).getPropertyValue('--liquid-glass-css').trim()) {
    const style = document.createElement('style')
    style.dataset.liquidGlass = ''
    style.textContent = GLASS_CSS
    document.head.appendChild(style)
  }
  injectPopup()
}

function injectPopup() {
  if (typeof document === 'undefined') return
  if (document.querySelector('style[data-liquid-glass-popup]')) return
  const style = document.createElement('style')
  style.dataset.liquidGlassPopup = ''
  style.textContent = POPUP_CSS
  document.head.appendChild(style)
}
