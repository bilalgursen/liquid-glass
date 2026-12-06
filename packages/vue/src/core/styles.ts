import { GLASS_CSS } from './glass-layer-core.generated'

let injected = false

/**
 * The CSS the glass relies on (upstream GLASS_CSS). `style.css` ships it for SSR; when that
 * stylesheet is not on the page this puts it in a <style> once, on the client. (Upstream: <GlassStyles />.)
 */
export function ensureGlassStyles() {
  if (injected || typeof document === 'undefined') return
  injected = true
  if (document.querySelector('style[data-liquid-glass]')) return
  if (getComputedStyle(document.documentElement).getPropertyValue('--liquid-glass-css').trim()) return
  const style = document.createElement('style')
  style.dataset.liquidGlass = ''
  style.textContent = GLASS_CSS
  document.head.appendChild(style)
}
