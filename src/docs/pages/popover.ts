import { h, t, type DocPage } from '../types.ts'

export const popoverPage: DocPage = {
    slug: 'popover',
    tempo: true,
    group: 'components',
    title: t('Popover', 'Popover'),
    name: 'GlassPopover',
    description: t(
      'A small surface its button unfolds into, right where the button is: the button lets go of its label, its glass grows over it into the popover and settles, and closing folds it back.',
      'Butonun bulunduğu yerde yayılarak dönüştüğü küçük yüzey: buton etiketini bırakır, camı kendi üstünde büyüyüp popover\'a oturur; kapanış onu geri toplar.',
    ),
    verb: t('Unfold', 'Yayıl'),
    signature: t('The button unfolds into a small surface, right where it is.', 'Buton, bulunduğu yerde küçük bir yüzeye yayılır.'),
    hero: 'glass-popover-basic',
    blocks: [
      {
        type: 'when',
        use: [
          t('A little more about one control, or a few choices for it, without leaving the page: a reminder time, a colour, a short field.', 'Sayfadan ayrılmadan tek bir kontrol hakkında biraz daha fazlası ya da onun için birkaç seçenek: hatırlatma zamanı, renk, kısa bir alan.'),
          t('Content that belongs to the button and should come out of it and go back into it.', 'Butona ait olan, ondan çıkıp ona dönmesi gereken içerik.'),
        ],
        avoid: [
          t('A plain list of actions: use Dropdown Menu. Picking a value for a form: use Select.', 'Düz bir eylem listesi: Dropdown Menu kullan. Bir form için değer seçmek: Select kullan.'),
          t('A hint shown on hover: the button is hidden while the popover is out, so it must be pressed.', 'Üstüne gelince görünen bir ipucu: popover dışarıdayken buton gizlenir, bu yüzden basılması gerekir.'),
        ],
      },
      { type: 'install', item: 'popover' },
      {
        type: 'note',
        text: t(
          'The behaviour (the top layer, positioning, focus, Escape, the outside press, ARIA) comes from UI SDK, so Popover needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
          'Davranış (üst katman, konumlandırma, odak, Escape, dışarı basma, ARIA) UI SDK\'dan gelir; bu yüzden Popover `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API\'si hâlâ değişebilir.',
        ),
      },
      h('Usage', 'Kullanım'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@/components/liquid-glass/glass-popover'

<GlassPopover>
  <GlassPopoverTrigger>Remind me</GlassPopoverTrigger>
  <GlassPopoverContent>
    <GlassPopoverTitle>Remind me</GlassPopoverTitle>
    <GlassPopoverClose onClick={() => remind('hour')}>In an hour</GlassPopoverClose>
    <GlassPopoverClose onClick={() => remind('tomorrow')}>Tomorrow morning</GlassPopoverClose>
  </GlassPopoverContent>
</GlassPopover>`,
      },
      {
        type: 'p',
        text: t(
          'The popover settles around the button, the button in its middle (`over="edge"` grows it from the button\'s own edge instead, downwards unless `side` says otherwise). Around the button it stays where it is instead of flipping, so keep the button away from the top and bottom of the screen. Opening, the label goes and a surface comes out of the button, in its own frosted glass from the first frame; its own weight throws it a little way and it comes up into place from below (`from="top"` on `GlassPopover`: down from above), it lands a little past its size and settles, and its corners come last. The content is inside from the start, moves with the glass on both sides, and fades up and sharpens as the glass arrives. The press\'s light grows with it and reaches the content, and the shadow goes along. Closing is a calmer motion of its own: the content fades first, the surface slides back into the button and slows as it lands, and the button swells a little as it takes it while its label comes back letter by letter. A press on a Close part lights the surface where it lands, and that light goes into the button with it and fades there. While it is out the button is hidden, so it closes by a press outside, Escape or a Close part.',
          'Popover, buton ortasında kalacak şekilde çevresine oturur (`over="edge"` onu butonun kendi kenarından, `side` aksini söylemedikçe aşağı doğru büyütür). Çevresine oturduğunda yön değiştirmeden yerinde kalır; bu yüzden butonu ekranın üst ve alt kenarından uzak tut. Açılırken etiket kaybolur ve butondan, ilk kareden beri kendi buzlu camını taşıyan bir yüzey çıkar; kendi ağırlığı onu hafifçe savurur ve yerine aşağıdan çıkar (`GlassPopover` üzerinde `from="top"`: yukarıdan iner), boyunu biraz aşıp yerine oturur, köşeleri en son gelir. İçerik baştan beri içeridedir, camla iki yönde birlikte hareket eder ve cam yerine vardıkça belirip netleşir. Basışın ışığı onunla büyür ve içeriğe de ulaşır, gölge de onunla gider. Kapanış kendi başına, daha sakin bir harekettir: önce içerik solar, yüzey butona geri girer ve yaklaşırken yavaşlar, buton da onu alırken hafifçe şişer ve yazısı harf harf geri gelir. Bir Close parçasına basmak yüzeyi basılan yerden aydınlatır; bu ışık yüzeyle birlikte butona girer ve orada söner. Dışarıdayken buton gizlidir; bu yüzden dışarı basarak, Escape ile ya da bir Close parçasıyla kapanır.',
        ),
      },
      h('Your own surface', 'Kendi yüzeyin'),
      {
        type: 'p',
        text: t(
          'The motion is `GlassPopup`\'s second way out, and it is not tied to a popover. For a surface of your own, `useGlassPopup({ opening: \'morph\' })` turns any control into what it opens (a menu, say); the surface should lie over its control, so give its content a negative `sideOffset`, the control\'s height:',
          'Bu hareket `GlassPopup`\'ın ikinci açılışıdır ve yalnızca popover\'a bağlı değildir. Kendi yüzeyin için `useGlassPopup({ opening: \'morph\' })`, herhangi bir kontrolü açtığı şeye (örneğin bir menüye) dönüştürür; yüzey kontrolünün üstüne oturmalıdır, bu yüzden içeriğe kontrolün yüksekliği kadar negatif `sideOffset` ver:',
        ),
      },
      {
        type: 'code',
        title: 'menu.tsx',
        code: `import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from '@/components/liquid-glass'

const popup = useGlassPopup({ opening: 'morph' })

<MenuTrigger data-glass-host className="rounded-full px-5 h-12 bg-white/60 dark:bg-white/10">
  <GlassPopupAnchor popup={popup} />
  <span>Actions</span>
</MenuTrigger>
<MenuContent data-glass-popup data-glass-skip sideOffset={-48} className="rounded-3xl p-1.5">
  <GlassPopupSurface popup={popup} />
  <div data-glass-list>
    <MenuItem>Rename</MenuItem>
    <MenuItem>Duplicate</MenuItem>
  </div>
</MenuContent>`,
      },
      {
        type: 'list',
        items: [
          t('What rides the glass is the element marked `data-glass-list` (or `role="menu"` / `role="listbox"`) inside the content: wrap your content in one.', 'Camla birlikte taşınan şey, içeriğin içindeki `data-glass-list` (ya da `role="menu"` / `role="listbox"`) işaretli öğedir: içeriğini bir tanesine sar.'),
          t('The control keeps its place while the surface is out, with its label hidden: it is the surface now.', 'Yüzey dışarıdayken kontrol yerini korur, etiketi gizlenir: artık yüzeyin kendisidir.'),
          t('The surface takes its corners from the content\'s own `rounded-*` class.', 'Yüzey köşelerini içeriğin kendi `rounded-*` sınıfından alır.'),
        ],
      },
            { type: 'note', text: t('Speed: the preview above has a Default / Quick switch. Quick plays Emil Kowalski\'s timings; the default is the speed the glass was made with. Set it on one component with `tempo`, or for the whole page once with `setGlassTempo(\'quick\')`; the prop wins over the page. Nothing extra to install.', 'Hız: yukarıdaki önizlemede Varsayılan / Hızlı seçimi var. Hızlı, Emil Kowalski\'nin sürelerini oynar; varsayılan, camın yapıldığı hızdır. Tek bir bileşende `tempo` ile ya da bütün sayfa için bir kez `setGlassTempo(\'quick\')` ile ayarla; prop sayfadakini geçer. Ek bir kurulum gerekmez.') },
      h('API reference', 'API referansı'),
      {
        type: 'props',
        rows: [
          { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: t('On `GlassPopover`: `quick`: it opens in 250 ms and closes in 200 (Emil Kowalski\'s timings), the same motion played faster. Left out: the page\'s tempo (`setGlassTempo`), else `default`, the speed it was made with.', '`GlassPopover` üzerinde: `quick`: 250 ms\'de açılır, 200 ms\'de kapanır (Emil Kowalski\'nin süreleri); aynı hareket, daha hızlı oynar. Verilmezse sayfanın hızı (`setGlassTempo`), o da yoksa `default`, yapıldığı hız.') },
          { name: 'open / defaultOpen / onOpenChange', type: 'boolean / boolean / (open: boolean) => void', description: t('On `GlassPopover`: control the popover yourself, or let it keep its own state.', '`GlassPopover` üzerinde: popover\'ı kendin yönet ya da kendi durumunu tutsun.') },
          { name: 'modal', type: "boolean | 'trap-focus'", default: 'false', description: t('`false` leaves the page usable, and focus leaving the popover closes it; `true` makes the page inert.', '`false` sayfayı kullanılabilir bırakır, odak popover\'dan çıkınca kapanır; `true` sayfayı etkisiz kılar.') },
          { name: 'GlassPopoverTrigger className', type: 'string', description: t('Classes for the button: 3rem tall with Button\'s glass by default. Any height works: the popover follows it.', 'Buton için sınıflar: varsayılan olarak 3rem yüksekliğinde ve Button\'ın camını taşır. Her yükseklik olur: popover onu izler.') },
          { name: 'from', type: "'bottom' | 'top'", default: "'bottom'", description: t('On `GlassPopover`: which way the popover comes into place. `bottom`: the button is thrown up and the popover comes up from below. `top`: the button is thrown down and it comes down from above.', '`GlassPopover` üzerinde: popover\'ın yerine hangi yönden geldiği. `bottom`: buton yukarı savrulur, popover aşağıdan çıkar. `top`: buton aşağı savrulur, popover yukarıdan iner.') },
          { name: 'GlassPopoverContent over', type: "'center' | 'edge'", default: "'center'", description: t('Where it lies over the button: around it, the button in its middle, or from the button\'s own edge.', 'Butonun üstünde nereye oturduğu: buton ortasında kalacak şekilde çevresine ya da butonun kendi kenarından.') },
          { name: 'GlassPopoverContent side / align', type: "'top' | 'bottom' / 'start' | 'center' | 'end'", default: "'bottom' / 'center'", description: t('`side`, with `over="edge"`: which way it grows from the button (down or up); it flips when there is no room. `align`: how it lines up with the button.', '`side`, `over="edge"` ile: butondan hangi yöne büyüdüğü (aşağı ya da yukarı); yer yoksa ters döner. `align`: butonla nasıl hizalandığı.') },
          { name: 'GlassPopoverContent sideOffset', type: 'number', description: t('Place it yourself. Left out, the popover lies over the button as `over` says.', 'Yerini kendin belirle. Verilmezse popover, `over` ne diyorsa butonun üstüne öyle oturur.') },
          { name: 'GlassPopoverContent className', type: 'string', description: t('Classes for the popover: `w-72`, `rounded-[26px]`, `p-4` by default.', 'Popover için sınıflar: varsayılan olarak `w-72`, `rounded-[26px]`, `p-4`.') },
          { name: 'GlassPopoverTitle / GlassPopoverDescription', type: 'className', description: t('Name the popover and say what it is for.', 'Popover\'ı adlandırır ve ne için olduğunu söyler.') },
          { name: 'GlassPopoverClose variant', type: "'quiet' | 'solid'", default: "'quiet'", description: t('A soft button in the popover\'s own tone, or the main action. It closes the popover; `onClick` runs as it does.', 'Popover\'ın kendi tonunda yumuşak bir buton ya da ana eylem. Popover\'ı kapatır; `onClick` o sırada çalışır.') },
        ],
      },
      h('Accessibility', 'Erişilebilirlik'),
      {
        type: 'list',
        items: [
          t('A button with `aria-expanded` that opens a `dialog` named by its title.', 'Adını başlığından alan bir `dialog` açan, `aria-expanded` taşıyan bir buton.'),
          t('Focus moves into the popover as it opens. Escape, a press outside, focus leaving and every Close part close it, and focus returns to the button.', 'Açılırken odak popover\'a geçer. Escape, dışarı basma, odağın çıkması ve her Close parçası onu kapatır; odak butona döner.'),
          t('An icon-only button needs an `aria-label`.', 'Yalnız ikonlu buton `aria-label` ister.'),
          t('With reduced motion the popover opens and closes at once. Without WebGL2 it is a plain frosted panel.', 'Hareketi azalt açıksa popover anında açılıp kapanır. WebGL2 yoksa düz, buzlu bir paneldir.'),
        ],
      },
    ],
  }
