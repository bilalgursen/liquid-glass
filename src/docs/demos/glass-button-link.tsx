import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass'

// `asChild` puts the glass on your own element. The same works with a Next.js or
// TanStack Router <Link>: it stays a real link with its own navigation.
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div>
        <p className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">Your own element</p>
        <p className="mt-2 text-base text-neutral-600 dark:text-neutral-400">asChild puts the glass on a link. Navigation stays yours.</p>
      </div>
      <GlassButton asChild material="tinted" size="lg" icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />} className="bg-violet-600 text-white">
        <a href="/docs">
          Read the docs
        </a>
      </GlassButton>
    </div>
  )
}
