import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, h, nextTick, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'

import { Checkbox, GlassActionButton, GlassBadge, GlassButton, GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator, GlassButtonGroupText, GlassCard, GlassSwap, GlassTabs, RangeSlider, Switch } from '../src'

const flush = async () => {
  await nextTick()
  await new Promise((r) => setTimeout(r, 0))
}

describe('Switch', () => {
  it('is a switch: role, aria-checked, toggles on click (keyboard and label clicks arrive as clicks)', async () => {
    const w = mount(Switch, { props: { label: 'Wi-Fi' } })
    const btn = w.get('button[role="switch"]')
    expect(btn.attributes('aria-checked')).toBe('false')
    await btn.trigger('click')
    expect(btn.attributes('aria-checked')).toBe('true')
    expect(w.emitted('update:modelValue')?.[0]).toEqual([true])
    // The label points at the control.
    expect(w.get('label').attributes('for')).toBe(btn.attributes('id'))
  })
  it('submits "on" under its name only while on', async () => {
    const w = mount(Switch, { props: { name: 'notify', modelValue: false } })
    expect(w.find('input[type="hidden"]').exists()).toBe(false)
    await w.setProps({ modelValue: true })
    expect(w.get('input[type="hidden"]').attributes()).toMatchObject({ name: 'notify', value: 'on' })
  })
  it('does nothing when disabled', async () => {
    const w = mount(Switch, { props: { disabled: true } })
    await w.get('button').trigger('click')
    expect(w.emitted('update:modelValue')).toBeUndefined()
  })
  it('shows the CSS fallback until the glass draws (no WebGL2 in the test DOM)', () => {
    const w = mount(Switch)
    expect(w.find('[data-glass-fallback]').exists()).toBe(true)
  })
})

describe('Checkbox', () => {
  it('is a checkbox and toggles', async () => {
    const w = mount(Checkbox, { props: { modelValue: false, name: 'remember' } })
    const btn = w.get('button[role="checkbox"]')
    expect(btn.attributes('aria-checked')).toBe('false')
    await btn.trigger('click')
    expect(btn.attributes('aria-checked')).toBe('true')
    expect(w.get('input[type="hidden"]').attributes('name')).toBe('remember')
  })
})

describe('RangeSlider', () => {
  it('drives a native range input: value, name, label, input events', async () => {
    const w = mount(RangeSlider, { props: { modelValue: 30, name: 'volume', label: 'Volume' } })
    const input = w.get('input[type="range"]')
    expect((input.element as HTMLInputElement).value).toBe('30')
    expect(input.attributes('name')).toBe('volume')
    expect(w.get('label').attributes('for')).toBe(input.attributes('id'))
    ;(input.element as HTMLInputElement).value = '42'
    await input.trigger('input')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([42])
  })
  it('PageUp/PageDown move a tenth of the range', async () => {
    const w = mount(RangeSlider, { props: { modelValue: 50, min: 0, max: 200, step: 1 } })
    const input = w.get('input[type="range"]')
    await input.trigger('keydown', { key: 'PageUp' })
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([70])
    await input.trigger('keydown', { key: 'PageDown' })
    await input.trigger('keydown', { key: 'PageDown' })
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([30])
  })
})

describe('GlassButton', () => {
  it('is a glass host button with the fallback look', () => {
    const w = mount(GlassButton, { slots: { default: 'Save' } })
    const el = w.get('button')
    expect(el.attributes('data-glass-host')).toBe('')
    expect(el.attributes('type')).toBe('button')
    expect(el.classes()).toContain('rounded-full')
    // The glass layer's canvas is the host's first child.
    expect(el.element.firstElementChild?.tagName).toBe('CANVAS')
  })
  it('keeps your own corners and renders as another element', () => {
    const w = mount(GlassButton, { props: { as: 'a' }, attrs: { href: '/docs', class: 'rounded-lg' }, slots: { default: 'Docs' } })
    const el = w.get('a')
    expect(el.attributes('href')).toBe('/docs')
    expect(el.classes()).toContain('rounded-lg')
    expect(el.classes()).not.toContain('rounded-full')
  })
  it('stays pending while the Promise from onClick runs: no second press', async () => {
    let resolve!: () => void
    const onClick = vi.fn(() => new Promise<void>((r) => (resolve = r)))
    const w = mount(GlassButton, { props: { onClick }, slots: { default: 'Pay' } })
    await w.get('button').trigger('click')
    expect(w.get('button').attributes('aria-busy')).toBe('true')
    await w.get('button').trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)
    resolve()
    await flush()
    expect(w.get('button').attributes('aria-busy')).toBeUndefined()
    await w.get('button').trigger('click')
    expect(onClick).toHaveBeenCalledTimes(2)
  })
})

describe('GlassSwap', () => {
  it('renders as-is at first, then letters out of a blur when the text changes', async () => {
    const label = ref('Save')
    const w = mount({ setup: () => () => h(GlassSwap, null, () => label.value) })
    expect(w.html()).not.toContain('data-glass-letter')
    expect(w.text()).toBe('Save')
    label.value = 'Saved'
    await nextTick()
    expect(w.findAll('[data-glass-letter]')).toHaveLength(5)
    expect(w.get('.sr-only').text()).toBe('Saved')
  })
  it('does not replay for the same look', async () => {
    const n = ref(0)
    const w = mount({ setup: () => () => h('div', { 'data-n': n.value }, [h(GlassSwap, null, () => 'Same')]) })
    n.value++
    await nextTick()
    expect(w.html()).not.toContain('data-glass-letter')
  })
})

describe('GlassCard', () => {
  it('is a glass host with default corners, the CSS look vars and your content', () => {
    const w = mount(GlassCard, { props: { tint: 0.5 }, attrs: { class: 'w-64 p-5' }, slots: { default: '<p>Hello</p>' } })
    const el = w.get('[data-glass-host]')
    expect(el.classes()).toContain('rounded-[28px]')
    expect(el.classes()).toContain('w-64')
    expect(el.attributes('style')).toContain('--glass-card-tint: 50%')
    expect(el.element.firstElementChild?.tagName).toBe('CANVAS')
    expect(el.text()).toContain('Hello')
  })
})

describe('GlassBadge', () => {
  it('reads its text from the slot, for screen readers and the CSS marquee', () => {
    const w = mount(GlassBadge, { slots: { default: 'New' } })
    expect(w.get('.sr-only').text()).toBe('New')
    expect(w.findAll('[data-glass-marquee] .px-1')).toHaveLength(4)
  })
})

describe('GlassTabs', () => {
  const options = [
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month', disabled: true },
    { value: 'year', label: 'Year' },
  ]
  it('is a radio group with one tab stop and the highlight on the selection', () => {
    const w = mount(GlassTabs, { props: { options, modelValue: 'week', ariaLabel: 'Range', name: 'range' } })
    expect(w.get('[role=radiogroup]').attributes('aria-label')).toBe('Range')
    const radios = w.findAll('[role=radio]')
    expect(radios.map((r) => r.attributes('tabindex'))).toEqual(['-1', '0', '-1', '-1'])
    expect(radios[1].attributes('aria-checked')).toBe('true')
    expect(radios[1].find('[data-glass-highlight]').exists()).toBe(true)
    expect(w.get('input[type=hidden]').attributes()).toMatchObject({ name: 'range', value: 'week' })
  })
  it('arrow keys move the selection, skipping disabled options and wrapping', async () => {
    const w = mount(GlassTabs, { props: { options, modelValue: 'week', ariaLabel: 'Range' }, attachTo: document.body })
    await w.findAll('[role=radio]')[1].trigger('keydown', { key: 'ArrowRight' })
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual(['year'])
    await w.setProps({ modelValue: 'year' })
    await w.findAll('[role=radio]')[3].trigger('keydown', { key: 'ArrowRight' })
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual(['day'])
    await w.setProps({ modelValue: 'day' })
    await w.findAll('[role=radio]')[0].trigger('keydown', { key: 'End' })
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual(['year'])
    w.unmount()
  })
  it('click selects; a disabled option does not', async () => {
    const w = mount(GlassTabs, { props: { options, modelValue: 'day', ariaLabel: 'Range' } })
    await w.findAll('[role=radio]')[2].trigger('click')
    expect(w.emitted('update:modelValue')).toBeUndefined()
    await w.findAll('[role=radio]')[1].trigger('click')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual(['week'])
  })
})


describe('GlassButtonGroup', () => {
  const Group = {
    props: { disabled: { type: Boolean, default: false }, loop: { type: Boolean, default: true } },
    setup: (p: { disabled?: boolean; loop?: boolean }) => () =>
      h(GlassButtonGroup, { 'aria-label': 'Message', disabled: p.disabled, loop: p.loop }, () => [
        h(GlassButtonGroupItem, null, () => 'Archive'),
        h(GlassButtonGroupItem, null, () => 'Report'),
        h(GlassButtonGroupSeparator),
        h(GlassButtonGroupItem, { reveal: 'More' }, () => '···'),
      ]),
  }
  it('is a toolbar with one tab stop and a hairline between items', () => {
    const w = mount(Group, { attachTo: document.body })
    const bar = w.get('[role=toolbar]')
    expect(bar.attributes('aria-label')).toBe('Message')
    expect(bar.attributes('data-glass-host')).toBe('')
    const items = w.findAll('[data-glass-item]')
    expect(items).toHaveLength(3)
    expect(items.map((i) => i.attributes('tabindex'))).toEqual(['0', '-1', '-1'])
    expect(w.get('[role=separator]').attributes('aria-orientation')).toBe('vertical')
    w.unmount()
  })
  it('arrow keys, Home and End move the tab stop, wrapping by default', async () => {
    const w = mount(Group, { attachTo: document.body })
    const items = w.findAll('[data-glass-item]')
    await items[0].trigger('focus')
    await items[0].trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(items[1].element)
    expect(items.map((i) => i.attributes('tabindex'))).toEqual(['-1', '0', '-1'])
    await items[1].trigger('keydown', { key: 'End' })
    expect(document.activeElement).toBe(items[2].element)
    await items[2].trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(items[0].element)
    await items[0].trigger('keydown', { key: 'Home' })
    expect(document.activeElement).toBe(items[0].element)
    w.unmount()
  })
  it('does not wrap when loop is false', async () => {
    const w = mount(Group, { props: { loop: false }, attachTo: document.body })
    const items = w.findAll('[data-glass-item]')
    await items[0].trigger('focus')
    await items[0].trigger('keydown', { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(items[0].element)
    w.unmount()
  })
  it('disabled items stay reachable with the arrow keys and do not fire click', async () => {
    const onClick = vi.fn()
    const w = mount(
      { setup: () => () => h(GlassButtonGroup, { 'aria-label': 'X', disabled: true }, () => [h(GlassButtonGroupItem, { onClick }, () => 'A'), h(GlassButtonGroupItem, null, () => 'B')]) },
      { attachTo: document.body },
    )
    const items = w.findAll('[data-glass-item]')
    expect(items[0].attributes('aria-disabled')).toBe('true')
    expect(items[0].attributes('disabled')).toBeUndefined()
    expect(items[0].attributes('tabindex')).toBe('0')
    await items[0].trigger('click')
    expect(onClick).not.toHaveBeenCalled()
    await items[0].trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(items[1].element)
    w.unmount()
  })
  it('reveal is the item\'s accessible name; nested groups space bodies and share one toolbar', () => {
    const w = mount({
      setup: () => () =>
        h(GlassButtonGroup, { 'aria-label': 'Message' }, () => [
          h(GlassButtonGroup, null, () => [h(GlassButtonGroupItem, { 'aria-label': 'Back' }, () => '←')]),
          h(GlassButtonGroup, null, () => [h(GlassButtonGroupItem, { reveal: 'Share' }, () => '↗'), h(GlassButtonGroupText, null, () => '2')]),
        ]),
    })
    expect(w.findAll('[role=toolbar]')).toHaveLength(1)
    expect(w.findAll('[role=group]')).toHaveLength(2)
    expect(w.findAll('[data-glass-host]')).toHaveLength(2) // two inner bodies, outer is only spacing
    expect(w.get('[data-glass-item][aria-label=Share]').attributes('aria-label')).toBe('Share')
    expect(w.text()).toContain('2')
  })
})

describe('GlassActionButton', () => {
  it('names itself with the idle label and shows the CSS fallback divider', () => {
    const w = mount(GlassActionButton, { props: { onAction: () => {} }, slots: { default: 'Deploy' } })
    const btn = w.get('button')
    expect(btn.attributes('data-glass-host')).toBe('')
    expect(btn.get('.sr-only').text()).toBe('Deploy')
    expect(w.find('[data-glass-fallback]').exists()).toBe(true)
    expect(w.find('[data-glass-drop]').exists()).toBe(true)
  })
  it('stays pending while the promise runs, then shows the success label; a second press does nothing', async () => {
    let resolve!: () => void
    const onAction = vi.fn(() => new Promise<void>((r) => (resolve = r)))
    const w = mount(GlassActionButton, { props: { onAction, pendingLabel: 'Deploying', successLabel: 'Deployed' }, slots: { default: 'Deploy' } })
    await w.get('button').trigger('click')
    expect(w.get('button').attributes('aria-busy')).toBe('true')
    expect(w.get('button').attributes('aria-disabled')).toBe('true')
    expect(w.get('[role=status]').text()).toBe('Deploying')
    await w.get('button').trigger('click')
    expect(onAction).toHaveBeenCalledTimes(1)
    resolve()
    await flush()
    expect(w.get('button').attributes('aria-busy')).toBeUndefined()
    expect(w.get('[role=status]').text()).toBe('Deployed')
    await w.get('button').trigger('click')
    expect(onAction).toHaveBeenCalledTimes(1)
  })
  it('returns to idle with the error label when the action rejects', async () => {
    const onAction = () => Promise.reject(new Error('no'))
    const onActionError = vi.fn()
    const w = mount(GlassActionButton, { props: { onAction, onActionError, errorLabel: 'Try again' }, slots: { default: 'Deploy' } })
    await w.get('button').trigger('click')
    await flush()
    expect(onActionError).toHaveBeenCalled()
    expect(w.get('button').attributes('aria-busy')).toBeUndefined()
    expect(w.get('[role=status]').text()).toBe('Try again')
  })
  it('resetKey returns a success to idle even if a run is in flight', async () => {
    let resolve!: () => void
    const onAction = () => new Promise<void>((r) => (resolve = r))
    const w = mount(GlassActionButton, { props: { onAction, resetKey: 0, successLabel: 'Done' }, slots: { default: 'Go' } })
    await w.get('button').trigger('click')
    await w.setProps({ resetKey: 1 })
    resolve()
    await flush()
    expect(w.get('[role=status]').text()).toBe('')
    expect(w.get('button').attributes('data-state')).toBe('idle')
  })
})

describe('SSR + hydration', () => {
  const App = {
    setup() {
      return () =>
        h('main', [
          h(GlassButton, null, () => 'Get started'),
          h(GlassButton, { material: 'tinted', class: 'bg-blue-500 text-white' }, () => 'Save'),
          h(Switch, { label: 'Notifications' }),
          h(RangeSlider, { label: 'Volume', modelValue: 40 }),
          h(Checkbox, { label: 'Remember me' }),
          h(GlassCard, { class: 'w-64 p-5' }, () => [h('p', 'Card'), h(GlassBadge, null, () => 'New')]),
          h(GlassTabs, { ariaLabel: 'View', modelValue: 'a', options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }] }),
          h(GlassButtonGroup, { 'aria-label': 'Message' }, () => [h(GlassButtonGroupItem, null, () => 'Archive'), h(GlassButtonGroupItem, null, () => 'Report')]),
          h(GlassActionButton, { onAction: () => {} }, () => 'Deploy'),
        ])
    },
  }
  it('renders the plain CSS fallback on the server', async () => {
    const html = await renderToString(createSSRApp(App))
    expect(html).toContain('data-glass-host')
    expect(html).toContain('role="switch"')
    expect(html).toContain('type="range"')
    expect(html).toContain('data-glass-fallback')
    expect(html).toContain('role="radiogroup"')
    expect(html).toContain('data-glass-marquee')
    expect(html).toContain('role="toolbar"')
    expect(html).toContain('data-glass-drop')
    expect(html).toContain('data-glass-fallback')
    expect(html).not.toContain('data-glass-ready')
  })
  it('hydrates without mismatches', async () => {
    const html = await renderToString(createSSRApp(App))
    const root = document.createElement('div')
    root.innerHTML = html
    document.body.appendChild(root)
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    createSSRApp(App).mount(root)
    await flush()
    const messages = [...warn.mock.calls, ...error.mock.calls].map((c) => String(c[0]))
    expect(messages.filter((m) => /hydrat|mismatch/i.test(m))).toEqual([])
    warn.mockRestore()
    error.mockRestore()
  })
})
