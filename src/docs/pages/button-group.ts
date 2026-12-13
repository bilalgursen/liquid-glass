import { h, t, type DocPage } from '../types.ts'

export const buttonGroupPage: DocPage = {
    slug: 'button-group',
    tempo: true,
    group: 'components',
    title: t('Button Group', 'Button Group'),
    name: 'GlassButtonGroup',
    description: t(
      'Related actions in one body of glass. The buttons share a single lens: point at any of them and the whole body swells.',
      'Tek bir cam gövdede ilişkili eylemler. Butonlar tek bir merceği paylaşır: herhangi birinin üstüne gel, bütün gövde şişer.',
    ),
    verb: t('Share', 'Paylaş'),
    signature: t('Several buttons, one body of glass.', 'Birkaç buton, tek bir cam gövde.'),
    hero: 'glass-button-group-basic',
    blocks: [
      {
        type: 'when',
        use: [
          t('Two to five actions on the same thing: a message toolbar, map controls, a split button.', 'Aynı şey üzerinde iki ila beş eylem: bir ileti araç çubuğu, harita kontrolleri, bölünmüş buton.'),
          t('A main action with its options next to it, divided by a separator.', 'Yanında seçenekleriyle bir ana eylem; aralarında bir ayraç.'),
        ],
        avoid: [
          t('Choosing between options, where one stays selected: use Tabs.', 'Birinin seçili kaldığı seçenekler arasında seçim: Tabs kullan.'),
          t('A single action: use Button.', 'Tek bir eylem: Button kullan.'),
          t('Unrelated actions: one body says they belong together.', 'İlişkisiz eylemler: tek gövde, birbirlerine ait olduklarını söyler.'),
        ],
      },
      { type: 'install', item: 'button-group' },
      {
        type: 'note',
        text: t(
          'The group is a toolbar, and its behaviour (one tab stop, the arrow keys between its items, disabled items that stay reachable, ARIA) comes from UI SDK, so Button Group needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
          'Grup bir araç çubuğudur ve davranışı (tek Tab durağı, öğeler arasında ok tuşları, erişilebilir kalan devre dışı öğeler, ARIA) UI SDK\'dan gelir; bu yüzden Button Group `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API\'si hâlâ değişebilir.',
        ),
      },
      h('Usage', 'Kullanım'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassButtonGroupText,
} from '@/components/liquid-glass'

<GlassButtonGroup aria-label="Message">
  <GlassButtonGroupItem onClick={archive}>Archive</GlassButtonGroupItem>
  <GlassButtonGroupItem onClick={report}>Report</GlassButtonGroupItem>
  <GlassButtonGroupSeparator />
  <GlassButtonGroupItem aria-label="More"><Ellipsis /></GlassButtonGroupItem>
</GlassButtonGroup>`,
      },
      {
        type: 'p',
        text: t(
          'The group is the glass, and the glass is Button\'s, with its light and shadow. It is tinted white, on light and dark pages alike, unless you colour it. Its items are plain buttons lying in it, with no glass of their own. Do not put a Button inside: a lens within a lens bends nothing. The items get no background of their own under the pointer: the glass answers for the whole group.',
          'Cam, grubun kendisidir ve ışığı ve gölgesiyle Button\'ın camıdır. Sen boyamadıkça açık ve koyu sayfada beyaz renkli camdır. Öğeleri onun içinde duran, kendi camı olmayan sade butonlardır. İçine Button koyma: mercek içindeki mercek hiçbir şeyi bükmez. Öğeler imleç altında kendi arka planlarını almaz: grubun tamamı adına cam karşılık verir.',
        ),
      },
      h('Together and apart', 'Birlikte ve ayrı'),
      {
        type: 'p',
        text: t(
          'Nest groups to keep some actions in one body and others on their own. The outer group draws no glass: it only lays the inner ones out with space between them, and a group with a single item is a button standing apart.',
          'Bazı eylemleri tek gövdede, bazılarını ayrı tutmak için grupları iç içe koy. Dıştaki grup cam çizmez: içtekileri aralarında boşlukla dizer; tek öğeli bir grup da ayrı duran bir butondur.',
        ),
      },
      {
        type: 'code',
        title: 'toolbar.tsx',
        code: `<GlassButtonGroup aria-label="Message">
  <GlassButtonGroup>
    <GlassButtonGroupItem aria-label="Back" className="px-0"><ArrowLeft /></GlassButtonGroupItem>
  </GlassButtonGroup>
  <GlassButtonGroup>
    <GlassButtonGroupItem>Archive</GlassButtonGroupItem>
    <GlassButtonGroupItem>Report</GlassButtonGroupItem>
  </GlassButtonGroup>
</GlassButtonGroup>`,
      },
      h('An icon that shows its word', 'Yazısını gösteren ikon'),
      {
        type: 'p',
        text: t(
          'Give an icon item its word with `reveal`: under the pointer, or with the keyboard\'s focus on it, the word comes in beside the icon and goes again after. Under a finger it comes in too, and stays a moment after the finger has lifted. The icon stays where it is; the body grows to make room for the word, in 320 ms that begin as gently as they end, and the bodies beside it move over, their glass with them. The word is the item\'s `aria-label` too, so it needs no other. The item is square at rest by itself: leave `px-0` out. `--glass-open: 1` on the item keeps the word shown, so a breakpoint class such as `sm:[--glass-open:1]` gives a label where there is room and an icon that shows its word where there is not. In the example above Back and Snooze are always icons, and Archive and Report are on a phone. The change is `GlassReveal` of `glass-layer.tsx` with `keep`; without it the word takes the icon\'s place, as in the header of a Toast list. Use it, with `GLASS_REVEAL` for the timing and `followGlass` for the glass beside it, for a button of your own.',
          'Bir ikon öğesine yazısını `reveal` ile ver: imleç altında ya da klavye odağı üstündeyken yazı ikonun yanına gelir, sonra yine gider. Parmak altında da gelir ve parmak kalktıktan sonra bir an kalır. İkon yerinde kalır; gövde yazıya yer açmak için büyür: yumuşak başlayıp yumuşak biten 320 ms içinde. Yanındaki gövdeler kenara çekilir, camları da onlarla gider. Yazı aynı zamanda öğenin `aria-label`\'ıdır, başka bir ad gerekmez. Öğe dururken kendiliğinden karedir: `px-0` ekleme. Öğedeki `--glass-open: 1` yazıyı açık tutar; `sm:[--glass-open:1]` gibi bir kırılım sınıfı, yer olan yerde etiket, olmayan yerde yazısını gösteren bir ikon verir. Yukarıdaki örnekte Back ve Snooze her zaman ikondur, Archive ve Report ise telefonda. Geçiş, `glass-layer.tsx` içindeki `GlassReveal`\'ın `keep` ile kullanımıdır; `keep` olmadan yazı ikonun yerini alır, bir Toast listesinin başlığındaki gibi. Kendi butonun için onu, süresi için `GLASS_REVEAL` ve yanındaki cam için `followGlass` ile birlikte kullan.',
        ),
      },
      {
        type: 'code',
        title: 'toolbar.tsx',
        code: `<GlassButtonGroup aria-label="Message">
  <GlassButtonGroup>
    <GlassButtonGroupItem reveal="Back" onClick={back}><ArrowLeft /></GlassButtonGroupItem>
  </GlassButtonGroup>
  <GlassButtonGroup>
    <GlassButtonGroupItem>Archive</GlassButtonGroupItem>
    <GlassButtonGroupItem>Report</GlassButtonGroupItem>
  </GlassButtonGroup>
</GlassButtonGroup>`,
      },
      h('With a menu', 'Menüyle'),
      {
        type: 'p',
        text: t(
          'For the actions that do not fit, wrap one group in a Menu and put its trigger on the three dots with `asChild`: the group\'s glass grows into the menu and the dots go, and it runs back the same way. The example above does it. A Dropdown Menu works the same way. See Menu and Dropdown Menu.',
          'Sığmayan eylemler için bir grubu Menu ile sar ve tetikleyicisini `asChild` ile üç noktaya koy: grubun camı menüye doğru büyür, noktalar gider; kapanırken aynı yoldan geri döner. Yukarıdaki örnek bunu yapıyor. Dropdown Menu de aynı şekilde çalışır. Menu ve Dropdown Menu sayfalarına bak.',
        ),
      },
      h('Examples', 'Örnekler'),
      { type: 'demo', id: 'glass-button-group-split', title: t('Tinted, split, text and sizes', 'Renkli cam, bölünmüş buton, metin ve boyutlar') },
      {
        type: 'p',
        text: t(
          'Colour the glass with a normal class on the group, such as `bg-blue-600 text-white`; `material="clear"` makes it clear glass that bends the page. A separator between a main action and a small second item makes a split button. `GlassButtonGroupText` is text that is not a button: a unit, a branch name, a count.',
          'Camı gruba verdiğin `bg-blue-600 text-white` gibi sıradan bir sınıfla boya; `material="clear"` onu sayfayı büken berrak cam yapar. Ana eylem ile küçük ikinci öğe arasındaki ayraç bölünmüş bir buton yapar. `GlassButtonGroupText` buton olmayan metindir: bir birim, bir dal adı, bir sayı.',
        ),
      },
      { type: 'demo', id: 'glass-button-group-vertical', title: t('Vertical', 'Dikey') },
      {
        type: 'p',
        text: t(
          '`orientation="vertical"` stacks the items; the separators turn with them and the body takes corners that sit concentric with its items. For icon-only items, add `px-0` to keep them square and give each an `aria-label`.',
          '`orientation="vertical"` öğeleri üst üste dizer; ayraçlar onlarla birlikte döner, gövde de öğeleriyle eş merkezli köşeler alır. Yalnız ikonlu öğelerde kare kalmaları için `px-0` ekle ve her birine `aria-label` ver.',
        ),
      },
            { type: 'note', text: t('Speed: the preview above has a Default / Quick switch. Quick plays Emil Kowalski\'s timings; the default is the speed the glass was made with. Set it on one component with `tempo`, or for the whole page once with `setGlassTempo(\'quick\')`; the prop wins over the page. Nothing extra to install.', 'Hız: yukarıdaki önizlemede Varsayılan / Hızlı seçimi var. Hızlı, Emil Kowalski\'nin sürelerini oynar; varsayılan, camın yapıldığı hızdır. Tek bir bileşende `tempo` ile ya da bütün sayfa için bir kez `setGlassTempo(\'quick\')` ile ayarla; prop sayfadakini geçer. Ek bir kurulum gerekmez.') },
      h('API reference', 'API referansı'),
      {
        type: 'props',
        rows: [
          { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: t('On `GlassButtonGroup`: `quick`: the label changes in 250 ms instead of about 400 (Emil Kowalski\'s timings). Left out: the page\'s tempo (`setGlassTempo`), else `default`, the speed it was made with.', '`GlassButtonGroup` üzerinde: `quick`: etiket yaklaşık 400 ms yerine 250 ms\'de değişir (Emil Kowalski\'nin süreleri). Verilmezse sayfanın hızı (`setGlassTempo`), o da yoksa `default`, yapıldığı hız.') },
          { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: t('Side by side or stacked.', 'Yan yana ya da üst üste.') },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: t('Height of a horizontal group: 32, 40 or 48 px. The items follow.', 'Yatay grubun yüksekliği: 32, 40 ya da 48 px. Öğeler buna uyar.') },
          { name: 'material', type: "'tinted' | 'clear'", default: "'tinted'", description: t('Tinted is white, or the colour of your own `bg-*` class; clear bends the page.', 'Tinted beyazdır ya da kendi `bg-*` sınıfının rengini alır; clear sayfayı büker.') },
          { name: 'tint', type: 'number', default: '0.6', description: t('Clear glass only: how much tint covers the backdrop (0–1).', 'Yalnız clear: renk tonunun arkayı ne kadar örttüğü (0–1).') },
          { name: 'disabled', type: 'boolean', default: 'false', description: t('Stops every item from being used. They stay reachable with the arrow keys, so the group keeps its tab stop.', 'Bütün öğeleri kullanılamaz yapar. Ok tuşlarıyla erişilebilir kalırlar; grup Tab durağını korur.') },
          { name: 'loop', type: 'boolean', default: 'true', description: t('Whether the arrow keys wrap from the last item to the first. Set it on the outermost group.', 'Ok tuşlarının son öğeden ilkine dönüp dönmediği. En dıştaki gruba verilir.') },
          { name: '…rest', type: 'div attributes', description: t('Passed to the group (`aria-label`, `className`…).', 'Gruba aktarılır (`aria-label`, `className`…).') },
          { name: 'GlassButtonGroupItem asChild', type: 'boolean', default: 'false', description: t('Render the item on its single child element (a router `<Link>`, which stays a link) instead of a `<button>`. Otherwise it takes button attributes (`onClick`, `disabled`…); a disabled item stays reachable with the arrow keys and does nothing when pressed.', 'Öğeyi `<button>` yerine tek çocuk öğesinde çizer (router `<Link>`; bağlantı olarak kalır). Aksi halde buton özniteliklerini alır (`onClick`, `disabled`…); devre dışı bir öğe ok tuşlarıyla erişilebilir kalır, basılınca bir şey yapmaz.') },
          { name: 'GlassButtonGroupItem reveal', type: 'string', description: t('The word of an item that is an icon: under the pointer or the keyboard\'s focus it comes in beside the icon, and goes again after; under a finger it stays a moment. It is the item\'s `aria-label` too, unless you give one. `--glass-open: 1` on the item keeps the word shown (`sm:[--glass-open:1]`). Not with `asChild`.', 'İkon olan bir öğenin yazısı: imleç altında ya da klavye odağında ikonun yanına gelir, sonra yine gider; parmak altında bir an kalır. Sen başka bir tane vermedikçe öğenin `aria-label`\'ı da odur. Öğedeki `--glass-open: 1` yazıyı açık tutar (`sm:[--glass-open:1]`). `asChild` ile kullanılmaz.') },
          { name: 'GlassButtonGroupSeparator', type: 'className', description: t('A hairline between two items. It turns with the group.', 'İki öğe arasında ince bir çizgi. Grupla birlikte döner.') },
          { name: 'GlassButtonGroupText', type: 'span attributes', description: t('Text that is not a button.', 'Buton olmayan metin.') },
        ],
      },
      h('Accessibility', 'Erişilebilirlik'),
      {
        type: 'list',
        items: [
          t('The group has `role="toolbar"`: name it with `aria-label` or `aria-labelledby`. A group nested in it is a `group` of the same toolbar.', 'Grup `role="toolbar"` taşır: `aria-label` ya da `aria-labelledby` ile adlandır. İçine konan bir grup aynı araç çubuğunun bir `group`\'udur.'),
          t('Tab stops in the group once, on the item focused last. The arrow keys move between the items (up and down in a vertical group), Home and End go to the first and the last, and Tab leaves.', 'Tab grupta bir kez durur: en son odaklanan öğede. Ok tuşları öğeler arasında gezer (dikey grupta yukarı ve aşağı), Home ve End ilk ve son öğeye gider, Tab gruptan çıkar.'),
          t('Every item is a real `<button>`: Enter and Space press it. A disabled item keeps its place among the arrow keys with `aria-disabled`, so a screen reader still finds it.', 'Her öğe gerçek bir `<button>`: Enter ve Space basar. Devre dışı bir öğe `aria-disabled` ile ok tuşlarının yolunda kalır; ekran okuyucu onu yine bulur.'),
          t('Icon-only items need an `aria-label`. Separators are `role="separator"`.', 'Yalnız ikonlu öğeler `aria-label` ister. Ayraçlar `role="separator"` taşır.'),
          t('Without WebGL2 it keeps its plain CSS colour.', 'WebGL2 yoksa düz CSS rengini korur.'),
        ],
      },
    ],
  }
