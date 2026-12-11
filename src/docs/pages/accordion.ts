import { h, t, type DocPage } from '../types.ts'

export const accordionPage: DocPage = {
    slug: 'accordion',
    tempo: true,
    group: 'components',
    title: t('Accordion', 'Accordion'),
    name: 'GlassAccordion',
    description: t(
      'A list of glass pills that each open into a card: the pill grows in width and height into a card with its content while the others make room, and up and down buttons step from card to card. A block of tiles that part is its other form.',
      'Her biri bir karta açılan cam haplardan bir liste: hap, diğerleri yer açarken eni ve boyuyla içeriğini taşıyan bir karta büyür; yukarı ve aşağı düğmeleri karttan karta geçer. Ayrılan karolardan bir blok da öbür biçimidir.',
    ),
    verb: t('Expand', 'Genişle'),
    signature: t('A glass pill expands into a card while the others make room.', 'Cam bir hap, diğerleri yer açarken bir karta genişler.'),
    hero: 'glass-accordion-basic',
    blocks: [
      {
        type: 'when',
        use: [
          t('A short list of things to look at one at a time, each with a few lines to say: the five pillars of Islam, the features of a product on a landing page, the steps of a tour beside a picture.', 'Teker teker bakılacak, her birinin söyleyecek birkaç satırı olan kısa bir liste: İslam\'ın beş şartı, tanıtım sayfasında bir ürünün özellikleri, bir görselin yanında bir turun adımları.'),
          t('Questions and answers, the sections of a settings page, the details of an order: use the tiles (`variant="tiles"`).', 'Sorular ve cevaplar, bir ayarlar sayfasının bölümleri, bir siparişin ayrıntıları: karoları kullan (`variant="tiles"`).'),
        ],
        avoid: [
          t('Switching between views of the same thing, where one is always shown: use Tabs.', 'Aynı şeyin, biri hep görünen görünümleri arasında geçiş: Tabs kullan.'),
          t('Actions, or a value to pick: use Menu, Dropdown Menu or Select.', 'Eylemler ya da seçilecek bir değer: Menu, Dropdown Menu ya da Select kullan.'),
          t('Content everyone needs to read: do not hide it behind a press.', 'Herkesin okuması gereken içerik: onu bir basışın arkasına saklama.'),
        ],
      },
      { type: 'install', item: 'accordion' },
      {
        type: 'note',
        text: t(
          'The behaviour (which items are open, the keyboard, the headings, ARIA, find in page) comes from UI SDK, so Accordion needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
          'Davranış (hangi öğelerin açık olduğu, klavye, başlıklar, ARIA, sayfada bul) UI SDK\'dan gelir; bu yüzden Accordion `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API\'si hâlâ değişebilir.',
        ),
      },
      h('Usage', 'Kullanım'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'

<GlassAccordion>
  <GlassAccordionPrevious />
  <GlassAccordionNext />

  <GlassAccordionList>
    <GlassAccordionItem value="salah">
      <GlassAccordionTrigger>Salah</GlassAccordionTrigger>
      <GlassAccordionContent>Five prayers a day, facing the Kaaba.</GlassAccordionContent>
    </GlassAccordionItem>
    <GlassAccordionItem value="sawm">
      <GlassAccordionTrigger>Sawm</GlassAccordionTrigger>
      <GlassAccordionContent>The fast of Ramadan, from dawn until sunset.</GlassAccordionContent>
    </GlassAccordionItem>
  </GlassAccordionList>

  <GlassAccordionClose />
</GlassAccordion>`,
      },
      {
        type: 'p',
        text: t(
          'Closed, every item is a pill as wide as its label. Press one and it grows into a card over 0.45 s (0.3 s with `tempo="quick"`, shrinking back in 0.25 s), width and height together, while the pills above and below make room. Its label leaves at once; the content arrives once the card has room for it, rising a little. Press another pill and the two change places. The motion is that of Chánh Đại\'s Apple Accordion (MIT), written on the engine\'s frame so each pill\'s glass is drawn at the size the pill has on that frame.',
          'Kapalıyken her öğe etiketi kadar geniş bir haptır. Birine bas; 0,45 saniyede (`tempo="quick"` ile 0,3 saniyede, geri küçülürken 0,25 saniyede) eni ve boyuyla birlikte bir karta büyür, üstündeki ve altındaki haplar yer açar. Etiketi hemen çekilir; içerik, kartta ona yer açılınca biraz yükselerek gelir. Başka bir hapa bas; ikisi yer değiştirir. Hareket Chánh Đại\'nin Apple Accordion\'ından (MIT) alındı ve motorun karesinde yazılıyor; böylece her hapın camı, hapın o karedeki boyutuyla çizilir.',
        ),
      },
      {
        type: 'p',
        text: t(
          'A card is closed by Escape, by `GlassAccordionClose`, or by opening another: its own label is gone while it is open. `GlassAccordionPrevious` and `GlassAccordionNext` open the item above or below without closing the card, and skip disabled items. The three buttons show only while a card is open and are yours to place, with classes; leave them out if you do not need them. The items go inside `GlassAccordionList`, and a card is at most 400 px wide and never wider than the accordion less 80 px. `value` and `onValueChange` say which card is open (a list, as UI SDK keeps it), to show something beside the list that goes with it.',
          'Bir kartı Escape, `GlassAccordionClose` ya da başka birini açmak kapatır: açıkken kendi etiketi görünmez. `GlassAccordionPrevious` ve `GlassAccordionNext` kartı kapatmadan üstteki ya da alttaki öğeyi açar, devre dışı öğeleri atlar. Üç düğme yalnızca bir kart açıkken görünür ve onları sınıflarla sen yerleştirirsin; gerekmiyorsa hiç koyma. Öğeler `GlassAccordionList` içine girer; bir kart en çok 400 px genişliğindedir ve accordion\'un 80 px eksiğinden geniş olmaz. `value` ve `onValueChange` hangi kartın açık olduğunu söyler (UI SDK\'nın tuttuğu gibi bir liste); listenin yanında ona eşlik eden bir şey göstermek için.',
        ),
      },
      {
        type: 'p',
        text: t(
          'The pills wear the glass of everything that opens over the page, Dialog\'s pane among them: a 60% tint (white, or black on a dark page), a 10 px frost and a rim that bends the page close to the edge. So put the accordion over something: a picture, a coloured section, a page of text. `tint`, `blur` and `optics` on `GlassAccordion` set your own, and the text follows the tone of the glass.',
          'Haplar, sayfanın üstüne açılan her şeyin camını taşır; Dialog\'un panosu da onlardan biri: %60 ton (beyaz, koyu sayfada siyah), 10 px buz ve sayfayı kenarın hemen yanında büken bir kenar. Bu yüzden accordion\'u bir şeyin üstüne koy: bir görsel, renkli bir bölüm, yazı dolu bir sayfa. `GlassAccordion` üzerindeki `tint`, `blur` ve `optics` kendi değerini kurar; yazı da camın tonunu izler.',
        ),
      },
      h('Tiles', 'Karolar'),
      { type: 'demo', id: 'glass-accordion-tiles', title: t('A block of tiles that part (variant="tiles")', 'Ayrılan karolardan bir blok (variant="tiles")') },
      {
        type: 'p',
        text: t(
          '`variant="tiles"` is the accordion for questions and answers. Its items are the accordion\'s own children, with no list and no buttons. Closed, the tiles lie against each other as one block: only its outer corners are round. Press a question and its tile steps 10 px away from its neighbours, all four of its corners round, and the corners that face it round with them. Its height opens on a spring that goes about a tenth past its size and settles; closing, it sinks as far under its rest height and comes back. The answer clears from a 2 px blur as it fades in. Pressing the open tile closes it, and `bounce={false}` lets the height settle without going past its size.',
          '`variant="tiles"` sorular ve cevaplar için olan accordion\'dur. Öğeleri accordion\'un kendi çocuklarıdır; liste ve düğme yoktur. Kapalıyken karolar tek bir blok gibi birbirine yaslanır: yalnızca dış köşeleri yuvarlaktır. Bir soruya bas; karosu komşularından 10 px uzaklaşır, dört köşesi de yuvarlanır, ona bakan köşeler de onunla yuvarlanır. Boyu, kendini onda bir kadar aşıp oturan bir yayla açılır; kapanırken dinlenme boyunun o kadar altına çöküp geri gelir. Cevap 2 px bulanıklıktan netleşerek belirir. Açık karoya basmak onu kapatır; `bounce={false}` boyun kendini aşmadan oturmasını sağlar.',
        ),
      },
      {
        type: 'code',
        title: 'faq.tsx',
        code: `<GlassAccordion variant="tiles" defaultValue={['hours']}>
  <GlassAccordionItem value="hours">
    <GlassAccordionTrigger>When does the fast begin and end?</GlassAccordionTrigger>
    <GlassAccordionContent>From dawn until sunset.</GlassAccordionContent>
  </GlassAccordionItem>
  <GlassAccordionItem value="fitr">
    <GlassAccordionTrigger>What is zakat al-fitr?</GlassAccordionTrigger>
    <GlassAccordionContent>A charity given before the Eid prayer.</GlassAccordionContent>
  </GlassAccordionItem>
</GlassAccordion>`,
      },
      h('More than one open', 'Birden fazlası açık'),
      {
        type: 'p',
        text: t(
          'One item is open at a time. `multiple` lets several stay open: each pill is its own card, and each open tile stands apart. `collapsible={false}` keeps one item open at all times. `value` and `onValueChange` control it; the value is always a list of the open items.',
          'Aynı anda tek öğe açıktır. `multiple` birkaçının açık kalmasına izin verir: her hap kendi kartıdır, açık her karo da ayrı durur. `collapsible={false}` her zaman bir öğeyi açık tutar. `value` ve `onValueChange` onu yönetir; değer her zaman açık öğelerin listesidir.',
        ),
      },
      {
        type: 'code',
        title: 'settings.tsx',
        code: `const [open, setOpen] = useState(['profile'])

<GlassAccordion variant="tiles" multiple value={open} onValueChange={setOpen}>
  <GlassAccordionItem value="profile">…</GlassAccordionItem>
  <GlassAccordionItem value="billing">…</GlassAccordionItem>
  <GlassAccordionItem value="team" disabled>…</GlassAccordionItem>
</GlassAccordion>`,
      },
      h('Content the page can find', 'Sayfanın bulabildiği içerik'),
      {
        type: 'p',
        text: t(
          'Closed content leaves the page. `keepMounted` keeps it in the HTML, hidden, so a crawler that runs no script still reads it; `hiddenUntilFound` also lets the browser\'s find in page match its text, and the item opens when it does. Set either on `GlassAccordion` for every item, or on one `GlassAccordionContent`.',
          'Kapalı içerik sayfadan çıkar. `keepMounted` onu gizli olarak HTML\'de tutar; betik çalıştırmayan bir tarayıcı botu da onu okur. `hiddenUntilFound` ayrıca tarayıcının sayfada bul özelliğinin metnini bulmasına izin verir; bulduğunda öğe açılır. İkisini de bütün öğeler için `GlassAccordion` üzerinde ya da tek bir `GlassAccordionContent` üzerinde ver.',
        ),
      },
            { type: 'note', text: t('Speed: the preview above has a Default / Quick switch. Quick plays Emil Kowalski\'s timings; the default is the speed the glass was made with. Set it on one component with `tempo`, or for the whole page once with `setGlassTempo(\'quick\')`; the prop wins over the page. Nothing extra to install.', 'Hız: yukarıdaki önizlemede Varsayılan / Hızlı seçimi var. Hızlı, Emil Kowalski\'nin sürelerini oynar; varsayılan, camın yapıldığı hızdır. Tek bir bileşende `tempo` ile ya da bütün sayfa için bir kez `setGlassTempo(\'quick\')` ile ayarla; prop sayfadakini geçer. Ek bir kurulum gerekmez.') },
      h('API reference', 'API referansı'),
      {
        type: 'props',
        rows: [
          { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: t('On `GlassAccordion`: `quick`: a card opens in 0.3 s and closes in 0.25 instead of 0.45, and the tiles move on a stiffer spring (Emil Kowalski\'s timings). Left out: the page\'s tempo (`setGlassTempo`), else `default`, the speed it was made with.', '`GlassAccordion` üzerinde: `quick`: bir kart 0,45 saniye yerine 0,3 saniyede açılır, 0,25 saniyede kapanır; karolar daha sert bir yayla hareket eder (Emil Kowalski\'nin süreleri). Verilmezse sayfanın hızı (`setGlassTempo`), o da yoksa `default`, yapıldığı hız.') },
          { name: 'variant', type: "'pills' | 'tiles'", default: "'pills'", description: t('Pills that each open into a card, or a block of tiles that part to let one open.', 'Her biri bir karta açılan haplar ya da biri açılsın diye ayrılan karolardan bir blok.') },
          { name: 'value / defaultValue / onValueChange', type: 'string[] / string[] / (value: string[], details) => void', description: t('On `GlassAccordion`: the values of the open items. Control them yourself, or let the accordion keep its own state.', '`GlassAccordion` üzerinde: açık öğelerin değerleri. Onları kendin yönet ya da accordion kendi durumunu tutsun.') },
          { name: 'multiple', type: 'boolean', default: 'false', description: t('Whether several items can be open at once.', 'Aynı anda birkaç öğenin açık olup olamayacağı.') },
          { name: 'collapsible', type: 'boolean', default: 'true', description: t('Whether the open item can close. `false` keeps one open.', 'Açık öğenin kapanıp kapanamayacağı. `false` birini açık tutar.') },
          { name: 'disabled', type: 'boolean', default: 'false', description: t('Stops every item from opening or closing. On `GlassAccordionItem`: that item.', 'Bütün öğelerin açılıp kapanmasını durdurur. `GlassAccordionItem` üzerinde: o öğeyi.') },
          { name: 'bounce', type: 'boolean', default: 'true', description: t('Tiles: whether the height goes a little past its size before it settles.', 'Karolar: boyun oturmadan önce kendini biraz aşıp aşmadığı.') },
          { name: 'tint / blur / optics', type: 'number / number / GlassOptics', default: '0.6 / 10.25', description: t('The glass, as on Card: how much tint covers the page, how much it is frosted (px), and the fine-tuning.', 'Cam, Card\'daki gibi: rengin sayfayı ne kadar örttüğü, ne kadar buzlandığı (px) ve ince ayarlar.') },
          { name: 'keepMounted / hiddenUntilFound', type: 'boolean', default: 'false', description: t('Keep closed content in the page, hidden; let find in page open it. Also on `GlassAccordionContent`, for one item.', 'Kapalı içeriği gizli olarak sayfada tutar; sayfada bul onu açabilir. Tek öğe için `GlassAccordionContent` üzerinde de verilir.') },
          { name: 'controller', type: 'AccordionController', description: t('From `createAccordionController()`: opens, closes and toggles items from anywhere (`open(value)`, `closeAll()`).', '`createAccordionController()` ile oluşturulur: öğeleri her yerden açar, kapatır ve değiştirir (`open(value)`, `closeAll()`).') },
          { name: 'GlassAccordionList className', type: 'string', description: t('Pills: the column the items stand in (`flex flex-col items-start gap-3`).', 'Haplar: öğelerin dizildiği sütun (`flex flex-col items-start gap-3`).') },
          { name: 'GlassAccordionItem value', type: 'string', description: t('Names the item in the accordion\'s `value`; the up and down buttons step only to items that have one. `onOpenChange` runs before it opens or closes.', 'Öğeyi accordion\'un `value` değerinde adlandırır; yukarı ve aşağı düğmeleri yalnızca değeri olan öğelere geçer. `onOpenChange` açılmadan ya da kapanmadan önce çalışır.') },
          { name: 'GlassAccordionItem className', type: 'string', description: t('Classes for the pill (its corners are 28 px; its size belongs to the motion) or for the tile (`px-6` by default; its 18 px corners and the 10 px around an open tile belong to the motion).', 'Hap (köşeleri 28 px; boyutu harekete aittir) ya da karo (varsayılan `px-6`; 18 px köşeleri ve açık karonun çevresindeki 10 px harekete aittir) için sınıflar.') },
          { name: 'GlassAccordionTrigger / GlassAccordionContent className', type: 'string', description: t('Classes for the label (a pill\'s: `h-14 ps-3.5 pe-8 text-base font-medium`) and for the content (a card\'s: `p-7 text-base`).', 'Etiket (hapınki: `h-14 ps-3.5 pe-8 text-base font-medium`) ve içerik (kartınki: `p-7 text-base`) için sınıflar.') },
          { name: 'GlassAccordionPrevious / Next / Close', type: 'button props', description: t('Pills: the kit\'s own `GlassButton`, as 36 px discs. `className` places them, `aria-label` names them in your language (default `Previous`, `Next`, `Close`), and `children` replaces the icon.', 'Haplar: kitin kendi `GlassButton`\'ı, 36 px diskler olarak. `className` onları yerleştirir, `aria-label` kendi dilinde adlandırır (varsayılan `Previous`, `Next`, `Close`), `children` ikonun yerini alır.') },
        ],
      },
      h('Accessibility', 'Erişilebilirlik'),
      {
        type: 'list',
        items: [
          t('Every label is a `<button>` inside a heading (`h3`), with `aria-expanded` and `aria-controls`; its content is a `region` named by the label.', 'Her etiket bir başlığın (`h3`) içindeki bir `<button>`\'dır; `aria-expanded` ve `aria-controls` taşır. İçeriği, adını etiketten alan bir `region`\'dır.'),
          t('Pills: focus moves into the card as it opens, and Escape or Close returns it to the pill. The up and down buttons keep focus, so pressing one again keeps stepping; at an end they are `aria-disabled`, not removed.', 'Haplar: kart açılırken odak karta geçer; Escape ya da Close onu hapa geri verir. Yukarı ve aşağı düğmeleri odağı tutar, böylece yeniden basmak adımlamayı sürdürür; uçta kaldırılmazlar, `aria-disabled` olurlar.'),
          t('Tiles: Tab moves from question to question; Enter and Space open and close.', 'Karolar: Tab sorudan soruya geçer; Enter ve Space açıp kapatır.'),
          t('Closed content is out of the page, or hidden with `keepMounted`, so it is never read or focused while closed.', 'Kapalı içerik sayfanın dışındadır ya da `keepMounted` ile gizlidir; kapalıyken okunmaz ve odaklanmaz.'),
          t('With reduced motion a card or a tile takes its size at once and the content only fades. Without WebGL2 the pills and the tiles are plain frosted panels.', 'Hareketi azalt açıksa kart ya da karo boyutunu bir anda alır, içerik yalnızca belirir. WebGL2 yoksa haplar ve karolar düz, buzlu panellerdir.'),
        ],
      },
    ],
  }
