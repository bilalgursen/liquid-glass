// Nuxt module for @unkn0wn1/liquid-glass-vue. One line in nuxt.config:
//
//   modules: ['@unkn0wn1/liquid-glass-nuxt']
//
// Registers the glass components for auto-import and adds their stylesheet (the components'
// utility classes + the glass CSS), so server-rendered pages show the plain CSS fallback look.
// The glass itself is client-only by construction: the components render their markup and an
// empty, hidden <canvas> on the server, and the WebGL2 engine only starts in onMounted, so the
// server HTML and the first client render match (no hydration mismatches).
import { addComponent, defineNuxtModule } from '@nuxt/kit'

export interface ModuleOptions {
  /** Add the package stylesheet to every page (default true). Turn off if you compile the classes with your own Tailwind. */
  css: boolean
  /** Prefix for the component names, e.g. `Ui` → `<UiGlassButton>` (default none). */
  prefix: string
}

export const components = ['GlassButton', 'GlassActionButton', 'GlassButtonGroup', 'GlassButtonGroupItem', 'GlassButtonGroupSeparator', 'GlassButtonGroupText', 'GlassCard', 'GlassBadge', 'GlassTabs', 'GlassLens', 'GlassLayer', 'GlassSwap', 'GlassReveal', 'GlassSwitch', 'GlassRangeSlider', 'GlassCheckbox', 'GlassIcon', 'GlassPopupAnchor', 'GlassPopupSurface', 'GlassPopupText', 'GlassPopover', 'GlassPopoverTrigger', 'GlassPopoverContent', 'GlassPopoverTitle', 'GlassPopoverDescription', 'GlassPopoverClose', 'GlassMenu', 'GlassMenuTrigger', 'GlassMenuContent', 'GlassMenuItem', 'GlassMenuCheckboxItem', 'GlassMenuRadioGroup', 'GlassMenuRadioItem', 'GlassMenuGroup', 'GlassMenuLabel', 'GlassMenuShortcut', 'GlassMenuSeparator', 'GlassMenuSub', 'GlassMenuSubTrigger', 'GlassMenuSubContent', 'GlassDropdownMenu', 'GlassDropdownMenuTrigger', 'GlassDropdownMenuContent', 'GlassDropdownMenuItem', 'GlassDropdownMenuSeparator', 'GlassSelect', 'GlassDialog', 'GlassDialogTrigger', 'GlassDialogContent', 'GlassDialogTitle', 'GlassDialogDescription', 'GlassDialogFooter', 'GlassDialogClose', 'GlassToaster', 'GlassToast', 'GlassToastTitle', 'GlassToastDescription', 'GlassToastAction', 'GlassToastClose', 'GlassAccordion', 'GlassAccordionList', 'GlassAccordionItem', 'GlassAccordionTrigger', 'GlassAccordionContent', 'GlassAccordionPrevious', 'GlassAccordionNext', 'GlassAccordionClose', 'GlassSearch', 'GlassSlideToConfirm'] as const

const PKG = '@unkn0wn1/liquid-glass-vue'

export default defineNuxtModule<ModuleOptions>({
  meta: { name: '@unkn0wn1/liquid-glass-nuxt', configKey: 'liquidGlass', compatibility: { nuxt: '>=3.0.0' } },
  defaults: { css: true, prefix: '' },
  setup(options, nuxt) {
    if (options.css) nuxt.options.css.push(`${PKG}/style.css`)
    nuxt.options.build.transpile.push(PKG)
    for (const name of components) addComponent({ name: `${options.prefix}${name}`, export: name, filePath: PKG })
  },
})
