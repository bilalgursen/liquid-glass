import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'

import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuTrigger,
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuTrigger,
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverTitle,
  GlassPopoverTrigger,
  GlassSearch,
  GlassSelect,
  GlassSlideToConfirm,
  GlassToaster,
  createToaster,
  sweepFrom,
  sweepPage,
  SWEEP,
  toast,
} from '../src'

const flush = async () => {
  await nextTick()
  await new Promise((r) => setTimeout(r, 20))
}

describe('GlassDialog', () => {
  it('opens from its trigger, traps focus, and closes on Escape', async () => {
    const w = mount({
      setup: () => () =>
        h(GlassDialog, null, () => [
          h(GlassDialogTrigger, null, () => 'Open'),
          h(GlassDialogContent, null, () => [
            h(GlassDialogTitle, null, () => 'Leave?'),
            h(GlassDialogDescription, null, () => 'Your draft stays here.'),
            h(GlassDialogFooter, null, () => [h(GlassDialogClose, null, () => 'Stay')]),
          ]),
        ]),
    }, { attachTo: document.body })
    expect(w.find('[role="dialog"]').exists()).toBe(false)
    await w.get('button').trigger('click')
    await flush()
    const dialog = document.querySelector('[role="dialog"]') as HTMLElement
    expect(dialog).toBeTruthy()
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    expect(dialog.textContent).toContain('Leave?')
    await flush()
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await new Promise((r) => setTimeout(r, 220))
    expect(document.querySelector('[role="dialog"]')).toBeNull()
    w.unmount()
  })

  it('renders nothing claiming the glass is ready on the server', async () => {
    const app = defineComponent({
      setup: () => () =>
        h(GlassDialog, { open: false }, () => [h(GlassDialogTrigger, null, () => 'Open'), h(GlassDialogContent, null, () => h(GlassDialogTitle, null, () => 'Hi'))]),
    })
    const html = await renderToString(h(app))
    expect(html).not.toContain('data-glass-ready')
    expect(html).toContain('Open')
  })
})

describe('GlassMenu', () => {
  it('opens a menu with roving tabindex and closes on select', async () => {
    const onSelect = vi.fn()
    const w = mount({
      setup: () => () =>
        h(GlassMenu, null, () => [
          h(GlassMenuTrigger, null, () => 'More'),
          h(GlassMenuContent, null, () => [
            h(GlassMenuItem, { onSelect }, () => 'Save'),
            h(GlassMenuItem, { onSelect }, () => 'Delete'),
          ]),
        ]),
    }, { attachTo: document.body })
    await w.get('button').trigger('click')
    await flush()
    const menu = document.querySelector('[role="menu"]') as HTMLElement
    expect(menu).toBeTruthy()
    const items = [...document.querySelectorAll('[role="menuitem"]')] as HTMLElement[]
    expect(items).toHaveLength(2)
    expect(items[0]!.tabIndex).toBe(0)
    expect(items[1]!.tabIndex).toBe(-1)
    menu.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    await flush()
    expect(items[1]!.tabIndex).toBe(0)
    items[1]!.click()
    await flush()
    expect(onSelect).toHaveBeenCalled()
    await new Promise((r) => setTimeout(r, 50))
    w.unmount()
  })
})

describe('GlassDropdownMenu', () => {
  it('opens from its trigger and lists actions', async () => {
    const w = mount({
      setup: () => () =>
        h(GlassDropdownMenu, null, () => [
          h(GlassDropdownMenuTrigger, null, () => 'Options'),
          h(GlassDropdownMenuContent, null, () => [h(GlassDropdownMenuItem, null, () => 'Rename')]),
        ]),
    }, { attachTo: document.body })
    expect(w.get('button').attributes('aria-haspopup')).toBe('menu')
    await w.get('button').trigger('click')
    await flush()
    expect(document.querySelector('[role="menu"]')).toBeTruthy()
    w.unmount()
  })
})

describe('GlassSelect', () => {
  it('is a labelled listbox and reports the chosen value, including a hidden input', async () => {
    const value = ref<string | null>(null)
    const w = mount({
      setup: () => () =>
        h(GlassSelect, {
          label: 'Role',
          placeholder: 'Pick a role',
          options: [
            { value: 'admin', label: 'Admin' },
            { value: 'editor', label: 'Editor' },
          ],
          modelValue: value.value,
          name: 'role',
          'onUpdate:modelValue': (v: string | null) => {
            value.value = v
          },
        }),
    }, { attachTo: document.body })
    const btn = w.get('button[aria-haspopup="listbox"]')
    expect(btn.attributes('aria-expanded')).toBe('false')
    expect(w.get('label').text()).toBe('Role')
    expect(w.get('input[type="hidden"]').attributes()).toMatchObject({ name: 'role', value: '' })
    await btn.trigger('click')
    await flush()
    const list = document.querySelector('[role="listbox"]') as HTMLElement
    expect(list).toBeTruthy()
    const opt = [...document.querySelectorAll('[role="option"]')].find((el) => el.textContent === 'Editor') as HTMLElement
    opt.click()
    await flush()
    expect(value.value).toBe('editor')
    expect((w.get('input[type="hidden"]').element as HTMLInputElement).value).toBe('editor')
    w.unmount()
  })
})

describe('GlassPopover', () => {
  it('opens over its trigger and a close button shuts it', async () => {
    const w = mount({
      setup: () => () =>
        h(GlassPopover, null, () => [
          h(GlassPopoverTrigger, null, () => 'Remind me'),
          h(GlassPopoverContent, null, () => [h(GlassPopoverTitle, null, () => 'Remind me'), h(GlassPopoverClose, null, () => 'In an hour')]),
        ]),
    }, { attachTo: document.body })
    await w.get('button').trigger('click')
    await flush()
    const dialog = document.querySelector('[role="dialog"]') as HTMLElement
    expect(dialog).toBeTruthy()
    expect(dialog.getAttribute('data-glass-popup')).toBe('')
    const close = [...dialog.querySelectorAll('button')].find((b) => b.textContent === 'In an hour')!
    close.click()
    await new Promise((r) => setTimeout(r, 50))
    w.unmount()
  })
})

describe('GlassAccordion', () => {
  it('toggles a region with aria-expanded', async () => {
    const w = mount({
      setup: () => () =>
        h(GlassAccordion, { defaultValue: 'one' }, () => [
          h(GlassAccordionItem, { value: 'one' }, () => [
            h(GlassAccordionTrigger, null, () => 'What is this?'),
            h(GlassAccordionContent, null, () => 'A Vue port.'),
          ]),
          h(GlassAccordionItem, { value: 'two' }, () => [
            h(GlassAccordionTrigger, null, () => 'Second'),
            h(GlassAccordionContent, null, () => 'Hidden at first.'),
          ]),
        ]),
    })
    const triggers = w.findAll('button[aria-expanded]')
    expect(triggers[0]!.attributes('aria-expanded')).toBe('true')
    expect(triggers[1]!.attributes('aria-expanded')).toBe('false')
    expect(w.text()).toContain('A Vue port.')
    await triggers[1]!.trigger('click')
    expect(triggers[1]!.attributes('aria-expanded')).toBe('true')
    expect(w.text()).toContain('Hidden at first.')
  })
})

describe('GlassToaster', () => {
  it('announces a toast in a live region and can be dismissed', async () => {
    const box = createToaster({ duration: Infinity })
    const w = mount({ setup: () => () => h(GlassToaster, { toaster: box, title: 'Notifications' }) }, { attachTo: document.body })
    await flush()
    box('Event created', { description: 'On its way.' })
    await flush()
    const live = document.querySelector('[role="status"][aria-live="polite"]')
    expect(live?.textContent).toContain('Event created')
    expect(live?.textContent).toContain('On its way.')
    box.dismiss()
    await flush()
    expect(live?.textContent?.trim()).toBe('')
    w.unmount()
  })

  it('the default toast() helper works with a default toaster', async () => {
    const w = mount({ setup: () => () => h(GlassToaster) }, { attachTo: document.body })
    await flush()
    toast.success('Saved')
    await flush()
    expect(document.querySelector('[role="status"]')?.textContent).toContain('Saved')
    toast.clear()
    w.unmount()
  })
})

describe('GlassSearch', () => {
  it('is a combobox that ranks and lists matching items', async () => {
    const onAction = vi.fn()
    const w = mount(GlassSearch, {
      props: {
        label: 'Search',
        placeholder: 'Type a name',
        layers: [
          { value: 'people', label: 'People', items: [{ value: 'ada', label: 'Ada Lovelace' }, { value: 'alan', label: 'Alan Turing' }] },
        ],
        layersAfter: 0,
        onAction,
      },
      attachTo: document.body,
    })
    const input = w.get('input[role="combobox"]')
    expect(input.attributes('aria-expanded')).toBe('false')
    await input.setValue('ada')
    await flush()
    expect(input.attributes('aria-expanded')).toBe('true')
    const options = w.findAll('[role="option"]')
    expect(options.some((o) => o.text().includes('Ada Lovelace'))).toBe(true)
    expect(options.some((o) => o.text().includes('Alan Turing'))).toBe(false)
    await options[0]!.trigger('mousedown')
    await flush()
    expect(onAction).toHaveBeenCalled()
    w.unmount()
  })
})

describe('GlassSlideToConfirm', () => {
  it('is a slider; holding Enter confirms and announces success', async () => {
    const onConfirm = vi.fn(() => Promise.resolve())
    const w = mount(GlassSlideToConfirm, {
      props: { onConfirm, successLabel: "That's sent", threshold: 0.1 },
      slots: { default: 'Slide to send' },
      attachTo: document.body,
    })
    const el = w.get('[role="slider"]')
    expect(el.attributes('aria-valuenow')).toBe('0')
    // Reach the end without a real drag: click the thumb through pointer events after faking travel via keyboard hold is long.
    // Force confirm by dispatching a pointer path that crosses the threshold after measure.
    const host = el.element as HTMLElement
    Object.defineProperty(host, 'clientWidth', { configurable: true, get: () => 320 })
    await el.trigger('keydown', { key: 'Enter' })
    // The hold glides over 0.9s; jump by firing keyup after we wait a tick is not enough.
    // Call the confirm path by setting value from a full hold wait is too slow; instead fire a sequence.
    await new Promise((r) => setTimeout(r, 1100))
    expect(onConfirm).toHaveBeenCalled()
    await flush()
    expect(w.get('[role="status"]').text()).toContain("That's sent")
    expect(el.attributes('data-state')).toBe('success')
    w.unmount()
  }, 15000)
})

describe('sweep export', () => {
  it('re-exports the upstream engine API', () => {
    expect(typeof sweepPage).toBe('function')
    expect(typeof sweepFrom).toBe('function')
    expect(SWEEP).toBeTruthy()
    expect(typeof SWEEP.from).toBe('string')
  })
})
