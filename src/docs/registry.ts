// Shadcn registry definitions. Every item installs into components/liquid-glass/.
// Files are copied byte-for-byte; nothing is generated or rewritten.
import { HELD, liquid, type RegistryItem } from './types.ts'

/** One item per component. The item that installs all of them is built from this list below, so it can never fall behind it. */
const ITEMS: RegistryItem[] = [
  { name: 'button', title: 'GlassButton', description: 'Press: a clear or tinted glass button that swells under the pointer. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-button.tsx')], dependencies: ['@ui-sdk/core'] },
  {
    name: 'action-button',
    title: 'GlassActionButton',
    description: 'Merge: an async action button whose arrow droplet melts into the body when pressed, and stays; with `sweep`, its success turns the whole page behind a wave of colour (sweepPage, its wave and the page\'s gather included).',
    entries: [liquid('glass-action-button.tsx')],
  },
  { name: 'tabs', title: 'GlassTabs', description: 'Travel: a segmented control whose selection travels as a lens (GlassLens included). Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-tabs.tsx'), liquid('glass-counter.tsx')], dependencies: ['@ui-sdk/core'] },
  { name: 'badge', title: 'GlassBadge', description: 'Flow: a glass badge with its text flowing through the lens.', entries: [liquid('glass-badge.tsx')] },
  {
    name: 'slide-to-confirm',
    title: 'GlassSlideToConfirm',
    description: 'Drag: a slide-to-confirm track whose glass thumb is dragged to the end to run one deliberate action.',
    entries: [liquid('glass-slide-to-confirm.tsx')],
  },
  {
    name: 'card',
    title: 'GlassCard',
    description: 'Hold: a frosted glass card that holds your content while its rim bends what slides behind.',
    entries: [liquid('glass-card.tsx')],
  },
  {
    name: 'button-group',
    title: 'GlassButtonGroup',
    description: 'Share: related actions in one body of glass, side by side or stacked, with separators and text; a toolbar with one tab stop and arrow keys between its items. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-button-group.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
  // The controls below are drawn by their own renderer (controls/glass), plain WebGL2 like the engine; their behaviour is UI SDK's.
  { name: 'slider', title: 'RangeSlider', description: 'Slide: a range slider whose glass thumb opens into a wide lens while held. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('controls/RangeSlider.tsx')], dependencies: ['@ui-sdk/core'] },
  { name: 'switch', title: 'Switch', description: 'Flip: an on/off switch whose knob swells into a clear lens as it crosses the track. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('controls/Switch.tsx')], dependencies: ['@ui-sdk/core'] },
  { name: 'checkbox', title: 'Checkbox', description: 'Tick: a checkbox under a cap of clear glass. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('controls/Checkbox.tsx')], dependencies: ['@ui-sdk/core'] },  // Behaviour (keyboard, focus, the top layer, ARIA) comes from UI SDK; the glass is the kit's own engine.
  {
    name: 'select',
    title: 'GlassSelect',
    description: 'Stretch: a select whose list swells out of its button as one body of glass, on a neck that stretches and snaps (GlassPopup included). Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-select.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
  {
    name: 'dropdown-menu',
    title: 'GlassDropdownMenu',
    description: 'Open: a menu of actions that swells out of its trigger, or out of a whole GlassButtonGroup, as one body of glass (GlassPopup included). Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-dropdown-menu.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
  {
    name: 'popover',
    title: 'GlassPopover',
    description: 'Unfold: a small surface its button unfolds into, right where the button is (GlassPopup included). Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-popover.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
  {
    name: 'menu',
    title: 'GlassMenu',
    description: 'Grow: a menu its button (or a whole GlassButtonGroup) grows into, on any side, with submenus, checkbox and radio items, groups and shortcuts (GlassPopup included). Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-menu.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
  {
    name: 'search',
    title: 'GlassSearch',
    description: 'Find: a search field that looks in several layers at once, lets them bud off its end as droplets when it is left empty, and grows down into its results. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-search.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
  {
    name: 'input',
    title: 'GlassInput',
    description: 'Type: a text field of frosted glass whose clear button pinches off its end as a droplet while there is text, and melts back in as the text goes; a value that fails its check shakes it, and its message rises in under it as a pill (GlassInputError). Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-input.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
  {
    name: 'dialog',
    title: 'GlassDialog',
    description: 'Rise: a pane of frosted glass that rises over the whole page while the page dims and waits, as a dialog or an alert dialog that asks a question (GlassCard and GlassButton included). Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-dialog.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
  {
    name: 'accordion',
    title: 'GlassAccordion',
    description: 'Expand: a list of glass pills that each expand into a card while the others make room, with up, down and close buttons; or, as tiles, a block that parts to let one open. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-accordion.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
  {
    name: 'toast',
    title: 'GlassToaster',
    description: 'Arrive: toasts of frosted glass that the page leans in towards as they arrive, piled up behind the newest, opened by a press into a list with a header that shows less or clears it, and swiped away (the page\'s gather and GlassButton included). Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-toast.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
  {
    name: 'date-reel',
    title: 'GlassDateReel',
    description: 'Spin: a date and time picker of wheels that glide on when flicked and land on an entry, each wheel a segment of UI SDK\'s Date Input, so the keyboard, typing and the form are its. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-date-reel.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
  {
    name: 'carousel',
    title: 'GlassCarousel',
    description: 'Browse: a row of slides (or a column, `orientation="vertical"`) with the current one in the middle and its neighbours at the sides, smaller and dimmer; dragged, flicked or stepped through with round glass buttons, over a pill of dots whose current one is a bar that fills while it rotates (GlassButton included). Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-carousel.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
  {
    name: 'sweep',
    title: 'sweepPage',
    description: 'Turn: a page that turns behind a wave of colour that bends and blurs it as it crosses the screen, from the side you choose and in your colours, while the page leans in towards where the wave will come from and is struck as it leaves (the page\'s gather and the wave\'s two files included). No packages.',
    entries: [liquid('glass-sweep.ts')],
  },
]

const LIVE_ITEMS = ITEMS.filter((item) => !HELD.has(item.name))

export const REGISTRY: RegistryItem[] = [
  {
    name: 'liquid-glass',
    title: 'Liquid Glass (everything)',
    description: 'Every component of the kit and its building blocks, in `components/liquid-glass/`. Needs @ui-sdk/core and @ui-sdk/react.',
    // The index, and every file a component's own item installs: the controls and the components imported from their own file are not in the index.
    entries: [liquid('index.ts'), ...LIVE_ITEMS.flatMap((item) => item.entries)],
    dependencies: ['@ui-sdk/core'],
    docs: 'introduction',
  },
  ...LIVE_ITEMS,
]
