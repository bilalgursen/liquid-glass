import { HELD, type DocPage } from '../types.ts'
import { START_PAGES } from './start.ts'
import { buttonPage } from './button.ts'
import { actionButtonPage } from './action-button.ts'
import { tabsPage } from './tabs.ts'
import { badgePage } from './badge.ts'
import { slideToConfirmPage } from './slide-to-confirm.ts'
import { cardPage } from './card.ts'
import { sliderPage } from './slider.ts'
import { switchPage } from './switch.ts'
import { checkboxPage } from './checkbox.ts'
import { selectPage } from './select.ts'
import { buttonGroupPage } from './button-group.ts'
import { dropdownMenuPage } from './dropdown-menu.ts'
import { popoverPage } from './popover.ts'
import { menuPage } from './menu.ts'
import { searchPage } from './search.ts'
import { inputPage } from './input.ts'
import { dialogPage } from './dialog.ts'
import { accordionPage } from './accordion.ts'
import { toastPage } from './toast.ts'
import { dateReelPage } from './date-reel.ts'
import { carouselPage } from './carousel.ts'
import { sweepPage } from './sweep.ts'

const EVERY_PAGE: DocPage[] = [
  ...START_PAGES,
  buttonPage,
  actionButtonPage,
  tabsPage,
  badgePage,
  slideToConfirmPage,
  cardPage,
  sliderPage,
  switchPage,
  checkboxPage,
  selectPage,
  buttonGroupPage,
  dropdownMenuPage,
  popoverPage,
  menuPage,
  searchPage,
  inputPage,
  dialogPage,
  accordionPage,
  toastPage,
  dateReelPage,
  carouselPage,
  sweepPage,
]

export const PAGES = EVERY_PAGE.filter((p) => !HELD.has(p.slug))

/** Components held back for now, shown in the docs menu with "Soon" beside their name. */
export const SOON = EVERY_PAGE.filter((p) => HELD.has(p.slug))

export const pageBySlug = (slug: string) => PAGES.find((p) => p.slug === slug)

/** Every component page, in showcase order. */
export const CATALOG = PAGES.filter((p) => p.group === 'components')
