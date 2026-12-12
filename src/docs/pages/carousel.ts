import { h, t, type DocPage } from '../types.ts'

export const carouselPage: DocPage = {
    slug: 'carousel',
    group: 'components',
    title: t('Carousel', 'Carousel'),
    name: 'GlassCarousel',
    description: t(
      'A row of slides you browse by dragging, flicking or stepping through. The current slide sits in the middle and its neighbours wait at the sides, smaller and dimmer; under them a pill of dots whose current one is a bar, and round buttons of glass.',
      'Sürükleyerek, savurarak ya da adım adım gezilen bir slayt sırası. Geçerli slayt ortada durur, komşuları daha küçük ve daha soluk olarak yanlarda bekler; altlarında, geçerli olanı bir çubuk olan bir nokta hapı ve yuvarlak cam butonlar.',
    ),
    verb: t('Browse', 'Gez'),
    signature: t('Drag a row of slides: the next one grows into the middle.', 'Bir slayt sırasını sürükle: sıradaki büyüyerek ortaya gelir.'),
    hero: 'glass-carousel-vertical',
    blocks: [
      {
        type: 'when',
        use: [
          t('A short set of peers (products, case studies, photos) where the neighbours in view hint that there is more.', 'Görünen komşuların devamı olduğunu sezdirdiği kısa bir denkler kümesi (ürünler, vaka çalışmaları, fotoğraflar).'),
          t('A gallery browsed by drag, flick, trackpad swipe or the arrow keys.', 'Sürükleyerek, savurarak, izleme dörtgeninde kaydırarak ya da ok tuşlarıyla gezilen bir galeri.'),
          t('Highlights that rotate by themselves, with a pause button in sight (`interval`).', 'Kendi kendine dönen öne çıkanlar, görünür bir duraklatma butonuyla (`interval`).'),
        ],
        avoid: [
          t('Things people must see: what is on the fourth slide is seen by few. Show them all, in a grid or a list.', 'İnsanların görmesi gereken şeyler: dördüncü slayttakini pek az kişi görür. Hepsini bir ızgarada ya da listede göster.'),
          t('Steps that follow each other (a form, an onboarding): a carousel has no order to finish.', 'Birbirini izleyen adımlar (bir form, bir karşılama akışı): carousel\'de bitirilecek bir sıra yoktur.'),
          t('A long set: every slide stays mounted. Keep it to a handful.', 'Uzun bir küme: her slayt sayfada kalır. Bir avuçla yetin.'),
        ],
      },
      { type: 'install', item: 'carousel' },
      {
        type: 'note',
        text: t(
          'The behaviour (native scrolling and snapping, the drag and its pull past an end, the arrow keys, Home and End, the loop, rotation and what pauses it, the roles and the announcements) comes from UI SDK\'s Carousel, so Carousel needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
          'Davranış (yerel kaydırma ve yerine oturma, sürükleme ve uçtan öteye çekme, ok tuşları, Home ve End, döngü, kendi kendine dönme ve onu duraklatanlar, roller ve duyurular) UI SDK\'nın Carousel\'inden gelir; bu yüzden Carousel `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API\'si hâlâ değişebilir.',
        ),
      },
      h('Usage', 'Kullanım'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'

<GlassCarousel aria-label="Harbour suites" interval={3000}>
  <GlassCarouselSlides>
    <GlassCarouselItem><img src="/suite-1.jpg" alt="Sea view suite" className="rounded-[20px]" /></GlassCarouselItem>
    <GlassCarouselItem><img src="/suite-2.jpg" alt="Garden suite" className="rounded-[20px]" /></GlassCarouselItem>
    <GlassCarouselItem><img src="/suite-3.jpg" alt="Loft suite" className="rounded-[20px]" /></GlassCarouselItem>
  </GlassCarouselSlides>
  <GlassCarouselControls />
</GlassCarousel>`,
      },
      {
        type: 'p',
        text: t(
          'A slide is as wide as `slideSize` says, `min(72cqw, 308px)` unless you say: `cqw` is a share of the carousel\'s own width, so it sizes to where you put it and not to the screen. What a slide shows is yours: a picture, a card. The slide in the middle is the only one you can reach into; a tap on a neighbour brings it to the middle. The page is counted from 1 (`page`, `defaultPage`, `onPageChange`), as in UI SDK.',
          'Bir slayt `slideSize` ne diyorsa o genişliktedir; sen söylemezsen `min(72cqw, 308px)`: `cqw` carousel\'in kendi genişliğinin bir payıdır, yani ekrana değil konduğu yere göre boyutlanır. Slaytın ne gösterdiği senindir: bir resim, bir kart. İçine ulaşılabilen tek slayt ortadakidir; bir komşuya dokunmak onu ortaya getirir. Sayfa UI SDK\'daki gibi 1\'den sayılır (`page`, `defaultPage`, `onPageChange`).',
        ),
      },
      {
        type: 'p',
        text: t(
          '`GlassCarouselControls` with nothing in it is the row under the slides, as wide as the slide in the middle: the dots, then previous and next at its end, and a play button at its start when the carousel has an `interval`. Where they need more room than the slide is wide (many dots under a narrow slide), the row is as wide as they are, the same way out on both sides. The buttons are the kit\'s own Button, `lg`, as 48 px discs, on a phone too (32 px only under a carousel too narrow for the row to fit in at 48): clear glass unless you colour them (`material="tinted"` and a `bg-*` class). To leave some out or to order them yourself, write its children: `GlassCarouselPlay`, `GlassCarouselIndicators`, `GlassCarouselPrevious`, `GlassCarouselNext`. The first time the controls are seen they come up from below, and where a play button stands right before the dots the two come as one body of glass: the pill\'s end then draws back, and the button swells where it belongs and pinches off, as a layer buds off Search\'s field. Previous and next, in the row the kit fills, arrive the same way: one body that the first of them buds off. With reduced motion they only fade in. Like every Button, each of them can be held and dragged: it follows the pointer a little way and swings back.',
          'İçi boş bir `GlassCarouselControls`, slaytların altındaki, ortadaki slayt kadar geniş satırdır: noktalar, sonunda önceki ve sonraki, carousel\'in bir `interval`\'ı varsa başında bir oynat butonu. Slaydın genişliğinden daha çok yere ihtiyaçları olduğunda (dar bir slaydın altında çok nokta) satır onlar kadar geniş olur, iki yana eşit taşarak. Butonlar kitin kendi Button\'ıdır, `lg` boyunda, telefonda da 48 px\'lik diskler olarak (yalnızca satırın 48 px\'te sığmadığı kadar dar bir carousel\'in altında 32 px): sen renklendirmedikçe saydam cam (`material="tinted"` ve bir `bg-*` sınıfı). Bazılarını çıkarmak ya da sırayı kendin kurmak için çocuklarını yaz: `GlassCarouselPlay`, `GlassCarouselIndicators`, `GlassCarouselPrevious`, `GlassCarouselNext`. Kontroller ilk görüldüklerinde aşağıdan gelir; oynat butonu noktaların hemen önündeyse ikisi tek bir cam gövde olarak gelir: sonra hapın ucu geri çekilir, buton yerinde büyür ve boyundan ayrılır, Search\'ün alanından bir katmanın kopması gibi. Kitin doldurduğu satırda önceki ve sonraki de aynı şekilde gelir: tek gövde, ilki ondan kopar. Hareketi azalt açıksa yalnızca belirirler. Her Button gibi bunlar da basılı tutulup sürüklenebilir: imlecin peşinden biraz gelir, bırakınca yerine yaylanır.',
        ),
      },
      {
        type: 'p',
        text: t(
          'The look and its numbers are those of Arc UI\'s Carousel (MIT), read from its source (`CAROUSEL`): a slide one step from the middle is at 0.9 of its size and half as bright, written from where the slides are on the screen, every frame they move, so nothing lags the finger. The dots are those of Chánh Đại\'s Apple Carousel (MIT), brought to this row\'s 48 px: a pill of the same glass as the buttons holds them, the current one is a bar three dots wide whose width changes over 400 ms, and while the carousel turns by itself a fill runs along the bar from its start over the slide\'s time, and waits while the pointer is over the carousel. A carousel that stands still shows the bar full.',
          'Görünüm ve sayıları, kaynağından okunan Arc UI Carousel\'inindir (MIT) (`CAROUSEL`): ortadan bir adım uzaktaki slayt boyutunun 0,9\'unda ve yarı parlaklıktadır; bu, slaytların ekrandaki yerinden, hareket ettikleri her karede yazılır, yani hiçbir şey parmağın gerisinde kalmaz. Noktalar Chánh Đại\'nin Apple Carousel\'inindir (MIT), bu satırın 48 px\'ine getirilmiş hâliyle: onları butonlarla aynı camdan bir hap tutar, geçerli olan üç nokta genişliğinde bir çubuktur ve genişliği 400 ms\'de değişir; carousel kendi kendine dönerken çubuğun içinde, slaytın süresi boyunca başından sonuna bir dolgu ilerler ve imleç carousel\'in üstündeyken bekler. Duran bir carousel çubuğu dolu gösterir.',
        ),
      },
      {
        type: 'p',
        text: t(
          'At the window\'s two ends a slide is cut off, unless you ask for more: with `fade` on `GlassCarouselSlides` the slides go out of focus and fade away there. That is a progressive blur after Skiper UI\'s, in four layers of `backdrop-filter`, each in its own band and twice as blurred as the one inside it (16 px at the very edge), under a mask that fades the window itself, so it works over any page colour. The blur is there from Tailwind\'s `sm` up: on a phone a backdrop blur over a row that moves stutters, and the ends only fade. An object in place of `true` changes them: `edge` is how wide an end is (a CSS length; `min(20cqw, 240px)` by default, a fifth of the carousel\'s width and never over 240 px) and `blur` how blurred a slide is at the very edge (px; `0` leaves only the fade).',
          'Pencerenin iki ucunda slayt kesilir; daha fazlasını istersen `GlassCarouselSlides` üstündeki `fade` ile slaytlar orada bulanıklaşır ve söner. Bu, Skiper UI\'ınkinden uyarlanan bir progressive blur: her biri kendi bandında duran ve içindekinin iki katı bulanık olan dört `backdrop-filter` katmanı (en kenarda 16 px), pencerenin kendisini söndüren bir maskenin altında; bu yüzden her sayfa renginde çalışır. Blur, Tailwind\'in `sm` genişliğinden itibaren vardır: telefonda hareket eden bir sıranın üstündeki arka plan blur\'u takılır, uçlar yalnızca söner. `true` yerine verilen bir nesne onları değiştirir: `edge` bir ucun genişliğidir (bir CSS uzunluğu; varsayılanı `min(20cqw, 240px)`, yani carousel genişliğinin beşte biri, en çok 240 px), `blur` ise bir slaytın en kenardaki bulanıklığı (px; `0` yalnızca sönmeyi bırakır).',
        ),
      },
      {
        type: 'p',
        text: t(
          'With `bend` on `GlassCarouselSlides` the ends are thick glass as well, as in the example above: what is under an edge is pushed towards the middle, more along the slides\' middle line than at their top and bottom, and its colours part, like through the rim of a lens. The law of that bend (a push and a swell that fall off exponentially from each edge) is that of HorizonX\'s Glass Edge Slider, read off its running preview; the numbers are the kit\'s own (`CAROUSEL.bend`). The slides stay DOM: each is pictured once, a small WebGL2 canvas over each end draws the pictures bent in the frame the slides move, and the bend is exactly nothing at the glass\'s inner end, where it meets the page. The blur and the fade lie over the glass, so the bent slides go out of focus and fade as the plain ones do, and take part of the bend and of the colours with them: a narrower, less blurred end (`fade={{ edge: \'3rem\', blur: 6 }}`) lets more of the glass show, and `fade={false}` leaves the glass alone. Without WebGL2, and while the browser has taken the glass\'s context away (it is made and drawn again once the browser hands it back), the ends only blur and fade. A slide is pictured again when it is resized, when its text changes, when the theme does or when a picture inside it arrives; what changes inside it otherwise (a hover state, a video) does not show under the glass.',
          '`GlassCarouselSlides` üzerindeki `bend` ile uçlar, yukarıdaki örnekte olduğu gibi, ayrıca kalın cam olur: bir kenarın altındaki şey ortaya doğru itilir, slaytların orta çizgisinde üstlerinden ve altlarından daha çok, ve bir merceğin kenarından bakılıyormuş gibi renkleri ayrışır. Bu kırılmanın kuralı (her kenardan üstel olarak azalan bir itme ve bir şişme), çalışan önizlemesinden okunan HorizonX Glass Edge Slider\'ınkidir; sayılar kitin kendisinindir (`CAROUSEL.bend`). Slaytlar DOM olarak kalır: her birinin bir kez resmi alınır, her ucun üstündeki küçük bir WebGL2 tuvali bu resimleri slaytların hareket ettiği karede kırarak çizer ve kırılma camın iç ucunda, sayfayla buluştuğu yerde tam olarak sıfırdır. Bulanıklık ve sönme camın üstünde durur; kırılan slaytlar da düz olanlar gibi bulanıklaşıp söner, kırılmanın ve renklerin bir kısmını da yanlarında götürür: daha dar ve daha az bulanık bir uç (`fade={{ edge: \'3rem\', blur: 6 }}`) camın daha çoğunu gösterir, `fade={false}` ise camı tek başına bırakır. WebGL2 yoksa ve tarayıcı camın bağlamını geri aldığı sürece (tarayıcı onu geri verince cam yeniden kurulup çizilir) uçlar yalnızca bulanıklaşıp söner. Bir slaydın resmi; boyutu, metni ya da tema değiştiğinde ve içindeki bir görsel geldiğinde yeniden alınır; içinde başka türlü değişenler (bir hover durumu, bir video) camın altında görünmez.',
        ),
      },
      {
        type: 'p',
        text: t(
          '`orientation="vertical"` stands the carousel up: a column of slides that scrolls up and down, the neighbours above and below, and the ends (`fade`, `bend`) at the top and the bottom. A column has no height of its own, so the carousel is as tall as `height` says (`32rem` unless you say; `100%` fills what you put it in), `slideSize` is a slide\'s height (`min(60cqh, 308px)`: `cqh` is a share of the carousel\'s height) and a slide is as wide as the column, so the carousel\'s own width is what you set (`max-w-*`). `GlassCarouselControls` becomes two columns at the middle of the carousel\'s height, what is in one as near the next as in the row under a horizontal carousel: play over the dots (one under the other, with a bar that fills downwards) at the slides\' start, and up over down at their end (the buttons are 32 px in a carousel under 420 px tall or under 340 px wide, where two columns of 48 px would leave the slides too little room). They arrive as the row does: one body of glass from below, the play button then budding off the pill\'s top and the up button off the down one\'s. The glass above casts its shadow on the one below. Write its children and it is one such column, on the side you write it on: before `GlassCarouselSlides` at their start, after them at their end. Up and Down move a slide. On a touch screen a vertical carousel takes the swipe that would scroll the page, so leave room beside it to scroll the page by.',
          '`orientation="vertical"` carousel\'i ayağa kaldırır: yukarı aşağı kayan bir slayt sütunu, üstte ve altta bekleyen komşular, uçlar da (`fade`, `bend`) üstte ve altta. Bir sütunun kendi yüksekliği yoktur; bu yüzden carousel `height` ne diyorsa o kadar uzundur (sen söylemezsen `32rem`; `100%` içine konduğu yeri doldurur), `slideSize` bir slaydın yüksekliğidir (`min(60cqh, 308px)`: `cqh` carousel\'in yüksekliğinin bir payıdır) ve slayt sütun kadar geniştir, yani carousel\'in genişliğini sen verirsin (`max-w-*`). `GlassCarouselControls` carousel\'in yüksekliğinin ortasında duran iki sütun olur, içindekiler yatay carousel\'in altındaki satırdaki kadar yakın: slaytların başında oynat ve altında noktalar (alt alta, çubuğu aşağı doğru dolar), sonunda yukarı ve altında aşağı (butonlar 420 px\'ten kısa ya da 340 px\'ten dar bir carousel\'de 32 px\'tir; orada 48 px\'lik iki sütun slaytlara çok az yer bırakırdı). Satırdaki gibi gelirler: aşağıdan tek bir cam gövde, sonra oynat butonu hapın tepesinden, yukarı butonu da aşağı butonunun tepesinden kopar. Üstteki camın gölgesi alttakinin üstüne düşer. Çocuklarını kendin yazarsan böyle tek bir sütun olur, yazdığın tarafta: `GlassCarouselSlides`\'tan önce yazılırsa başında, sonra yazılırsa sonunda. Yukarı ve Aşağı tuşları bir slayt ilerletir. Dokunmatik ekranda dikey bir carousel sayfayı kaydıracak hareketi kendine alır; yanında sayfayı tutacak yer bırak.',
        ),
      },
      h('Examples', 'Örnekler'),
      { type: 'demo', id: 'glass-carousel-basic', title: t('Horizontal', 'Yatay') },
      {
        type: 'p',
        text: t(
          'Without `orientation` the carousel is a row: the slides scroll sideways, the neighbours wait at the two sides, and `GlassCarouselControls` is the row under them. Left and Right move a slide.',
          '`orientation` verilmezse carousel bir sıradır: slaytlar yana kayar, komşular iki yanda bekler ve `GlassCarouselControls` altlarındaki satırdır. Sol ve Sağ tuşları bir slayt ilerletir.',
        ),
      },
      h('API reference', 'API referansı'),
      {
        type: 'props',
        rows: [
          { name: 'aria-label', type: 'string', description: t('Names the carousel for screen readers. Required unless something labels it.', 'Carousel\'i ekran okuyucular için adlandırır. Başka bir şey etiketlemiyorsa zorunlu.') },
          { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: t('A row of slides, or a column that scrolls up and down with its controls on its two sides.', 'Bir slayt sırası ya da kontrolleri iki yanında duran, yukarı aşağı kayan bir sütun.') },
          { name: 'slideSize', type: 'string', default: "'min(72cqw, 308px)'", description: t('A slide\'s width, as a CSS length. `cqw` is a share of the carousel\'s width. In a vertical carousel it is a slide\'s height, `min(60cqh, 308px)` by default: `cqh` is a share of the carousel\'s height.', 'Bir slaytın genişliği, CSS uzunluğu olarak. `cqw` carousel\'in genişliğinin bir payıdır. Dikey carousel\'de slaytın yüksekliğidir, varsayılanı `min(60cqh, 308px)`: `cqh` carousel\'in yüksekliğinin bir payıdır.') },
          { name: 'height', type: 'string', default: "'32rem'", description: t('How tall a vertical carousel is, as a CSS length. `100%` fills what it is in. A horizontal one is as tall as its slides.', 'Dikey bir carousel\'in yüksekliği, CSS uzunluğu olarak. `100%` içine konduğu yeri doldurur. Yatay olan slaytları kadar uzundur.') },
          { name: 'page / defaultPage / onPageChange', type: 'number', default: '1', description: t('The current slide, from 1, as on UI SDK\'s Carousel, with the reason for each change. `onPageChangeComplete` runs once the slides have come to rest.', 'Geçerli slayt, 1\'den başlayarak; UI SDK\'nın Carousel\'indeki gibi, her değişikliğin nedeniyle. `onPageChangeComplete` slaytlar durduğunda çalışır.') },
          { name: 'interval', type: 'number', description: t('Milliseconds a slide is shown while the carousel turns by itself. Adds the play button to the controls.', 'Carousel kendi kendine dönerken bir slaytın gösterildiği süre, milisaniye. Kontrollere oynat butonunu ekler.') },
          { name: 'playing / defaultPlaying / onPlayingChange', type: 'boolean', default: 'false', description: t('Whether it turns by itself. It does not start by itself under reduced motion; the pointer over it, keyboard focus in it, a hidden tab and being out of view hold it.', 'Kendi kendine dönüp dönmediği. Hareketi azalt açıkken kendiliğinden başlamaz; üstündeki imleç, içindeki klavye odağı, gizli sekme ve görüş dışında olmak onu bekletir.') },
          { name: 'loop', type: 'boolean', default: 'false', description: t('The slides go round: next on the last one comes to the first.', 'Slaytlar döner durur: son slayttan sonra ilki gelir.') },
          { name: 'skipSnaps / dragFree / drag', type: 'boolean', description: t('As on UI SDK\'s Carousel: a fast swipe may pass slides, a drag may coast to where it stops, and whether swipes move the slides at all.', 'UI SDK\'nın Carousel\'indeki gibi: hızlı bir kaydırma slaytları atlayabilir, bir sürükleme durduğu yere kadar süzülebilir, kaydırmalar slaytları hiç oynatmayabilir.') },
          { name: 'controller', type: 'CarouselController', description: t('UI SDK\'s controller (`createCarouselController`, exported here too), to page or play it from elsewhere.', 'UI SDK\'nın controller\'ı (`createCarouselController`, buradan da dışa aktarılır): onu başka yerden çevirmek ya da oynatmak için.') },
          { name: 'GlassCarouselSlides bend', type: 'boolean | Partial<typeof CAROUSEL.bend>', default: 'false', description: t('Thick glass on the window\'s two ends, under the blur and the fade where `fade` is on: a slide that passes under it is pushed towards the middle and its colours part. An object changes some of the glass\'s numbers: `push`, `reach`, `swell`, `swellReach`, `bow`, `depth`, and `split`, which parts the colours.', 'Pencerenin iki ucunda, `fade` açıksa bulanıklığın ve sönmenin altında kalın cam: altından geçen slayt ortaya doğru itilir ve renkleri ayrışır. Bir nesne camın bazı sayılarını değiştirir: `push`, `reach`, `swell`, `swellReach`, `bow`, `depth` ve renkleri ayrıştıran `split`.') },
          { name: 'GlassCarouselSlides fade', type: 'boolean | { edge?: string; blur?: number }', default: 'false', description: t('The slides go out of focus and fade away at the window\'s two ends; without it they are cut off there. An object changes how wide an end is (`edge`, a CSS length) and how blurred a slide is at the very edge (`blur`, px; `0`: the ends only fade).', 'Slaytlar pencerenin iki ucunda bulanıklaşıp söner; verilmezse orada kesilirler. Bir nesne, bir ucun genişliğini (`edge`, bir CSS uzunluğu) ve bir slaytın en kenardaki bulanıklığını (`blur`, px; `0`: uçlar yalnızca söner) değiştirir.') },
          { name: 'GlassCarouselSlides className / contentClassName', type: 'string', description: t('Classes for the window onto the slides (`rounded-[20px]` by default) and for the row in it (`gap-4`).', 'Slaytlara açılan pencerenin (varsayılan `rounded-[20px]`) ve içindeki sıranın (`gap-4`) sınıfları.') },
          { name: 'GlassCarouselItem children', type: 'ReactNode | (state) => ReactNode', description: t('What the slide shows, or a function of its state: `index`, `active`, `inView`.', 'Slaytın gösterdiği şey ya da durumunun bir fonksiyonu: `index`, `active`, `inView`.') },
          { name: 'GlassCarouselControls children', type: 'ReactNode', description: t('The controls, when you write them yourself. Left out: play (with an `interval`), the dots, previous and next.', 'Kontroller, kendin yazarsan. Verilmezse: oynat (`interval` varsa), noktalar, önceki ve sonraki.') },
          { name: 'GlassCarouselIndicators count / label', type: 'number / (slide) => string', description: t('`count`: how many slides, for the server\'s first paint. `label`: names a slide\'s dot (default "Slide 1").', '`count`: sunucudaki ilk çizim için slayt sayısı. `label`: bir slaytın noktasını adlandırır (varsayılan "Slide 1").') },
          { name: 'GlassCarouselPrevious / Next / Play / Indicators material, tint', type: "'clear' | 'tinted', number", default: "'clear'", description: t('The glass of a button, or of the pill of dots, as on Button. `aria-label` names previous and next; `labels` names play and pause.', 'Bir butonun ya da nokta hapının camı, Button\'daki gibi. Önceki ve sonrakini `aria-label`, oynat ve duraklatı `labels` adlandırır.') },
        ],
      },
      h('Accessibility', 'Erişilebilirlik'),
      {
        type: 'list',
        items: [
          t('It is UI SDK\'s carousel: a region with `aria-roledescription="carousel"`, slides labelled "1 of 5", and the dots a tablist with one tab stop. A change of slide is announced politely, and not while it turns by itself.', 'UI SDK\'nın carousel\'idir: `aria-roledescription="carousel"` taşıyan bir bölge, "1 of 5" diye etiketlenen slaytlar ve tek sekme durağı olan bir tablist olarak noktalar. Slayt değişimi kibarca duyurulur; kendi kendine dönerken duyurulmaz.'),
          t('Left and Right move a slide (Up and Down in a vertical carousel), Home and End go to the ends; on the dots the arrows move between them.', 'Sol ve Sağ bir slayt ilerletir (dikey carousel\'de Yukarı ve Aşağı), Home ve End uçlara gider; noktaların üstünde oklar aralarında gezdirir.'),
          t('Slides out of the middle are `inert`: their links take no focus. Previous and next stay focusable at the ends (`aria-disabled`), so focus is not dropped.', 'Ortada olmayan slaytlar `inert`\'tir: bağlantıları odak almaz. Önceki ve sonraki uçlarda odaklanabilir kalır (`aria-disabled`); odak düşmez.'),
          t('Rotation never starts unasked under reduced motion, stops when keyboard focus enters or the user pages, and always has a pause button in sight.', 'Hareketi azalt açıkken dönme kendiliğinden başlamaz; klavye odağı içeri girince ya da kullanıcı slayt değiştirince durur ve her zaman görünür bir duraklatma butonu vardır.'),
          t('With reduced motion the slides jump to their place and the bar does not fill.', 'Hareketi azalt açıksa slaytlar yerlerine sıçrar ve çubuk dolmaz.'),
        ],
      },
    ],
  }
