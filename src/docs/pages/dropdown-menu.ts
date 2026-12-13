import { h, t, type DocPage } from '../types.ts'

export const dropdownMenuPage: DocPage = {
    slug: 'dropdown-menu',
    tempo: true,
    group: 'components',
    title: t('Dropdown Menu', 'Dropdown Menu'),
    name: 'GlassDropdownMenu',
    description: t(
      'A menu of actions that swells out of the control that opens it as one body of glass: a button of its own, or a whole Button Group.',
      'Kendisini açan kontrolden tek bir cam gövde olarak şişen eylem menüsü: kendi butonundan ya da bütün bir Button Group\'tan.',
    ),
    verb: t('Open', 'Aç'),
    signature: t('Actions pour out of the control that opens them, a whole button group included.', 'Eylemler, onları açan kontrolden dökülür; bütün bir buton grubundan bile.'),
    hero: 'glass-dropdown-menu-basic',
    blocks: [
      {
        type: 'when',
        use: [
          t('A handful of actions on one thing, kept out of the way until asked for: Rename, Duplicate, Delete.', 'Tek bir şey üzerinde, istenene kadar gözden uzak duran birkaç eylem: Yeniden adlandır, Çoğalt, Sil.'),
          t('The overflow of a Button Group: the three dots at its end.', 'Bir Button Group\'un taşan eylemleri: sonundaki üç nokta.'),
        ],
        avoid: [
          t('Picking a value that stays selected: use Select.', 'Seçili kalan bir değer seçmek: Select kullan.'),
          t('Two or three actions that fit on screen: show them in a Button Group.', 'Ekrana sığan iki üç eylem: onları bir Button Group içinde göster.'),
          t('Several of these on one screen: one stretching list is a moment, many are noise.', 'Aynı ekranda birkaç tane: esneyen tek bir liste bir andır, çoğu gürültüdür.'),
        ],
      },
      { type: 'install', item: 'dropdown-menu' },
      {
        type: 'note',
        text: t(
          'The behaviour (keyboard, typeahead, focus, positioning, ARIA) comes from UI SDK, so Dropdown Menu needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
          'Davranış (klavye, harfle arama, odak, konumlandırma, ARIA) UI SDK\'dan gelir; bu yüzden Dropdown Menu `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API\'si hâlâ değişebilir.',
        ),
      },
      h('Usage', 'Kullanım'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu'

<GlassDropdownMenu over="center">
  <GlassDropdownMenuTrigger>Options</GlassDropdownMenuTrigger>
  <GlassDropdownMenuContent>
    <GlassDropdownMenuItem onSelect={rename}>Rename</GlassDropdownMenuItem>
    <GlassDropdownMenuItem onSelect={duplicate}>Duplicate</GlassDropdownMenuItem>
    <GlassDropdownMenuSeparator />
    <GlassDropdownMenuItem destructive onSelect={remove}>Delete</GlassDropdownMenuItem>
  </GlassDropdownMenuContent>
</GlassDropdownMenu>`,
      },
      {
        type: 'p',
        text: t(
          'With `over="center"` on `GlassDropdownMenu`, the button itself unfolds into the menu, which settles around it with the button in its middle: Popover\'s opening. `over="edge"` grows it from the button\'s own edge instead, and `from="bottom"` brings it up from below where it comes down from above by default. Closing folds it back into the button. The menu stays where it is instead of flipping, so keep the button away from the top and bottom of the screen. The trigger wears Button\'s clear glass, so it needs something behind it to bend.',
          '`GlassDropdownMenu` üzerinde `over="center"` ile butonun kendisi menüye dönüşür ve menü, buton ortasında kalacak şekilde çevresine oturur: Popover\'ın açılışı. `over="edge"` onu butonun kendi kenarından büyütür; `from="bottom"` ise varsayılan olarak yukarıdan inen menüyü aşağıdan getirir. Kapanışta yeniden butona katlanır. Menü yön değiştirmeden yerinde kalır; bu yüzden butonu ekranın üst ve alt kenarından uzak tut. Tetikleyici Button\'ın berrak camını taşır, bu yüzden bükecek bir arka plana ihtiyaç duyar.',
        ),
      },
      h('Opening on a neck', 'Boyunla açılış'),
      {
        type: 'p',
        text: t(
          'Leave `over` out for Select\'s motion: the list swells out of the whole trigger, the neck between them stretches and snaps, and the items arrive one after another; closing plays it backwards. It flips when there is no room.',
          '`over` vermezsen Select\'in hareketi oynar: liste tetikleyicinin tamamından şişer, aralarındaki boyun esneyip kopar ve öğeler birer birer gelir; kapanış bunu tersine oynatır. Yer yoksa öbür tarafa döner.',
        ),
      },
      { type: 'demo', id: 'glass-dropdown-menu-stretch', title: t('A list that stretches out of its button', 'Butonundan esneyerek çıkan liste') },
      h('Out of a Button Group', 'Bir Button Group\'tan'),
      {
        type: 'p',
        text: t(
          'Wrap one group and the content in the menu, and put the trigger on one of the group\'s items with `asChild`. The whole group is then the anchor: the menu comes out of its body and takes its colour, white included. Wrap only the group that opens the menu.',
          'Tek bir grubu ve içeriği menüyle sar, tetikleyiciyi de `asChild` ile grubun öğelerinden birine koy. Böylece çapa grubun tamamı olur: menü onun gövdesinden çıkar ve rengini alır, beyaz dahil. Yalnızca menüyü açan grubu sar.',
        ),
      },
      {
        type: 'code',
        title: 'toolbar.tsx',
        code: `<GlassDropdownMenu over="center">
  <GlassButtonGroup>
    <GlassDropdownMenuTrigger asChild>
      <GlassButtonGroupItem aria-label="More" className="px-0"><Ellipsis /></GlassButtonGroupItem>
    </GlassDropdownMenuTrigger>
  </GlassButtonGroup>
  <GlassDropdownMenuContent>
    <GlassDropdownMenuItem>Mark as read</GlassDropdownMenuItem>
    <GlassDropdownMenuItem destructive>Delete</GlassDropdownMenuItem>
  </GlassDropdownMenuContent>
</GlassDropdownMenu>`,
      },
      { type: 'demo', id: 'glass-dropdown-menu-group', title: t('The three dots of a toolbar', 'Bir araç çubuğunun üç noktası') },
            { type: 'note', text: t('Speed: the preview above has a Default / Quick switch. Quick plays Emil Kowalski\'s timings; the default is the speed the glass was made with. Set it on one component with `tempo`, or for the whole page once with `setGlassTempo(\'quick\')`; the prop wins over the page. Nothing extra to install.', 'Hız: yukarıdaki önizlemede Varsayılan / Hızlı seçimi var. Hızlı, Emil Kowalski\'nin sürelerini oynar; varsayılan, camın yapıldığı hızdır. Tek bir bileşende `tempo` ile ya da bütün sayfa için bir kez `setGlassTempo(\'quick\')` ile ayarla; prop sayfadakini geçer. Ek bir kurulum gerekmez.') },
      h('API reference', 'API referansı'),
      {
        type: 'props',
        rows: [
          { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: t('On `GlassDropdownMenu`: `quick`: it opens in 250 ms and closes in 200 (Emil Kowalski\'s timings), the same motion played faster. Left out: the page\'s tempo (`setGlassTempo`), else `default`, the speed it was made with.', '`GlassDropdownMenu` üzerinde: `quick`: 250 ms\'de açılır, 200 ms\'de kapanır (Emil Kowalski\'nin süreleri); aynı hareket, daha hızlı oynar. Verilmezse sayfanın hızı (`setGlassTempo`), o da yoksa `default`, yapıldığı hız.') },
          { name: 'open / defaultOpen / onOpenChange', type: 'boolean / boolean / (open: boolean) => void', description: t('On `GlassDropdownMenu`: control the menu yourself, or let it keep its own state.', '`GlassDropdownMenu` üzerinde: menüyü kendin yönet ya da kendi durumunu tutsun.') },
          { name: 'over', type: "'center' | 'edge'", description: t('On `GlassDropdownMenu`: the button unfolds into the menu. `center`: the menu settles around it. `edge`: it grows from the button\'s own edge, away from it. Left out, the list swells out of the control on a neck.', '`GlassDropdownMenu` üzerinde: buton menüye dönüşür. `center`: menü çevresine oturur. `edge`: butonun kendi kenarından, ondan uzağa doğru büyür. Verilmezse liste kontrolden bir boyunla şişerek çıkar.') },
          { name: 'from', type: "'top' | 'bottom'", default: "'top'", description: t('On `GlassDropdownMenu`, with `over`: which way the menu comes into place. `top`: the button is thrown down and the menu comes down from above. `bottom`: the other way up.', '`GlassDropdownMenu` üzerinde, `over` ile: menünün yerine hangi yönden geldiği. `top`: buton aşağı savrulur, menü yukarıdan iner. `bottom`: tam tersi.') },
          { name: 'GlassDropdownMenuTrigger asChild', type: 'boolean', default: 'false', description: t('Put the trigger on its single child (a `GlassButtonGroupItem`) instead of a glass button of its own.', 'Tetikleyiciyi kendi cam butonu yerine tek çocuğuna (bir `GlassButtonGroupItem`) koyar.') },
          { name: 'GlassDropdownMenuContent side / align', type: "'top' | 'bottom' / 'start' | 'center' | 'end'", default: "'bottom' / 'center'", description: t('Where the list opens against the trigger: below and centred by default. It flips when there is no room.', 'Listenin tetikleyiciye göre nerede açıldığı: varsayılan olarak altta ve ortalı. Yer yoksa öbür tarafa döner.') },
          { name: 'GlassDropdownMenuContent sideOffset', type: 'number', default: '12', description: t('The gap between the control and the list, where the neck stretches. With `over="center"`, passing it places the menu yourself.', 'Kontrol ile liste arasındaki, boynun esnediği boşluk. `over="center"` ile verilirse menüyü kendin konumlandırırsın.') },
          { name: 'GlassDropdownMenuItem onSelect', type: '() => void', description: t('Runs when the item is pressed; the menu then closes (`closeOnSelect={false}` keeps it open).', 'Öğeye basılınca çalışır; ardından menü kapanır (`closeOnSelect={false}` açık tutar).') },
          { name: 'GlassDropdownMenuItem destructive', type: 'boolean', default: 'false', description: t('Paints the item red, for Delete.', 'Öğeyi kırmızıya boyar; Sil için.') },
          { name: 'GlassDropdownMenuItem disabled', type: 'boolean', default: 'false', description: t('Dimmed and skipped by the keyboard.', 'Soluk; klavye onu atlar.') },
          { name: 'GlassDropdownMenuSeparator', type: 'className', description: t('A hairline between items.', 'Öğeler arasında ince bir çizgi.') },
        ],
      },
      h('Accessibility', 'Erişilebilirlik'),
      {
        type: 'list',
        items: [
          t('A button with `aria-haspopup` that opens a `menu` of `menuitem`s (the WAI-ARIA menu button pattern).', '`menuitem` öğelerinden oluşan bir `menu` açan, `aria-haspopup` taşıyan bir buton (WAI-ARIA menü butonu kalıbı).'),
          t('Arrow keys, Home and End move through the items, typing a letter jumps to a match, Enter runs the item, Escape closes and returns focus to the trigger.', 'Ok tuşları, Home ve End öğeler arasında gezer; bir harf yazmak eşleşene atlar, Enter öğeyi çalıştırır, Escape kapatıp odağı tetikleyiciye döndürür.'),
          t('An icon-only trigger needs an `aria-label`.', 'Yalnız ikonlu tetikleyici `aria-label` ister.'),
          t('With reduced motion the list opens and closes at once. Without WebGL2 it is a plain frosted list.', 'Hareketi azalt açıksa liste anında açılıp kapanır. WebGL2 yoksa düz, buzlu bir listedir.'),
        ],
      },
    ],
  }
