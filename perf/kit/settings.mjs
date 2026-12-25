// What a page of the site is measured (or recorded) as: which screen, which theme, which density.
//
//   phone     393 × 780, touch, an Android user agent, the processor slowed six times (PHONE)
//   desktop   1440 × 900, a mouse, nothing slowed (DESKTOP)
//   device    a real phone on this machine's USB, its Chrome forwarded to a port (`--device 9222`,
//             see "A real phone" in perf/README.md): nothing emulated, nothing slowed, its own
//             screen and density
//
// On the command line, for every script of this folder:
//
//   --profile phone,desktop   (phone)          --theme light,dark   (light)
//   --dpr 1,2                                  --device 9222        in place of --profile and --dpr
//   --width 390               the phone another width (some of what glass does hangs on where it lands on the px)
//
// A setting has a tag, which names its files and its line in the budget: `2x`, `2x-dark`,
// `1x-desktop`, `2x-desktop-dark`, `2x-w390`, `device`, `device-dark`. (The phone in the light theme
// keeps the name it had before there was anything else: `button@2x`.)
import { DESKTOP, PHONE, connect, launch, openTab } from '../lib/cdp.mjs'

const list = (s) => String(s).split(',').map((x) => x.trim()).filter(Boolean)

/** `--name value` out of the command line. */
export const optOf = (args) => (name, fallback) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : fallback)

export function settingsOf(opt, defaults = {}) {
  const themes = list(opt('theme', defaults.theme ?? 'light'))
  for (const t of themes) if (t !== 'light' && t !== 'dark') throw new Error(`no theme "${t}" (light or dark)`)
  const device = opt('device', null)
  if (device) return themes.map((theme) => ({ profile: 'device', device: Number(device), theme, dpr: null, cpu: 1 }))
  const out = []
  for (const profile of list(opt('profile', defaults.profile ?? 'phone'))) {
    if (profile !== 'phone' && profile !== 'desktop') throw new Error(`no profile "${profile}" (phone or desktop; a real phone is --device <port>)`)
    for (const dpr of list(opt('dpr', defaults.dpr ?? '1,2')).map(Number))
      for (const theme of themes) out.push({ profile, theme, dpr, cpu: Number(opt('cpu', profile === 'desktop' ? 1 : (defaults.cpu ?? PHONE.cpu))), ...(profile === 'phone' && opt('width', null) && { width: Number(opt('width')) }) })
  }
  return out
}

/** The setting a script is called with in code (`{ dpr: 2 }`) made whole. */
export const settingOf = (s = {}) => ({ profile: 'phone', theme: 'light', dpr: 2, ...s, cpu: s.cpu ?? (s.profile === 'desktop' || s.profile === 'device' ? 1 : PHONE.cpu) })

export const tagOf = (s) => [s.profile === 'device' ? 'device' : `${s.dpr}x`, s.profile === 'desktop' && 'desktop', s.width && `w${s.width}`, s.theme === 'dark' && 'dark'].filter(Boolean).join('-')

/** `button@2x-dark`: what a page's runs in one setting are filed under. */
export const keyOf = (page, s) => `${page.slug}@${tagOf(s)}`

/** Is it a finger (or a mouse)? */
export const touches = (s) => s.profile !== 'desktop'

/** The browser a setting is run in: one of its own, started for it, or the phone's, which is left running. */
export const browserOf = (s, flags = []) => (s.profile === 'device' ? connect({ port: s.device }) : launch({ flags }))

/** A tab of that browser as the setting has it (the processor is not slowed yet: `tab.throttle()`). */
export async function tabOf(browser, s, { inject = [], patch = [], fontsFirst = false } = {}) {
  const phone = s.profile === 'device' ? null : { ...(s.profile === 'desktop' ? DESKTOP : PHONE), ...(s.width && { width: s.width }), dpr: s.dpr, cpu: s.cpu }
  const tab = await openTab(browser, { phone, theme: s.theme, inject, patch, fontsFirst })
  // Nothing of a run depends on the network outside the build: the analytics and the star count are held back.
  await tab.send('Network.setBlockedURLs', { urls: ['*v.akalan.dev*', '*api.github.com*'] })
  // (A phone's browser is not started for the run: what it kept of the site from the last one is thrown away.)
  if (s.profile === 'device') await tab.send('Network.clearBrowserCache').catch(() => {})
  return tab
}

/** The runs of a folder, by what they are filed under. */
export const RUN = /^(.+@.+)-(\d+)\.json$/
