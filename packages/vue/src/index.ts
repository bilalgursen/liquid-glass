// Liquid Glass for Vue 3 — a port of Liquid Glass UI by Bilal Abdullah Gürşen
// (https://github.com/bilalgursen/liquid-glass, MIT). The WebGL2 engine and shaders are the
// upstream files, used byte-for-byte; only the framework wrappers are rewritten for Vue.
import type { App, Plugin } from 'vue'

import GlassBadge from './components/GlassBadge.vue'
import GlassButton from './components/GlassButton.vue'
import GlassCard from './components/GlassCard.vue'
import GlassLayer from './components/GlassLayer.vue'
import GlassLens from './components/GlassLens.vue'
import GlassTabs from './components/GlassTabs.vue'
import { GlassSwap } from './components/GlassSwap'
import Checkbox from './controls/Checkbox.vue'
import Icon from './controls/Icon.vue'
import RangeSlider from './controls/RangeSlider.vue'
import Switch from './controls/Switch.vue'

export { GlassButton, GlassCard, GlassBadge, GlassTabs, GlassLens, GlassLayer, GlassSwap, Switch, RangeSlider, Checkbox, Icon }
export { Switch as GlassSwitch, RangeSlider as GlassRangeSlider, Checkbox as GlassCheckbox, Icon as GlassIcon }
export type { GlassButtonSize } from './components/GlassButton.vue'
export type { GlassTabOption } from './components/GlassTabs.vue'
export type { Theme } from './core/shared'
export type { IconName } from './controls/icons'
export { iconNames } from './controls/icons'
export { mountGlassLens } from './core/glass-lens-core.generated'
export { mountGlassBadge } from './core/glass-badge-core.generated'
export { ensureGlassStyles } from './core/styles'
export { useGlassCanvas } from './core/useGlassCanvas'
export {
  GLASS_CSS,
  followGlass,
  lightGlass,
  whenSettled,
  mountGlassLayer,
  type GlassDroplet,
  type GlassLayerProps,
  type GlassMaterial,
  type GlassOptics,
} from './core/glass-layer-core.generated'
// The page's tempo: `default` or `quick` (Emil Kowalski's timings).
export { setGlassTempo, glassTempo, QUICK, type GlassTempo } from './core/upstream'

/** Every component, by the names used in templates. */
export const components = {
  GlassButton,
  GlassCard,
  GlassBadge,
  GlassTabs,
  GlassLens,
  GlassLayer,
  GlassSwap,
  GlassSwitch: Switch,
  GlassRangeSlider: RangeSlider,
  GlassCheckbox: Checkbox,
  GlassIcon: Icon,
}

/** `app.use(LiquidGlass)` registers every component globally. */
export const LiquidGlass: Plugin = {
  install(app: App) {
    for (const [name, component] of Object.entries(components)) app.component(name, component)
  },
}
export default LiquidGlass
