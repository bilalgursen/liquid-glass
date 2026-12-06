import { Disc2Icon, FavouriteIcon, RadioTowerIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'

const copy = {
  en: { music: 'Music', albums: 'Albums', radio: 'Radio', saved: 'Saved', onAir: 'On air', next: 'Up next' },
  tr: { music: 'Müzik', albums: 'Albümler', radio: 'Radyo', saved: 'Listem', onAir: 'Yayında', next: 'Sıradaki' },
}

const albums = [
  { title: 'Afterimage', artist: 'Iris Vale', art: 'orbit', paper: '#ff744c', ink: '#74233e', light: '#ffe4a6' },
  { title: 'Blue Hours', artist: 'Mira Sol', art: 'arches', paper: '#193872', ink: '#729af6', light: '#d6e3ff' },
  { title: 'Fold', artist: 'Vera Novik', art: 'fold', paper: '#e1ccef', ink: '#554076', light: '#f8edbf' },
  { title: 'Páramo', artist: 'Río Norte', art: 'orbit', paper: '#588c6d', ink: '#163f36', light: '#d6f291' },
  { title: 'Monochrome', artist: 'The Loop', art: 'arches', paper: '#242529', ink: '#8b8b8d', light: '#ebebdf' },
  { title: 'Liminal', artist: 'Uma Lune', art: 'fold', paper: '#f5b846', ink: '#b84032', light: '#fff4bc' },
] as const

// The glass can sample each shape in these record sleeves directly from the page.
function Sleeve({ album }: { album: (typeof albums)[number] }) {
  const { art, paper, ink, light } = album
  return (
    <span aria-hidden className="relative block aspect-square w-full overflow-hidden rounded-lg" style={{ backgroundColor: paper }}>
      {art === 'orbit' ? (
        <>
          <span className="absolute top-[12%] left-[18%] size-[75%] rounded-full" style={{ backgroundColor: light }} />
          <span className="absolute inset-x-0 bottom-0 h-[43%]" style={{ backgroundColor: ink }} />
          {[0, 1, 2, 3].map((row) => (
            <span key={row} className="absolute h-[2%] rounded-full" style={{
              backgroundColor: light,
              top: (60 + row * 6) + '%',
              left: (19 + row * 6) + '%',
              right: (7 + row * 6) + '%',
            }} />
          ))}
        </>
      ) : art === 'arches' ? (
        [ink, paper, ink, paper, light].map((color, arch) => (
          <span key={arch} className="absolute -bottom-1 rounded-t-full" style={{
            backgroundColor: color,
            left: (8 + arch * 8) + '%',
            right: (-20 + arch * 8) + '%',
            height: (89 - arch * 9) + '%',
          }} />
        ))
      ) : (
        [0, 1, 2, 3, 4].map((fold) => (
          <span key={fold} className="absolute h-[61%] w-[15%] rounded-full" style={{
            left: (4 + fold * 19) + '%',
            top: (fold * 9) + '%',
            backgroundColor: fold % 2 ? light : ink,
          }} />
        ))
      )}
    </span>
  )
}

const heading = 'mb-3 text-[30px] leading-tight font-bold tracking-[-0.045em]'

export default function Demo({ locale = 'en' }: { locale?: keyof typeof copy }) {
  const t = copy[locale]
  const items = [
    { value: 'albums', label: t.albums, icon: <HugeiconsIcon icon={Disc2Icon} /> },
    { value: 'radio', label: t.radio, icon: <HugeiconsIcon icon={RadioTowerIcon} /> },
    { value: 'saved', label: t.saved, icon: <HugeiconsIcon icon={FavouriteIcon} />, selectedIcon: <HugeiconsIcon icon={FavouriteIcon} fill="currentColor" /> },
  ] as const
  return (
    <GlassTabBar data-bleed items={items} aria-label={t.music} defaultValue="albums" className="mx-2 h-[22rem] w-full max-w-[390px] overflow-hidden rounded-[28px] border border-black/10 bg-[#fbfaf8] text-[#202023] dark:border-white/10 dark:bg-[#1a191c] dark:text-[#faf9f7]">
      <GlassTabBarPanel value="albums" className="px-4 [scrollbar-width:none]">
        <div className="pt-4">
          <h3 className={heading}>{t.albums}</h3>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-4">
            {albums.map((album) => (
              <li key={album.title}>
                <Sleeve album={album} />
                <p className="mt-1.5 text-sm leading-tight font-semibold">{album.title}</p>
                <p className="mt-0.5 text-xs opacity-75">{album.artist}</p>
              </li>
            ))}
          </ul>
        </div>
      </GlassTabBarPanel>
      <GlassTabBarPanel value="radio" className="px-4 [scrollbar-width:none]">
        <div className="pt-4">
          <h3 className={heading}>{t.radio}</h3>
          <div className="relative isolate flex h-52 flex-col justify-end overflow-hidden rounded-xl bg-[#31243c] p-4 text-[#ffe8cb]">
            <div aria-hidden className="absolute -top-1/3 -right-1/4 -z-10 flex aspect-square w-4/5 items-center justify-center rounded-full bg-[#ff7854]">
              <span className="size-2/3 rounded-full border-[12px] border-[#31243c]" />
            </div>
            <p className="text-xs font-medium">{t.onAir}</p>
            <p className="text-4xl leading-tight font-bold tracking-tight">Orilla FM</p>
          </div>
          <p className="mt-4 text-xs opacity-75">{t.next}</p>
          <p className="font-semibold">Mira Sol · Blue Hours</p>
        </div>
      </GlassTabBarPanel>
      <GlassTabBarPanel value="saved" className="px-4 [scrollbar-width:none]">
        <div className="pt-4">
          <h3 className={heading}>{t.saved}</h3>
          <ul className="divide-y divide-current/10">
            {albums.slice(0, 3).map((album) => (
              <li key={album.title} className="flex items-center gap-3 py-2">
                <span className="w-14"><Sleeve album={album} /></span>
                <div><p className="text-sm font-semibold">{album.title}</p><p className="text-xs opacity-75">{album.artist}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </GlassTabBarPanel>
    </GlassTabBar>
  )
}
