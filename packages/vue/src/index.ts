// Liquid Glass for Vue 3 — a port of Liquid Glass UI by Bilal Abdullah Gürşen
// (https://github.com/bilalgursen/liquid-glass, MIT). The WebGL2 engine and shaders are the
// upstream files, used byte-for-byte; only the framework wrappers are rewritten for Vue.
import type { App, Plugin } from 'vue'

import GlassActionButton from './components/GlassActionButton.vue'
import GlassBadge from './components/GlassBadge.vue'
import GlassButton from './components/GlassButton.vue'
import GlassButtonGroup from './components/GlassButtonGroup.vue'
import GlassButtonGroupItem from './components/GlassButtonGroupItem.vue'
import GlassButtonGroupSeparator from './components/GlassButtonGroupSeparator.vue'
import GlassButtonGroupText from './components/GlassButtonGroupText.vue'
import GlassCard from './components/GlassCard.vue'
import GlassLayer from './components/GlassLayer.vue'
import GlassLens from './components/GlassLens.vue'
import GlassTabs from './components/GlassTabs.vue'
import { GlassReveal } from './components/GlassReveal'
import { GlassSwap } from './components/GlassSwap'
import Checkbox from './controls/Checkbox.vue'
import Icon from './controls/Icon.vue'
import RangeSlider from './controls/RangeSlider.vue'
import Switch from './controls/Switch.vue'

export { GlassButton, GlassActionButton, GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator, GlassButtonGroupText, GlassCard, GlassBadge, GlassTabs, GlassLens, GlassLayer, GlassSwap, GlassReveal, Switch, RangeSlider, Checkbox, Icon }
export { Switch as GlassSwitch, RangeSlider as GlassRangeSlider, Checkbox as GlassCheckbox, Icon as GlassIcon }
export type { GlassButtonSize } from './components/GlassButton.vue'
export type { GlassActionState, GlassActionSweep } from './components/action'
export type { GlassButtonGroupSize, GlassButtonGroupOrientation } from './components/group'
export { GLASS_REVEAL } from './components/GlassReveal'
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
  GlassActionButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassButtonGroupText,
  GlassCard,
  GlassBadge,
  GlassTabs,
  GlassLens,
  GlassLayer,
  GlassSwap,
  GlassReveal,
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
