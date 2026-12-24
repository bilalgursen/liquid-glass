/** Runs `fn` while the page is at rest (after the next frame, where the browser has no idle callback). */
export const idle = (fn: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(() => fn()) : requestAnimationFrame(() => setTimeout(fn)))
