import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, h, nextTick, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'

import { Checkbox, GlassBadge, GlassButton, GlassCard, GlassSwap, GlassTabs, RangeSlider, Switch } from '../src'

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
