import { t, type Release } from '../types.ts'

export const RELEASES_V0: Release[] = [
  {
    version: '0.3.0',
    date: '2026-11-01',
    title: t('Browser support notes and a lighter GlassCard on phones.', 'Tarayıcı desteği notları ve telefonda daha hafif bir GlassCard.'),
    changes: [
      { kind: 'improved', text: t('GlassCard renders fewer frames on mobile and documents which browsers get the glass.', 'GlassCard mobilde daha az kare çizer ve hangi tarayıcıların camı gördüğünü belgeler.') },
    ],
  },
  {
    version: '0.2.3',
    date: '2026-10-30',
    title: t('Live weather and calendar cards.', 'Canlı hava durumu ve takvim kartları.'),
    changes: [
      { kind: 'new', text: t('Weather and GitHub calendar examples behind the glass card.', 'Cam kartın arkasında hava durumu ve GitHub takvimi örnekleri.') },
      { kind: 'improved', text: t('Card shadow and a fixed tint per theme.', 'Kart gölgesi ve temaya göre sabit renk tonu.') },
    ],
  },
  {
    version: '0.2.2',
    date: '2026-10-30',
    title: t('Glass cards rest by default.', 'Cam kartlar varsayılan olarak durağan.'),
    changes: [
      { kind: 'improved', text: t('Cards are static until hovered; only the colour pills behind them loop.', 'Kartlar üzerine gelinene dek durağan; yalnız arkadaki renk hapları döner.') },
    ],
  },
  {
    version: '0.2.1',
    date: '2026-10-30',
    title: t('Rim light follows the cursor.', 'Kenar ışığı imleci izler.'),
    changes: [
      { kind: 'improved', text: t('The card rim lights up toward the pointer.', 'Kart kenarı imlecin yönüne doğru aydınlanır.') },
      { kind: 'fixed', text: t('Removed the blue bounce from the rim light.', 'Kenar ışığındaki mavi sekme kaldırıldı.') },
    ],
  },
  {
    version: '0.2.0',
    date: '2026-10-30',
    title: t('Glass that refracts the live page.', 'Canlı sayfayı kıran cam.'),
    changes: [
      { kind: 'new', text: t('GlassCard with live DOM refraction: the page behind is painted into the lens.', 'Canlı DOM kırılmalı GlassCard: arkadaki sayfa merceğe boyanır.') },
    ],
  },
  {
    version: '0.1.0',
    date: '2026-10-30',
    title: t('First preview.', 'İlk önizleme.'),
    changes: [
      { kind: 'new', text: t('A liquid glass slider and a set of glass form controls.', 'Sıvı cam kaydırıcı ve bir dizi cam form kontrolü.') },
      { kind: 'new', text: t('Hosting on Cloudflare Pages.', 'Cloudflare Pages üzerinde yayın.') },
    ],
  },
]
