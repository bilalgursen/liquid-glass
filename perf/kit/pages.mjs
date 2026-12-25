// The pages the kit's measurements visit, and each one's main motion as a finger does it.
//
// A step is one of:
//   ['tap', target]                         a touch down and up on the target's centre
//   ['drag', target, from, to, steps, ms]   a touch dragged across the target; `from` and `to` are
//                                           [x, y] as fractions of its box (may lie outside 0..1)
//   ['type', 'text']                        typed into what has focus, a key at a time
//   ['key', 'Escape']                       one key
//   ['fling', dy]                           the page scrolled by a flick of `dy` CSS px
//   ['hover', target, from, to, steps]      the mouse moved over the target, nothing pressed (a finger does nothing)
//   ['theme', 'dark']                       the page goes over to that theme at once, as the site's head script sets it
//   ['resize', w, h]                        the window made that large (CSS px)
//   ['wait', ms]
// `frameSteps` (with ['focus', target] and ['scroll', dy] besides) take their place in frames.mjs,
// where the clock stands still: a finger's timed drag is not taken whole there, so a slide is
// ended with the End key, and a flick's momentum, which the browser runs in real time, is a jump.
// A target is { sel, text?, nth?, page? }: the nth element matching `sel` inside the page's first
// stage (the hero demo), or anywhere in the document with `page: true` (what a popup portals out),
// whose label or text starts with `text`.
// On the desktop profile the same steps are done with a mouse: it comes onto the target, rests a
// moment, and presses; a flick is the wheel's.
//
// `settle` is how long the page is left alone after it has loaded, `after` how long the motion is
// watched once the last step is done (both in ms, before the processor is slowed: the scripts wait
// in real time and the page is six times slower, so they are generous).

const tap = (sel, extra = {}) => ['tap', { sel, ...extra }]

export const PAGES = [
  { slug: 'landing', path: '/', settle: 4200, steps: [['drag', { sel: ':is([data-glass-value],[role=slider])', page: true }, [0.12, 0.5], [1.05, 0.5], 28, 22]], after: 3500, frameSteps: [['focus', { sel: ':is([data-glass-value] input,[role=slider])', page: true }], ['key', 'End']] },
  { slug: 'docs', path: '/docs', settle: 3500, steps: [['fling', 600]], after: 2500 },
  { slug: 'button', steps: [tap('button')] },
  { slug: 'action-button', steps: [tap('button')], after: 3500 },
  { slug: 'tabs', steps: [tap('[role=radio]', { text: 'Month' }), ['wait', 900], tap('[role=radio]', { text: 'Day' })] },
  { slug: 'tab-bar', steps: [tap('[role=tab]', { text: 'Saved' }), ['wait', 900], ['drag', { sel: '[role=tab]', text: 'Saved' }, [0.5, 0.5], [-1.6, 0.5], 20, 22]], after: 2200 },
  { slug: 'badge', steps: [['wait', 1500]] },
  { slug: 'slide-to-confirm', steps: [['drag', { sel: ':is([data-glass-value],[role=slider])' }, [0.15, 0.5], [1.02, 0.5], 28, 22]], after: 2500, frameSteps: [['focus', { sel: ':is([data-glass-value] input,[role=slider])' }], ['key', 'End']] },
  { slug: 'card', steps: [['wait', 1500]] },
  { slug: 'slider', steps: [['drag', { sel: '[role=group]' }, [0.42, 0.5], [0.85, 0.5], 24, 22]] },
  { slug: 'switch', steps: [tap('[role=switch]'), ['wait', 900], tap('[role=switch]')] },
  { slug: 'checkbox', steps: [tap('[role=checkbox]'), ['wait', 900], tap('[role=checkbox]')] },
  { slug: 'select', steps: [tap('[role=combobox]'), ['wait', 1200], tap('[role=option]', { page: true, nth: 1 })] },
  { slug: 'button-group', steps: [tap('button', { text: 'Archive' }), ['wait', 700], tap('button', { text: 'More' })] },
  { slug: 'dropdown-menu', steps: [tap('button'), ['wait', 1200], tap('[role=menuitem]', { page: true })] },
  { slug: 'popover', steps: [tap('button'), ['wait', 1400], ['key', 'Escape']] },
  { slug: 'menu', steps: [tap('button'), ['wait', 1400], ['key', 'Escape']] },
  { slug: 'search', steps: [tap('input'), ['wait', 500], ['type', 'gla']], after: 2500 },
  { slug: 'input', steps: [tap('input'), ['wait', 400], ['type', 'me@']] },
  { slug: 'dialog', steps: [tap('button'), ['wait', 1600], ['key', 'Escape']] },
  { slug: 'accordion', steps: [tap('[role=listitem] button', { text: 'Salah' }), ['wait', 1400], tap('[role=listitem] button', { text: 'Shahada' })] },
  { slug: 'toast', steps: [tap('button', { text: 'Notify' }), ['wait', 900], tap('button', { text: 'Notify' })], after: 2500 },
  { slug: 'date-reel', steps: [['drag', { sel: 'input[role=spinbutton]', nth: 1 }, [0.5, 0.6], [0.5, 0.15], 12, 16]], after: 2500 },
  // (Not on the site: `held` keeps it out of `--pages all`; ask for it by name on a build that has it.)
  { slug: 'carousel', held: true, steps: [['drag', { sel: '[role=region]' }, [0.75, 0.4], [0.2, 0.4], 14, 16]], after: 2500, frameSteps: [['tap', { sel: '[role=tab]', nth: 2 }]] },
  { slug: 'sweep', steps: [tap('button')], after: 4500 },
  // States that no page's own motion comes through, for the recorder (record.mjs --pages …): what is
  // kept, let go and made again while glass rests, large glass, a change of theme, of place and of size.
  // (x-large-card is on a page of perf/bench, whose cards rest over a still page: --url of a bench build.)
  { slug: 'x-large-card', path: '/?kind=card&n=2', held: true, steps: [tap('.cell > div'), ['wait', 1700], tap('.cell > div'), ['wait', 1700], ['hover', { sel: '.cell > div' }, [0.1, 0.5], [0.9, 0.4], 12], ['wait', 1500], tap('.cell > div', { nth: 1 }), ['wait', 600], tap('.cell > div')], after: 2600 },
  { slug: 'x-search', path: '/docs/search', held: true, steps: [tap('input'), ['wait', 300], ['type', 'g'], ['wait', 1700], ['hover', { sel: 'input' }, [0.1, 1.5], [0.8, 3], 14], ['wait', 1500], ['hover', { sel: 'input' }, [0.8, 3], [0.2, 2], 10], ['type', 'l'], ['wait', 900], ['key', 'Escape']], after: 2400 },
  { slug: 'x-theme', path: '/docs/button-group', held: true, steps: [['theme', 'dark'], ['wait', 1500], tap('button', { text: 'Archive' }), ['wait', 700], ['theme', 'light'], ['wait', 300], tap('button', { text: 'More' })], after: 2400 },
  { slug: 'x-scroll', path: '/docs/tabs', held: true, steps: [tap('[role=radio]', { text: 'Month' }), ['wait', 120], ['fling', 60], ['wait', 300], ['fling', 700], ['wait', 500], ['fling', -760], ['wait', 1400], tap('[role=radio]', { text: 'Day' })], after: 1800 },
  { slug: 'x-resize', path: '/docs/select', held: true, steps: [tap('[role=combobox]'), ['wait', 900], ['resize', 700, 760], ['wait', 900], ['key', 'Escape'], ['wait', 1300], ['resize', 520, 760], ['wait', 600], tap('[role=combobox]')], after: 1800 },
].map((p) => ({ path: `/docs/${p.slug}`, settle: 2800, after: 1800, ...p }))

export const pageOf = (slug) => {
  const p = PAGES.find((q) => q.slug === slug)
  if (!p) throw new Error(`no page "${slug}" (one of: ${PAGES.map((q) => q.slug).join(', ')})`)
  return p
}

/** `--pages a,b` (or `all`) as pages. */
export const pagesOf = (list) => (!list || list === 'all' ? PAGES.filter((p) => !p.held) : list.split(',').map(pageOf))

/** The demo the steps are done in: the page's first one, or its nth (`stage` of a page, from 0). */
export const stageOf = (page) => (page?.stage ? `document.querySelectorAll('main .bg-stage')[${page.stage}]` : `(document.querySelector('main .bg-stage') ?? document.querySelector('.bg-stage'))`)

/** The demo in the middle of the screen (at once: a smooth scroll is a motion of its own). */
export const centre = (tab, page) => tab.evaluate(`(() => { const st = ${stageOf(page)}; if (st) st.scrollIntoView({ block: 'center', behavior: 'instant' }); return scrollY })()`)

const boxOf = (tab, t, page) =>
  tab.evaluate(`(() => {
    const root = ${t.page ? 'document' : `(${stageOf(page)} ?? document)`}
    let els = [...root.querySelectorAll(${JSON.stringify(t.sel)})]
    const text = ${JSON.stringify(t.text ?? null)}
    if (text) els = els.filter((e) => (e.getAttribute('aria-label') || e.textContent || '').trim().startsWith(text))
    els = els.filter((e) => e.getClientRects().length)
    const el = els[${t.nth ?? 0}]
    if (!el) return null
    const r = el.getBoundingClientRect()
    return { x: r.x, y: r.y, w: r.width, h: r.height }
  })()`)

const KEYS = { Escape: 27, Enter: 13, End: 35, Tab: 9, ArrowRight: 39, ArrowDown: 40 }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

/** A pointer: a finger, or a mouse that comes onto the target and rests on it before it presses. */
const hand = (tab, mouse) =>
  mouse
    ? {
        down: async (x, y) => {
          await tab.mouse('mouseMoved', x, y)
          await sleep(120)
          await tab.mouse('mousePressed', x, y)
        },
        move: (x, y) => tab.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, button: 'left', buttons: 1 }),
        up: (x, y) => tab.mouse('mouseReleased', x, y),
      }
    : {
        down: (x, y) => tab.touch('touchStart', x, y),
        move: (x, y) => tab.touch('touchMove', x, y),
        up: () => tab.touch('touchEnd'),
      }

/** The page scrolled by `dy` as a finger (or the wheel) does it, from the middle of the screen. */
export async function scroll(tab, dy, { mouse = false, speed = 3000 } = {}) {
  const { w, h } = await tab.evaluate(`({ w: innerWidth, h: innerHeight })`)
  await tab.send('Input.synthesizeScrollGesture', { x: Math.round(w / 2), y: Math.round(h * (dy > 0 ? 0.77 : 0.23)), yDistance: -dy, speed, gestureSourceType: mouse ? 'mouse' : 'touch', preventFling: true })
}

/** The page in the other theme, at once (the site's switch turns the whole page over it, which is a motion of its own). */
export const themed = (tab, theme) => tab.evaluate(`(() => { const root = document.documentElement; root.setAttribute('data-theme', '${theme}'); root.style.colorScheme = '${theme}' })()`)

/** The window at another size, at the density it has. */
export const resized = async (tab, width, height) => {
  const deviceScaleFactor = await tab.evaluate('devicePixelRatio')
  const mobile = await tab.evaluate(`matchMedia('(pointer: coarse)').matches`)
  await tab.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor, mobile })
}

/** Does the page's steps with a finger (or a mouse). Throws when a target is not on the page (a scenario that went stale must not pass as a quiet run). */
export async function perform(tab, page, { mouse = false } = {}) {
  const { down, move, up } = hand(tab, mouse)
  for (const [kind, a, b, c, d, e] of page.steps) {
    if (kind === 'wait') await sleep(a)
    else if (kind === 'tap') {
      const r = await boxOf(tab, a, page)
      if (!r) throw new Error(`${page.slug}: nothing to tap for ${JSON.stringify(a)}`)
      const at = [r.x + r.w / 2, r.y + r.h / 2]
      await down(...at)
      await sleep(50)
      await up(...at)
    } else if (kind === 'drag') {
      const r = await boxOf(tab, a, page)
      if (!r) throw new Error(`${page.slug}: nothing to drag for ${JSON.stringify(a)}`)
      const at = (f) => [r.x + r.w * f[0], r.y + r.h * f[1]]
      const [x0, y0] = at(b)
      const [x1, y1] = at(c)
      await down(x0, y0)
      for (let i = 1; i <= d; i++) {
        await sleep(e)
        const k = i / d
        const ease = 1 - (1 - k) * (1 - k)
        await move(x0 + (x1 - x0) * ease, y0 + (y1 - y0) * ease)
      }
      await sleep(e)
      await up(x1, y1)
    } else if (kind === 'type') {
      for (const ch of a) {
        await tab.send('Input.dispatchKeyEvent', { type: 'keyDown', text: ch, key: ch, unmodifiedText: ch })
        await tab.send('Input.dispatchKeyEvent', { type: 'keyUp', key: ch })
        await sleep(120)
      }
    } else if (kind === 'key') {
      const code = KEYS[a]
      await tab.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: a, code: a, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code })
      await tab.send('Input.dispatchKeyEvent', { type: 'keyUp', key: a, code: a, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code })
    } else if (kind === 'hover') {
      const r = mouse && (await boxOf(tab, a, page))
      for (let i = 0; r && i <= d; i++) {
        await tab.mouse('mouseMoved', r.x + r.w * (b[0] + ((c[0] - b[0]) * i) / d), r.y + r.h * (b[1] + ((c[1] - b[1]) * i) / d))
        await sleep(16)
      }
    } else if (kind === 'theme') await themed(tab, a)
    else if (kind === 'resize') await resized(tab, a, b)
    else if (kind === 'fling') await scroll(tab, a, { mouse })
    else throw new Error(`${page.slug}: unknown step "${kind}"`)
  }
}

/**
 * Where the page can be scrolled with no glass on the screen or near it: the top of the tallest
 * stretch of the document that holds none (a screen and `room` tall at least), or null.
 */
export const clearOfGlass = (tab, room = 400) =>
  tab.evaluate(`(() => {
    const boxes = [...document.querySelectorAll('[data-glass-host], canvas')].map((e) => e.getBoundingClientRect()).filter((r) => r.width && r.height).map((r) => [r.top + scrollY - 200, r.bottom + scrollY + 200]).sort((a, b) => a[0] - b[0])
    const end = document.documentElement.scrollHeight
    let best = null, at = 0
    for (const [t, b] of [...boxes, [end, end]]) {
      if (t - at >= innerHeight + ${room} && (!best || t - at > best[1] - best[0])) best = [at, t]
      at = Math.max(at, b)
    }
    return best ? best[0] : null
  })()`)
