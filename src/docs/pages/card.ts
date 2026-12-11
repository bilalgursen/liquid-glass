import { h, t, type DocPage } from '../types.ts'

export const cardPage: DocPage = {
    slug: 'card',
    group: 'components',
    title: t('Card', 'Card'),
    name: 'GlassCard',
    description: t(
      'A card made of frosted glass. Your content sits on it; its face blurs and tints whatever lies behind so the text stays readable, and its rim pulls it towards the centre.',
      'Buzlu camdan bir kart. İçeriğin üstünde durur; yüzü arkasında kalanı bulanıklaştırıp tonlar, yazı okunur kalır; kenarı da onu merkeze doğru çeker.',
    ),
    verb: t('Hold', 'Tut'),
    signature: t('Holds your content; its rim bends what slides behind.', 'İçeriğini tutar; kenarı arkasından kayanı büker.'),
    hero: 'glass-card-basic',
    blocks: [
      {
        type: 'when',
        use: [
          t('A small surface of content over colour, imagery or motion: a widget, a now-playing card, a summary.', 'Renk, görsel ya da hareket üstünde küçük bir içerik yüzeyi: bir widget, çalan parça kartı, bir özet.'),
          t('One or two cards, where what is behind them is part of the design.', 'Arkalarında kalanın tasarımın parçası olduğu bir ya da iki kart.'),
        ],
        avoid: [
          t('Long text and forms: the backdrop shows through. Use a plain card.', 'Uzun metin ve formlar: arka plan görünür. Sade bir kart kullan.'),
          t('A card on a flat background: there is nothing to bend.', 'Düz bir zemindeki kart: bükülecek bir şey yok.'),
          t('One clickable action: use GlassButton.', 'Tıklanan tek bir eylem: GlassButton kullan.'),
        ],
      },
      { type: 'install', item: 'card' },
      h('Usage', 'Kullanım'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassCard } from '@/components/liquid-glass'

<GlassCard className="w-64 p-5">
  <p className="font-semibold">Wednesday</p>
  <p className="text-sm opacity-60">Design review · 10:00</p>
</GlassCard>

// Something moves behind it: repaint what it bends every frame.
<GlassCard live className="size-44 p-4">…</GlassCard>

// Clearer glass: no frost, less tint.
<GlassCard blur={0} tint={0.3} className="w-64 p-5">…</GlassCard>`,
      },
      h('Examples', 'Örnekler'),
      { type: 'demo', id: 'glass-card-widgets', title: t('Widgets over a wallpaper', 'Bir duvar kâğıdının üstünde widget\'lar') },
      {
        type: 'p',
        text: t(
          'Over a still backdrop, like the wallpaper here, the card needs no `live`. Like every glass in the kit it repaints only when something changes, and draws nothing at rest. Turn `live` on only when content moves behind the card, as with the rows of colour above: the card then draws every frame while it is on screen.',
          'Buradaki duvar kâğıdı gibi durağan bir zeminin üstünde kartın `live`a ihtiyacı yok. Setteki her cam gibi yalnız bir şey değişince yeniden boyanır, dururken hiçbir şey çizmez. `live`ı yalnız kartın arkasında bir şey hareket ediyorsa aç (yukarıdaki renk sıraları gibi): kart o zaman ekranda kaldığı sürece her kare çizer.',
        ),
      },
      {
        type: 'p',
        text: t(
          'The rim pulls what is behind towards the card\'s centre, by 6.5% of the viewport, fading fast, close to the edge, so type and colour stretch along it. The face then frosts the bent picture with a 3 px blur (`blur`), makes its colours 1.5 times as vivid and covers it with a tint (`tint`): 85% white on a light page, 62% of a dark grey on a dark one. Light glass draws no line at its edge; dark glass carries a white hairline along its rim. There is no colour split or light, only a soft drop shadow. Unlike a button, the card stays still under the pointer: it holds content, it does not swell. Size and padding come from your classes, and the glass takes the card\'s corners: `rounded-[28px]` by default, any `rounded-*` class to change them. Text on clear glass follows the tone the glass ends up (`data-glass-tone`), so it reads on light and dark backdrops. For a coloured card, use `material="tinted"` with a `bg-*` class.',
          'Kenar, arkada kalanı kartın merkezine doğru çeker (görüntü alanının %6.5\'i kadar) ve bu çekiş kenarın hemen yanında, hızla söner; yazı ve renk kenar boyunca uzar. Ardından yüz, bükülmüş görüntüyü 3 px bulanıklıkla buzlar (`blur`), renklerini 1.5 kat canlandırır ve bir tonla örter (`tint`): açık sayfada %85 beyaz, koyu sayfada %62 koyu gri. Açık camın kenarında çizgi yoktur; koyu cam kenarı boyunca kıl inceliğinde beyaz bir çizgi taşır. Renk ayrışması ya da ışık yok, yalnız yumuşak bir gölge var. Butondan farklı olarak kart imlecin altında sabit kalır: içerik tutar, şişmez. Boyut ve iç boşluk senin sınıflarından gelir; cam kartın köşelerini alır: varsayılan `rounded-[28px]`, değiştirmek için herhangi bir `rounded-*` sınıfı. Berrak camdaki yazı, camın vardığı tonu izler (`data-glass-tone`); açık ve koyu zeminde okunur. Renkli bir kart için `material="tinted"` ile bir `bg-*` sınıfı kullan.',
        ),
      },
      h('API reference', 'API referansı'),
      {
        type: 'props',
        rows: [
          { name: 'children', type: 'ReactNode', description: t('The card\'s content.', 'Kartın içeriği.') },
          { name: 'material', type: "'clear' | 'tinted'", default: "'clear'", description: t('Clear bends what is behind; tinted uses the background colour.', 'Clear arkasında kalanı büker; tinted arka plan rengini kullanır.') },
          { name: 'tint', type: 'number', default: '0.85 / 0.62', description: t('Clear glass only: how much tint covers the backdrop (0–1): white on a light page (0.85), a dark grey on a dark one (0.62). Yours applies to both.', 'Yalnız clear: renk tonunun arkayı ne kadar örttüğü (0–1): açık sayfada beyaz (0.85), koyu sayfada koyu gri (0.62). Verdiğin değer ikisine de uygulanır.') },
          { name: 'blur', type: 'number', default: '3', description: t('Clear glass only: how much the backdrop is frosted, in px like CSS `blur()`. `0` shows it sharp.', 'Yalnız clear: arkanın ne kadar buzlandığı, CSS `blur()` gibi px. `0` keskin gösterir.') },
          { name: 'live', type: 'boolean', default: 'false', description: t('Repaint the backdrop every frame, for content that moves behind the card.', 'Kartın arkasında hareket eden içerik için arkayı her karede yeniden boya.') },
          { name: 'className', type: 'string', description: t('Size, padding, corners (`rounded-*`) and, for tinted glass, colour (`bg-*`).', 'Boyut, iç boşluk, köşeler (`rounded-*`) ve renkli camda renk (`bg-*`).') },
          { name: '…rest', type: 'div attributes', description: t('Passed to the `<div>` (`role`, `aria-label`, `onClick`…).', '`<div>`\'e aktarılır (`role`, `aria-label`, `onClick`…).') },
        ],
      },
      h('Accessibility', 'Erişilebilirlik'),
      {
        type: 'list',
        items: [
          t('A plain `<div>`: when the card stands for one thing, name it (`role="group"` with an `aria-label`).', 'Sade bir `<div>`: kart tek bir şeyi temsil ediyorsa adlandır (`role="group"` ve bir `aria-label`).'),
          t('The glass canvas is `aria-hidden`; only your content is read.', 'Cam tuvali `aria-hidden`; yalnız senin içeriğin okunur.'),
          t('Content that moves behind it should respect reduced motion: the rows above stop.', 'Arkasında hareket eden içerik hareketi azalt tercihine uymalı: yukarıdaki sıralar durur.'),
        ],
      },
    ],
  }
