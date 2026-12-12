import { h, t, type DocPage } from '../types.ts'

export const START_PAGES: DocPage[] = [
  {
    slug: 'introduction',
    group: 'start',
    title: t('Introduction', 'Giriş'),
    description: t(
      'Glass components for React. Copy a file, get exactly what the demo shows.',
      'React için cam bileşenleri. Dosyayı kopyala, demoda gördüğünün aynısını al.',
    ),
    blocks: [
      {
        type: 'p',
        text: t(
          'Liquid Glass UI is a set of React components drawn in WebGL2. Each does one thing the others don\'t. There is no npm package: you copy the files into your project, and they are yours.',
          'Liquid Glass UI, WebGL2 ile çizilen React bileşenleridir. Her biri, diğerlerinin yapmadığı tek bir işi yapar. npm paketi yok: dosyaları projene kopyalarsın ve artık senindir.',
        ),
      },
      { type: 'index' },
      h('How it works', 'Nasıl çalışır'),
      {
        type: 'list',
        items: [
          t('**One engine.** One WebGL2 context draws every glass surface on the page, in plain TypeScript files with no graphics library; only Slider, Switch and Checkbox keep a renderer of their own, a second context in the same plain WebGL2. Where a component needs behaviour (keyboard, focus, forms, ARIA), it comes from UI SDK.', '**Tek motor.** Sayfadaki cam yüzeyleri tek bir WebGL2 bağlamı çizer, düz TypeScript dosyalarında, grafik kütüphanesi olmadan; yalnızca Slider, Switch ve Checkbox kendi çizicisini kullanır, o da aynı düz WebGL2 ile ikinci bir bağlamdır. Bir bileşenin davranışa (klavye, odak, formlar, ARIA) ihtiyacı varsa, o UI SDK\'dan gelir.'),
          t('**Your DOM.** The glass is a canvas behind your own elements, so any router, any styling and your own markup keep working.', '**Senin DOM\'un.** Cam, senin öğelerinin arkasındaki bir tuvaldir; her router, her stil ve kendi işaretlemen çalışmaya devam eder.'),
          t('**Free at rest.** The render loop runs only while a spring moves and stops completely when nothing does.', '**Dururken bedava.** Çizim döngüsü yalnız bir yay hareket ederken çalışır, hiçbir şey kıpırdamıyorsa tamamen durur.'),
        ],
      },
      h('Browser support', 'Tarayıcı desteği'),
      {
        type: 'p',
        text: t(
          'The glass needs WebGL2, which current desktop and mobile browsers have. Without it, or before the first frame, every component keeps its plain CSS look: never a blank box. With reduced motion the springs stand still and the badge text stops.',
          'Cam WebGL2 ister; güncel masaüstü ve mobil tarayıcılarda vardır. Yoksa ya da ilk kare çizilene dek her bileşen sade CSS görünümünü korur: asla boş bir kutu değil. Hareketi azalt açıksa yaylar durur, rozetteki yazı akmaz.',
        ),
      },
      h('The one rule', 'Tek kural'),
      {
        type: 'p',
        text: t(
          'Copy the files verbatim. The look lives in the exact shader constants and spring values. Customise through props and class names, never by editing the engine.',
          'Dosyaları birebir kopyala. Görünüm gölgelendiricinin ve yayların tam değerlerinde yaşar. Özelleştirmeyi prop ve sınıf adlarıyla yap, motoru düzenleyerek değil.',
        ),
      },
    ],
  },
  {
    slug: 'installation',
    group: 'start',
    title: t('Installation', 'Kurulum'),
    description: t('Add components with the shadcn CLI, or copy the folder by hand.', 'Bileşenleri shadcn CLI ile ekle ya da klasörü elle kopyala.'),
    blocks: [
      h('Requirements', 'Gereksinimler'),
      {
        type: 'list',
        items: [
          t('React 19 (Next.js 15+, Vite, TanStack Start, React Router…)', 'React 19 (Next.js 15+, Vite, TanStack Start, React Router…)'),
          t('Tailwind CSS v4', 'Tailwind CSS v4'),
          t('An `@/` import alias pointing at your source folder (the shadcn default).', 'Kaynak klasörünü gösteren bir `@/` içe aktarma takma adı (shadcn varsayılanı).'),
        ],
      },
      h('Frameworks', 'Framework\'ler'),
      {
        type: 'p',
        text: t(
          'The kit is written for React today. The glass is drawn by an engine in plain TypeScript that knows no framework, and the behaviour comes from UI SDK, which has a package for each framework below. So the same components are on their way to every one of them.',
          'Kit bugün React için yazılı. Camı, hiçbir framework\'ü bilmeyen düz TypeScript bir motor çizer; davranış da aşağıdaki her framework için bir paketi olan UI SDK\'dan gelir. Bu yüzden aynı bileşenler hepsine geliyor.',
        ),
      },
      { type: 'frameworks' },
      h('With the CLI', 'CLI ile'),
      {
        type: 'p',
        text: t(
          'Every component page has its own command. This one installs all of them into `components/liquid-glass/`:',
          'Her bileşen sayfasının kendi komutu var. Bu komut hepsini birden `components/liquid-glass/` içine kurar:',
        ),
      },
      { type: 'install', item: 'liquid-glass' },
      h('By hand', 'Elle'),
      {
        type: 'p',
        text: t(
          'Copy `src/components/liquid-glass/` from the repository into your project as `components/liquid-glass/`. Nothing else is needed: no npm package, no CSS file (the components inject the few rules they need).',
          'Depodaki `src/components/liquid-glass/` klasörünü projene `components/liquid-glass/` olarak kopyala. Başka bir şey gerekmez: npm paketi yok, CSS dosyası yok (bileşenler ihtiyaç duydukları birkaç kuralı kendileri ekler).',
        ),
      },
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassButton } from '@/components/liquid-glass'

export function Hero() {
  return <GlassButton material="tinted" className="bg-sky-500 text-white">Get started</GlassButton>
}`,
      },
      h('Dark mode', 'Karanlık mod'),
      {
        type: 'p',
        text: t(
          'The glass reads its colours from your CSS (the nearest opaque background and the element\'s own colours), so it follows whatever theme system you use. Clear glass picks its text colour from the tone it ends up, so labels stay readable on light and dark backdrops alike.',
          'Cam renklerini senin CSS\'inden okur (en yakın opak arka plan ve öğenin kendi renkleri); hangi tema sistemini kullanırsan onu izler. Berrak cam yazı rengini vardığı tondan seçer; etiketler açık ve koyu zeminlerde aynı şekilde okunur.',
        ),
      },
      h('Next.js', 'Next.js'),
      {
        type: 'p',
        text: t(
          'The files already start with `"use client"`. Import them from server components as usual.',
          'Dosyalar zaten `"use client"` ile başlıyor. Sunucu bileşenlerinden her zamanki gibi içe aktar.',
        ),
      },
    ],
  },
  {
    slug: 'layout',
    group: 'start',
    title: t('Building a screen', 'Ekran kurmak'),
    description: t(
      'The rules for a whole screen of glass: where it goes, one height per row, icons, gaps, and a list to check before you finish.',
      'Camdan bütün bir ekranın kuralları: nereye konur, her satıra tek boy, ikonlar, boşluklar ve bitirmeden önce bakılacak bir liste.',
    ),
    blocks: [
      {
        type: 'p',
        text: t(
          'Each component page shows one glass on its own. A real screen (an editor, a dashboard, a settings page) holds many at once, and the layout is yours: panels, grid and spacing are your own plain markup. The heights and the 8 px between glass buttons are the kit\'s and always hold. The gaps are starting points: where your project has a spacing scale, use its tokens.',
          'Her bileşen sayfası tek bir camı tek başına gösterir. Gerçek bir ekranda (bir editör, bir pano, bir ayarlar sayfası) aynı anda pek çoğu durur ve yerleşim senindir: paneller, ızgara ve boşluklar kendi düz işaretlemen. Boylar ve cam butonlar arasındaki 8 px kitindir, her zaman geçerlidir. Boşluklar başlangıç değeridir: projenin bir boşluk ölçeği varsa onun değerlerini kullan.',
        ),
      },
      h('Glass on the controls, plain panels', 'Cam kontrollerde, paneller düz'),
      {
        type: 'p',
        text: t(
          'Buttons, a toolbar, tabs, a slider and a menu are glass. The panels that hold them (a sidebar, an inspector, a timeline) are plain elements with your own background and border. `GlassCard` is a small card of content over colour or motion, never a layout box. Keep `GlassActionButton` to one per screen, for the action the screen exists for.',
          'Butonlar, araç çubuğu, sekmeler, kaydırıcı ve menü camdır. Onları taşıyan paneller (kenar çubuğu, denetçi, zaman çizelgesi) kendi arka planı ve kenarlığı olan düz öğelerdir. `GlassCard` renk ya da hareket üstünde duran küçük bir içerik kartıdır, asla yerleşim kutusu değil. `GlassActionButton` ekranda bir tane olsun: ekranın var olma sebebi olan eylem için.',
        ),
      },
      h('Give clear glass something to bend', 'Berrak cama bükecek bir şey ver'),
      {
        type: 'p',
        text: t(
          'Clear glass shows what is behind it: colour, an image, text, shapes. Over a flat, empty panel it reads as a grey pill; there, use `material="tinted"` with a `bg-*` class. The backdrop is painted from your DOM: background colours, linear and radial gradients, images, text and inline SVG. A mask that is one gradient (a fade at an edge) is seen too. The glass does not see shadows, `::before`/`::after`, conic gradients, other masks, rotation or CSS filters.',
          'Berrak cam arkasındakini gösterir: renk, görsel, yazı, şekiller. Düz, boş bir panelin üstünde gri bir hap gibi okunur; orada `material="tinted"` ile bir `bg-*` sınıfı kullan. Zemin senin DOM\'undan boyanır: arka plan renkleri, doğrusal ve dairesel gradyanlar, görseller, yazı ve satır içi SVG. Tek bir gradyandan oluşan bir maske de (bir kenardaki sönme) görülür. Cam gölgeleri, `::before`/`::after` öğelerini, konik gradyanları, diğer maskeleri, döndürmeyi ve CSS filtrelerini görmez.',
        ),
      },
      h('One height per row', 'Her satıra tek boy'),
      {
        type: 'p',
        text: t(
          'A row of controls is 40 or 48 px tall, and everything in it takes the `size` that gives that height. Set density with `size`, never by scaling or by overriding the height.',
          'Bir kontrol satırı 40 ya da 48 px boyundadır ve içindeki her şey o boyu veren `size`\'ı alır. Sıklığı `size` ile kur; ölçekleyerek ya da yüksekliği ezerek değil.',
        ),
      },
      {
        type: 'list',
        items: [
          t(
            'A 40 px row: `GlassButton`, `GlassActionButton`, `GlassButtonGroup` and `GlassTabs` at `md` (their default), `GlassSlideToConfirm` at `sm`.',
            '40 px\'lik satır: `GlassButton`, `GlassActionButton`, `GlassButtonGroup` ve `GlassTabs` `md` boyda (varsayılanları), `GlassSlideToConfirm` `sm` boyda.',
          ),
          t(
            'A 48 px row: the same four at `lg`, `GlassSlideToConfirm` at `md`, and `GlassSelect` and `GlassSearch`, which are 48 px and take no `size`. A row that holds a select or a search is a 48 px row.',
            '48 px\'lik satır: aynı dördü `lg` boyda, `GlassSlideToConfirm` `md` boyda, bir de 48 px olan ve `size` almayan `GlassSelect` ile `GlassSearch`. İçinde select ya da arama olan satır 48 px\'lik satırdır.',
          ),
          t(
            'A compact 32 px row: `GlassButton`, `GlassActionButton` and `GlassButtonGroup` at `sm`. `GlassTabs` at `sm` is 36 px.',
            'Sıkışık, 32 px\'lik satır: `GlassButton`, `GlassActionButton` ve `GlassButtonGroup` `sm` boyda. `GlassTabs` `sm` boyda 36 px\'tir.',
          ),
          t(
            '`Switch` (22, 28, 36 px) and `Checkbox` (18, 22, 28 px) sit centred in the row. `RangeSlider` and `GlassSlideToConfirm` fill the width of their container; `GlassSelect` is 256 px wide unless `className` gives it a width (`w-full`), and `GlassSearch` takes its width from `className`.',
            '`Switch` (22, 28, 36 px) ve `Checkbox` (18, 22, 28 px) satırın ortasında durur. `RangeSlider` ve `GlassSlideToConfirm` kabının genişliğini doldurur; `GlassSelect`, `className` bir genişlik vermedikçe (`w-full`) 256 px enindedir, `GlassSearch` enini `className`\'den alır.',
          ),
        ],
      },
      h('Icons for actions, words for choices', 'Eylemlere ikon, seçimlere kelime'),
      {
        type: 'p',
        text: t(
          'The kit ships no icons: install an icon set before you build a toolbar. The examples use Hugeicons (`@hugeicons/react` with `@hugeicons/core-free-icons`), written `<HugeiconsIcon icon={PlayIcon} />`; any set of inline SVG icons works. Transport and editing actions (play, skip, undo, redo, split, zoom) are icons, each with an `aria-label`. Choices the user reads (tabs, options, the main call to action) stay words. `GlassButton` takes its icon as `icon`; an icon alone is `className="w-10 !px-0"` at `md`. The component sizes the icon: never set its size.',
          'Kit ikon getirmez: araç çubuğu kurmadan önce bir ikon seti kur. Örnekler Hugeicons kullanır (`@hugeicons/react` ile `@hugeicons/core-free-icons`), `<HugeiconsIcon icon={PlayIcon} />` diye yazılır; satır içi SVG olan her set çalışır. Oynatma ve düzenleme eylemleri (oynat, atla, geri al, yinele, böl, yakınlaştır) ikondur ve her biri bir `aria-label` taşır. Kullanıcının okuduğu seçimler (sekmeler, seçenekler, ana eylem) kelime kalır. `GlassButton` ikonunu `icon` ile alır; tek başına ikon `md` boyda `className="w-10 !px-0"` olur. İkonun boyunu bileşen kurar: asla kendin verme.',
        ),
      },
      {
        type: 'code',
        title: 'toolbar.tsx',
        code: `import { HugeiconsIcon } from '@hugeicons/react'
import { PlayIcon, Redo02Icon, ScissorsIcon, SkipBackIcon, SkipForwardIcon, Undo02Icon } from '@hugeicons/core-free-icons'
import { GlassButton, GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@/components/liquid-glass'

// Good: one 40 px row. Actions that belong together share a group, icons carry the
// actions, the action that cannot run is disabled, and one tinted button is the main action.
export function Toolbar() {
  return (
    <header className="flex h-14 items-center gap-2 px-4">
      <span className="text-sm font-semibold">Untitled project</span>
      <GlassButtonGroup aria-label="Transport" className="mx-auto">
        <GlassButtonGroupItem aria-label="Back 2 seconds"><HugeiconsIcon icon={SkipBackIcon} /></GlassButtonGroupItem>
        <GlassButtonGroupItem aria-label="Play"><HugeiconsIcon icon={PlayIcon} /></GlassButtonGroupItem>
        <GlassButtonGroupItem aria-label="Forward 2 seconds"><HugeiconsIcon icon={SkipForwardIcon} /></GlassButtonGroupItem>
      </GlassButtonGroup>
      <GlassButtonGroup aria-label="Edit">
        <GlassButtonGroupItem aria-label="Undo"><HugeiconsIcon icon={Undo02Icon} /></GlassButtonGroupItem>
        <GlassButtonGroupItem aria-label="Redo" disabled><HugeiconsIcon icon={Redo02Icon} /></GlassButtonGroupItem>
        <GlassButtonGroupSeparator />
        <GlassButtonGroupItem aria-label="Split"><HugeiconsIcon icon={ScissorsIcon} /></GlassButtonGroupItem>
      </GlassButtonGroup>
      <GlassButton material="tinted" className="bg-blue-600 text-white">Export</GlassButton>
    </header>
  )
}`,
      },
      {
        type: 'code',
        title: 'toolbar.tsx',
        code: `// Bad: words where icons belong, three heights in one row, buttons 4 px apart (they melt),
// a button faded by hand, a badge holding a sentence and an empty strip in the middle.
<header className="flex items-center gap-1 px-2">
  <GlassBadge>draft · saved</GlassBadge>
  <div className="flex-1" />
  <GlassButton size="sm">Undo</GlassButton>
  <GlassButton size="lg">Redo</GlassButton>
  <GlassButton className="opacity-40">Split</GlassButton>
</header>`,
      },
      h('Group with space, on one scale', 'Boşlukla grupla, tek ölçekte'),
      {
        type: 'list',
        items: [
          t(
            'Without a scale of your own, start here: 8 px between the controls of a row, 12 px between rows, 16 px of padding inside a panel, 12 px between panels. The gap between two groups is at least twice the gap inside one.',
            'Kendi ölçeğin yoksa buradan başla: bir satırın kontrolleri arasında 8 px, satırlar arasında 12 px, panelin içinde 16 px dolgu, paneller arasında 12 px. İki grup arasındaki boşluk, grubun içindekinin en az iki katıdır.',
          ),
          t(
            'Two glass buttons closer than 6 px begin to melt into one body. Keep separate buttons 8 px or more apart, whatever your scale says; actions that belong together go into one `GlassButtonGroup` instead of standing side by side.',
            'Aralarında 6 px\'ten az kalan iki cam buton tek gövdede erimeye başlar. Ölçeğin ne derse desin ayrı butonları 8 px ya da daha uzak tut; birbirine ait eylemler yan yana durmak yerine tek bir `GlassButtonGroup` içine girer.',
          ),
          t(
            'Every label, value and control of a panel sits on the panel\'s two edges: the label on the leading edge, the value on the trailing one. A control that floats between them looks misplaced.',
            'Bir panelin her etiketi, değeri ve kontrolü panelin iki kenarına oturur: etiket baştaki kenara, değer sondakine. İkisinin arasında yüzen kontrol yanlış yerde durur gibi görünür.',
          ),
        ],
      },
      h('Fill the screen', 'Ekranı doldur'),
      {
        type: 'p',
        text: t(
          'The columns stretch to the bottom and each scrolls inside itself; a panel that ends where its content ends leaves a hole under it. A bar across the top is full: the name at one end, the actions at the other and the screen\'s main control between them.',
          'Sütunlar en alta kadar uzar ve her biri kendi içinde kayar; içeriğinin bittiği yerde biten panel altında bir boşluk bırakır. Üstteki çubuk doludur: bir ucunda ad, öbür ucunda eylemler, ikisinin arasında ekranın ana kontrolü.',
        ),
      },
      {
        type: 'code',
        title: 'editor.tsx',
        code: `// Good: the page is as tall as the viewport, the row under the bar takes what is left
// (minmax(0, 1fr), so a long list scrolls instead of pushing the page) and every panel scrolls inside itself.
<div className="grid h-dvh grid-rows-[auto_minmax(0,1fr)]">
  <Toolbar />
  <main className="grid min-h-0 grid-cols-[280px_minmax(0,1fr)_320px] gap-3 p-3">
    <aside className="min-h-0 overflow-auto rounded-2xl border border-white/10 bg-white/5 p-4">{/* media */}</aside>
    <section className="grid min-h-0 grid-rows-[minmax(0,1fr)_auto] gap-3">{/* preview, timeline */}</section>
    <aside className="min-h-0 overflow-auto rounded-2xl border border-white/10 bg-white/5 p-4">{/* inspector */}</aside>
  </main>
</div>`,
      },
      h('One word in a badge', 'Rozete tek kelime'),
      {
        type: 'p',
        text: t(
          '`GlassBadge` is 22 by 64 px and its text flows through the glass, over and over. It is made for one short word that fits the glass whole ("New", "Beta": about six letters). Anything longer is never seen in one piece: a status with more to say ("Draft · saved") is a plain element of your own.',
          '`GlassBadge` 22\'ye 64 px\'tir ve yazısı camın içinden durmadan akar. Cama bütün olarak sığan tek, kısa bir kelime içindir ("Yeni", "Beta": altı harf kadar). Daha uzunu hiçbir an tek parça görünmez: söyleyecek daha çok şeyi olan durum ("Taslak · kaydedildi") senin kendi düz öğendir.',
        ),
      },
      h('Pick what opens by what it holds', 'Açılanı, taşıdığına göre seç'),
      {
        type: 'list',
        items: [
          t('A value of a form field, one among several (a blend mode, a role): `GlassSelect`.', 'Bir form alanının değeri, birkaçından biri (bir karışım modu, bir rol): `GlassSelect`.'),
          t('A few plain actions out of a button, or out of the three dots of a `GlassButtonGroup`: `GlassDropdownMenu`.', 'Bir butondan ya da bir `GlassButtonGroup`\'un üç noktasından çıkan birkaç düz eylem: `GlassDropdownMenu`.'),
          t('Checkbox or radio items, groups, shortcuts, submenus, or a menu that must open on a set side: `GlassMenu`.', 'Onay ya da radyo öğeleri, gruplar, kısayollar, alt menüler ya da belli bir yöne açılması gereken menü: `GlassMenu`.'),
          t('A little more about one control, with the page still usable around it: `GlassPopover`.', 'Tek bir kontrol hakkında biraz daha fazlası, çevresindeki sayfa kullanılır kalırken: `GlassPopover`.'),
          t('A task the whole page waits for: `GlassDialog`.', 'Bütün sayfanın beklediği bir iş: `GlassDialog`.'),
        ],
      },
      h('Before you finish', 'Bitirmeden önce'),
      {
        type: 'p',
        text: t(
          'Look for each of these in what you built. Each is a mistake a first draft of a screen makes, with its fix.',
          'Kurduğun şeyde bunların her birini ara. Her biri bir ekranın ilk taslağında yapılan bir hata ve düzeltmesi.',
        ),
      },
      {
        type: 'list',
        items: [
          t(
            'A word on a transport or editing action (`>Undo<`, `>Play<`, `>+2s<`) → an icon with an `aria-label`.',
            'Oynatma ya da düzenleme eyleminde kelime (`>Undo<`, `>Play<`, `>+2s<`) → `aria-label` taşıyan bir ikon.',
          ),
          t(
            'Two values of `size` in one row, or `h-*` and `scale-*` on a glass control → one `size` for the row: 40 or 48 px.',
            'Aynı satırda iki ayrı `size` ya da cam bir kontrolde `h-*` ve `scale-*` → satıra tek `size`: 40 ya da 48 px.',
          ),
          t(
            '`gap-1` or `gap-0.5` between `GlassButton`s → `gap-2` or more, or one `GlassButtonGroup`.',
            '`GlassButton`\'lar arasında `gap-1` ya da `gap-0.5` → `gap-2` ya da fazlası, ya da tek bir `GlassButtonGroup`.',
          ),
          t(
            '`GlassBadge` with a space or more than about six letters in it → a plain element.',
            'İçinde boşluk ya da altı harften fazlası olan `GlassBadge` → düz bir öğe.',
          ),
          t(
            '`opacity-*` on a button that cannot be used → `disabled`.',
            'Kullanılamayan butonda `opacity-*` → `disabled`.',
          ),
          t(
            '`GlassCard` around a sidebar, an inspector or the whole page → a plain panel.',
            'Kenar çubuğunu, denetçiyi ya da bütün sayfayı saran `GlassCard` → düz bir panel.',
          ),
          t(
            'Clear glass over a panel of one flat colour → `material="tinted"` and a `bg-*` class.',
            'Tek düz renkli bir panelin üstünde berrak cam → `material="tinted"` ve bir `bg-*` sınıfı.',
          ),
          t(
            'A panel shorter than its column, or `1fr` beside a long list → `min-h-0` on the panel, `minmax(0, 1fr)` on the track, the scrolling inside the panel.',
            'Sütunundan kısa bir panel ya da uzun bir listenin yanında `1fr` → panelde `min-h-0`, izde `minmax(0, 1fr)`, kaydırma panelin içinde.',
          ),
          t(
            'A `flex-1` spacer with nothing in it across the top bar → the screen\'s main control goes there, or the bar closes up.',
            'Üst çubukta içi boş bir `flex-1` ara parçası → oraya ekranın ana kontrolü gelir ya da çubuk toplanır.',
          ),
          t(
            'A `GlassSelect` and a `md` button in one row → the row is 48 px: the button takes `lg`.',
            'Aynı satırda bir `GlassSelect` ve `md` bir buton → satır 48 px\'tir: buton `lg` alır.',
          ),
        ],
      },
    ],
  },
  {
    slug: 'ai',
    group: 'start',
    title: t('For AI agents', 'Yapay zekâ ajanları için'),
    description: t(
      'Machine-readable docs and a skill, so assistants install the real components instead of re-inventing them.',
      'Makinece okunur dokümanlar ve bir skill: asistanlar bileşenleri yeniden icat etmek yerine gerçeğini kursun.',
    ),
    blocks: [
      {
        type: 'p',
        text: t(
          'Every page of these docs exists as Markdown, and the whole set is published as `llms.txt` and `llms-full.txt`. Point your assistant at them, or install the skill.',
          'Bu dokümanın her sayfası Markdown olarak da var; tamamı `llms.txt` ve `llms-full.txt` olarak yayımlanır. Asistanını bunlara yönlendir ya da skill\'i kur.',
        ),
      },
      {
        type: 'list',
        items: [
          t('`/llms.txt` — index of every page with one line each.', '`/llms.txt` — her sayfanın tek satırlık dizini.'),
          t('`/llms-full.txt` — every page, every example, every prop in one file.', '`/llms-full.txt` — tüm sayfalar, örnekler ve prop\'lar tek dosyada.'),
          t('`/docs/<page>.md` — one page as Markdown (also under `/tr/docs/`).', '`/docs/<sayfa>.md` — tek sayfa Markdown olarak (`/tr/docs/` altında da).'),
          t('`/r/<item>.json` — shadcn registry items.', '`/r/<öğe>.json` — shadcn registry öğeleri.'),
        ],
      },
      h('Install the skill', 'Skill\'i kur'),
      { type: 'code', title: 'terminal', code: `npx skills add bilalgursen/liquid-glass` },
      {
        type: 'p',
        text: t(
          'The skill teaches an agent which component fits which need, the install command, the props, and the rule that matters most: copy the files verbatim and customise only through props and classes. From an example it takes how a component is called; the example\'s text, data and links are placeholders it replaces with yours.',
          'Skill, ajana hangi bileşenin hangi ihtiyaca uyduğunu, kurulum komutunu, prop\'ları ve en önemli kuralı öğretir: dosyaları birebir kopyala, yalnız prop ve sınıflarla özelleştir. Bir örnekten bileşenin nasıl çağrıldığını alır; örneğin metni, verisi ve bağlantıları yer tutucudur, onları seninkilerle değiştirir.',
        ),
      },
      h('A prompt that works', 'İşe yarayan bir istem'),
      {
        type: 'code',
        title: 'prompt',
        code: `Add a glass "Deploy" button that shows Deploying… then Deployed ✓.
Use Liquid Glass UI (https://liquidglass.onemorethink.dev/llms.txt):
install it with the shadcn CLI, use its GlassActionButton as documented,
and do not modify the files in components/liquid-glass/.`,
      },
    ],
  },
]
