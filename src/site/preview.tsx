import { useEffect } from 'react'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { setGlassTempo } from '@/components/liquid-glass/engine'
import { useGlassTempo } from '@/components/liquid-glass/glass-layer'
import type { Demo } from '@/docs/parts'
import { cn } from '@/lib/utils'

import { Stage } from './chrome'
import { CodeBlock } from './code'
import type { Locale } from './i18n'
import { UI } from './ui'

// A file of its own: it brings the kit, and only a page with a demo loads it (src/docs/parts.ts).

/**
 * The kit's own Switch for the kit's `tempo` (off: default, on: quick, in orange): it sets the page's tempo (`setGlassTempo`), so every
 * preview on the page plays it, and leaving the page puts it back to the default.
 */
function TempoSwitch({ locale }: { locale: Locale }) {
  const t = UI[locale].tempo
  const tempo = useGlassTempo()
  useEffect(() => () => setGlassTempo('default'), [])
  return (
    <div title={t.quickHint} className="flex items-center pr-1">
      <Switch size="sm" color="#ff9500" label={t.quick} checked={tempo === 'quick'} onChange={(on) => setGlassTempo(on ? 'quick' : 'default')} />
    </div>
  )
}

/**
 * A demo's code as it reads with the Quick switch on: `tempo="quick"` on the first glass component
 * the demo renders, which is the one that takes it. The switch itself sets the page's tempo; the
 * code shows what to write to get the same.
 */
const quickSource = (source: string) => {
  const body = source.indexOf('export default function')
  return source.slice(0, body) + source.slice(body).replace(/<Glass[A-Za-z]+/, '$& tempo="quick"')
}

/** A live demo with a Preview / Code switch (shadcn Tabs). The code is the demo file itself. */
export function Preview({ id, demo, locale, title, tempo = false, className = '' }: { id: string; demo: Demo; locale: Locale; title?: string; tempo?: boolean; className?: string }) {
  const { Component, source = '' } = demo
  const t = UI[locale].code
  const quick = useGlassTempo() === 'quick' && tempo
  return (
    <Tabs defaultValue="preview" className={cn('overflow-hidden rounded-2xl border border-border bg-background', className)}>
      <div className="flex h-11 items-center gap-1 border-b border-border px-2">
        <TabsList aria-label={title ?? t.example}>
          <TabsTrigger value="preview">{t.preview}</TabsTrigger>
          <TabsTrigger value="code">{t.code}</TabsTrigger>
        </TabsList>
        <span className={cn('ml-auto truncate pr-2 font-mono text-micro text-muted-foreground', tempo && 'max-sm:hidden')}>{id}.tsx</span>
        {tempo && (
          <div className="max-sm:ml-auto">
            <TempoSwitch locale={locale} />
          </div>
        )}
      </div>
      {/* The preview stays mounted so the glass keeps its state when you peek at the code. */}
      <TabsContent value="preview" forceMount className="data-[state=inactive]:hidden">
        {/* A demo marked data-bleed runs from one side of the stage to the other: no padding at the sides. Marked data-bleed="y" it runs from the top to the bottom instead. */}
        <Stage className="min-h-[340px] p-6 sm:p-12 has-[>[data-bleed]:not([data-bleed=y])]:px-0! has-[>[data-bleed=y]]:py-0!">
          <Component />
        </Stage>
      </TabsContent>
      <TabsContent value="code">
        <CodeBlock code={quick ? quickSource(source) : source} locale={locale} bare />
      </TabsContent>
    </Tabs>
  )
}
