# Liquid Glass for Vue

**A Vue 3 port of [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) by [Bilal Abdullah Gürşen](https://github.com/bilalgursen).**
All of the look is his work: the WebGL2 engine, the shaders, the spring values and the component
designs. This package uses his engine and shader files **byte-for-byte**, and only rewrites the React
wrappers as Vue components. Upstream docs: https://liquidglass.onemorethink.dev/docs. MIT, original
copyright kept (see [LICENSE](./LICENSE)).

> This is an unofficial port and is not endorsed by the upstream author. Please report issues with
> the Vue port here, not upstream.

## Components

| Component | Upstream | Status |
| --- | --- | --- |
| `GlassButton` | `glass-button.tsx` (press) | ported, verified in a browser |
| `GlassSwitch` (`Switch`) | `controls/Switch.tsx` (flip) | ported, verified in a browser |
| `GlassRangeSlider` (`RangeSlider`) | `controls/RangeSlider.tsx` (slide) | ported, verified in a browser |
| `GlassCheckbox` (`Checkbox`) | `controls/Checkbox.tsx` (tick) | ported, verified in a browser |
| `GlassCard` | `glass-card.tsx` (hold) | ported, verified in a browser |
| `GlassBadge` | `glass-badge.tsx` (flow) | ported, verified in a browser |
| `GlassTabs` + `GlassLens` | `glass-tabs.tsx`, `glass-lens.tsx` (travel) | ported, verified in a browser |
| `GlassLayer`, `GlassSwap` | `glass-layer.tsx` building blocks | ported |
| Action Button, Slide to Confirm, Button Group, Search, Dialog, Accordion, Toast, Popover / Menu / Select / Dropdown (GlassPopup), `sweepPage` | | not ported yet |

## Use

```sh
npm i @unkn0wn1/liquid-glass-vue   # not published yet: see "Installing" below
```

```ts
import { createApp } from 'vue'
import LiquidGlass from '@unkn0wn1/liquid-glass-vue'
import '@unkn0wn1/liquid-glass-vue/style.css'

createApp(App).use(LiquidGlass).mount('#app') // or import components one by one
```

```vue
<GlassButton>Get started</GlassButton>
<GlassButton material="tinted" class="bg-sky-500 text-white" :on-click="save">Save</GlassButton>
<GlassButton :as="RouterLink" to="/docs">Read the docs</GlassButton>

<GlassSwitch v-model="on" label="Notifications" />
<GlassRangeSlider v-model="volume" label="Volume" start-icon="volume" />
<GlassCheckbox v-model="remember" />
<GlassTabs v-model="view" aria-label="View" :options="[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }]" />
<GlassCard class="w-64 p-5">…</GlassCard>
<GlassBadge>New</GlassBadge>
```

Props follow upstream's, with Vue conventions: `v-model` instead of `checked`/`value` + `onChange`,
`class` instead of `className`, `as` instead of `asChild`, the icon of a button in `#icon`.
Dark mode follows `data-theme="dark"` (as upstream) or `class="dark"` on an ancestor.

### Nuxt

```ts
// nuxt.config.ts
export default defineNuxtConfig({ modules: ['@unkn0wn1/liquid-glass-nuxt'] })
```

Components are auto-imported and the stylesheet is added. Options (`liquidGlass` key): `css`
(default `true`) and `prefix` (default none).

## SSR

The server renders each component's plain CSS look (upstream's own fallback, plus CSS fallbacks for
the switch, slider and checkbox, which upstream draws only on canvas). The glass canvas is an empty,
zero-size element in the server HTML, and the WebGL2 engine starts only in `onMounted`, so the first
client render matches the server's and hydrates without mismatches. Once the first glass frame is
drawn the host gets `data-glass-ready` and the fallback steps aside. Without WebGL2 the CSS look stays.

## Behaviour that replaces UI SDK

Upstream takes keyboard, focus, ARIA and form behaviour from UI SDK (React only). Here it is rebuilt:

- **Button**: a native `<button>` (or your `as` element); `onClick` may return a Promise, and the
  button stays pending (`aria-busy`, `aria-disabled`, no second press) until it settles.
- **Switch / Checkbox**: native `<button role="switch|checkbox">` with `aria-checked`, Space (and
  Enter for the switch) toggles, the `<label>` is linked, `name` submits `on` through a hidden input.
- **Slider**: a visually hidden native `<input type="range">` takes focus, keys (arrows, Home/End,
  PageUp/PageDown by a tenth), the label, screen-reader gestures and form submission.
- **Tabs**: a WAI-ARIA radio group with a roving tabindex; arrows / Home / End move the selection
  (skipping disabled options), `name` submits through a hidden input.

## How the port stays in step with upstream

- Engine and shader files (listed with hashes in `engine-files.json`) are imported from
  `src/components/liquid-glass/` where upstream keeps them. `npm run check:engine` fails if any differs.
- `GlassLayer`, `GlassBadge` and `GlassLens` are thin React shells around plain DOM/engine code. That
  code is **generated** from the upstream `.tsx` files (`scripts/generate-layer-core.mjs`) rather
  than hand-ported, so upstream fixes flow in on the next sync.
- A weekly GitHub Action (`.github/workflows/upstream-sync.yml`) opens a PR when upstream changes an
  engine file or a wrapper the port depends on.

## Development

```sh
cd packages
npm ci
npm run ci          # engine check, typecheck, tests (incl. SSR + hydration), builds, Nuxt SSR smoke test
npm run dev -w liquid-glass-playground   # the demo, http://localhost:3000
```

## Installing (not published)

Nothing is published to npm yet. Until it is, build and pack the two packages
(`npm run build && npm pack -w @unkn0wn1/liquid-glass-vue -w @unkn0wn1/liquid-glass-nuxt` in
`packages/`) and install the tarballs.
