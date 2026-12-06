import type { ComponentType } from 'react'
import type { Locale } from '@/site/i18n'

// Live demos and their exact source. The code shown under a preview IS the demo file.
type Demo = ComponentType<{ locale?: Locale }>
const modules = import.meta.glob<{ default: Demo }>('./demos/*.tsx', { eager: true })
const sources = import.meta.glob<string>('./demos/*.tsx', { eager: true, query: '?raw', import: 'default' })

const id = (path: string) => path.slice('./demos/'.length, -'.tsx'.length)

export const DEMOS: Record<string, { Component: Demo; source: string }> = Object.fromEntries(
  Object.keys(modules).map((p) => [id(p), { Component: modules[p].default, source: sources[p].trimEnd() }]),
)
