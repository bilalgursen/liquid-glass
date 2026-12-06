import { FileEditIcon, InboxIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'

const copy = {
  en: { mail: 'Mail', inbox: 'Inbox', drafts: 'Drafts', empty: 'Your inbox is empty.', compose: 'New draft', message: 'Message' },
  tr: { mail: 'Posta', inbox: 'Gelen', drafts: 'Taslaklar', empty: 'Gelen kutun boş.', compose: 'Yeni taslak', message: 'İleti' },
}

export default function Demo({ locale = 'en' }: { locale?: keyof typeof copy }) {
  const t = copy[locale]
  const items = [
    { value: 'inbox', label: t.inbox, icon: <HugeiconsIcon icon={InboxIcon} /> },
    { value: 'drafts', label: t.drafts, icon: <HugeiconsIcon icon={FileEditIcon} /> },
  ] as const
  const [folder, setFolder] = useState<(typeof items)[number]['value']>('inbox')
  const message = useRef<HTMLTextAreaElement>(null)
  function compose() {
    // Reveal the panel before moving focus to its editor.
    flushSync(() => setFolder('drafts'))
    message.current?.focus()
  }
  return (
    <GlassTabBar
      aria-label={t.mail}
      items={items}
      value={folder}
      onValueChange={setFolder}
      placement="top"
      activation="manual"
      className="h-[17rem] w-full max-w-xl overflow-hidden rounded-3xl border border-neutral-300 bg-white text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
    >
      <GlassTabBarPanel value="inbox" className="px-6">
        <h3 className="text-2xl font-semibold tracking-tight">{t.inbox}</h3>
        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">{t.empty}</p>
        <button type="button" onClick={compose} className="mt-5 min-h-11 cursor-pointer rounded-full bg-neutral-900 px-5 text-sm font-medium text-white dark:bg-white dark:text-neutral-900">
          {t.compose}
        </button>
      </GlassTabBarPanel>
      <GlassTabBarPanel value="drafts" className="px-6">
        <h3 className="text-2xl font-semibold tracking-tight">{t.drafts}</h3>
        <label className="mt-2 block text-sm font-medium">
          {t.message}
          <textarea ref={message} rows={3} className="mt-1 block w-full resize-none rounded-xl border border-neutral-400 bg-transparent px-3 py-2 text-base" />
        </label>
      </GlassTabBarPanel>
    </GlassTabBar>
  )
}
