import { h, t, type DocPage } from '../types.ts'

export const buttonPage: DocPage = {
    slug: 'button',
    group: 'components',
    title: t('Button', 'Button'),
    name: 'GlassButton',
    description: t(
      'A button made of glass. Clear glass bends the page behind it; tinted glass takes your background colour.',
      'Camdan bir buton. Berrak cam arkasındaki sayfayı büker; renkli cam senin arka plan rengini alır.',
    ),
    verb: t('Press', 'Bas'),
    signature: t('Swells under the pointer, bends the page behind it.', 'İmleç altında şişer, arkasındaki sayfayı büker.'),
    hero: 'glass-button-clear',
    blocks: [
      {
        type: 'when',
        use: [
          t('One action: a call to action, a toolbar button, a link that looks like a button.', 'Tek bir eylem: harekete geçirici buton, araç çubuğu butonu, buton gibi görünen bir bağlantı.'),
          t('Clear glass over imagery or colour, where the bend shows.', 'Bükülmenin göründüğü görsel ya da renk üstünde berrak cam.'),
        ],
        avoid: [
          t('An async action whose result should show on the button: use GlassActionButton.', 'Sonucu butonda görünmesi gereken asenkron bir eylem: GlassActionButton kullan.'),
          t('Choosing between options: use GlassTabs.', 'Seçenekler arasında seçim: GlassTabs kullan.'),
          t('Every button of a dense form: keep the glass for the action that matters.', 'Yoğun bir formun her butonu: camı önemli olan eyleme sakla.'),
        ],
      },
      { type: 'install', item: 'button' },
      {
        type: 'note',
        text: t(
          'The button underneath is UI SDK\'s, so Button needs `@ui-sdk/core` and `@ui-sdk/react`. Return a Promise from `onClick` and the button stays pending until it settles: it ignores further presses and says so to screen readers. The install command adds both packages at the exact version this was built on: UI SDK is in beta and its API may still change.',
          'Alttaki buton UI SDK\'nın butonudur; bu yüzden Button `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. `onClick`\'ten bir Promise döndürürsen buton, o sonuçlanana kadar beklemede kalır: yeni basışları yok sayar ve bunu ekran okuyuculara bildirir. Kurulum komutu iki paketi, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API\'si hâlâ değişebilir.',
        ),
      },
      h('Usage', 'Kullanım'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassButton } from '@/components/liquid-glass'

<GlassButton>Get started</GlassButton>
<GlassButton material="tinted" className="bg-sky-500 text-white">Save</GlassButton>
<GlassButton asChild>
  <Link href="/docs">Read the docs</Link>
</GlassButton>`,
      },
      h('Examples', 'Örnekler'),
      { type: 'demo', id: 'glass-button-props', title: t('Every prop, side by side', 'Bütün prop\'lar yan yana') },
      {
        type: 'p',
        text: t(
          'One row per prop, its values next to each other: `material` (clear glass and three colours of tinted glass), `tint` in five steps from 0 to 1 over flat colour, the four of `size`, `icon` with `iconPosition`, and `pull`. The buttons of a row sit 10 px apart: hold one and pull it towards its neighbour, and the two melt into one body.',
          'Her prop için bir satır, değerleri yan yana: `material` (berrak cam ve üç renkte renkli cam), düz renk üstünde 0\'dan 1\'e beş adımda `tint`, dört `size`, `iconPosition` ile `icon` ve `pull`. Bir satırdaki butonlar arasında 10 px var: birini basılı tutup komşusuna doğru çek, ikisi tek gövdede kaynaşır.',
        ),
      },
      { type: 'demo', id: 'glass-button-tinted', title: t('Tinted colours and sizes', 'Renkli cam ve boyutlar') },
      {
        type: 'p',
        text: t(
          'Colour tinted glass with a normal class such as `bg-sky-500`; the glass paints itself in that colour and adds light and shadow. A `border-*` class becomes the glass rim.',
          'Renkli camı `bg-sky-500` gibi sıradan bir sınıfla boya; cam kendini o renge boyar, ışık ve gölge ekler. Bir `border-*` sınıfı camın kenarı olur.',
        ),
      },
      { type: 'demo', id: 'glass-button-link', title: t('As a link (asChild)', 'Bağlantı olarak (asChild)') },
      {
        type: 'p',
        text: t(
          'With `asChild` the glass goes on your single child element instead of a `<button>`: an `<a>`, a Next.js `<Link>`, a TanStack Router `<Link>`. Your element keeps its own props and navigation.',
          '`asChild` ile cam, `<button>` yerine tek çocuk öğene gelir: bir `<a>`, Next.js `<Link>`, TanStack Router `<Link>`. Öğen kendi prop\'larını ve gezinmesini korur.',
        ),
      },
      { type: 'demo', id: 'glass-button-scrim', title: t('Over colour with a scrim', 'Örtülü renkler üstünde') },
      {
        type: 'p',
        text: t(
          'Clear glass repaints what lies behind it: background colours, gradients and images, `<img>` and `<video>` the way the page crops them (`object-fit`), text, inline SVG icons and backdrop blur, in their stacking order. Shadows, `::before`/`::after` and conic gradients are not painted.',
          'Berrak cam arkasında kalanı yeniden boyar: arka plan renkleri, gradyanlar ve görseller, sayfanın kırptığı haliyle `<img>` ve `<video>` (`object-fit`), yazı, satır içi SVG ikonlar ve arka plan bulanıklığı; hepsi kendi yığın sırasıyla. Gölgeler, `::before`/`::after` ve konik gradyanlar boyanmaz.',
        ),
      },
      {
        type: 'note',
        text: t(
          'An image from another origin must be served with CORS headers (image CDNs usually send them): the glass requests it again with CORS, and leaves it out if the server refuses.',
          'Başka bir kaynaktan gelen görsel CORS başlıklarıyla sunulmalıdır (görsel CDN\'leri çoğunlukla gönderir): cam görseli CORS ile yeniden ister, sunucu izin vermezse onu dışarıda bırakır.',
        ),
      },
      { type: 'demo', id: 'glass-button-corners', title: t('Square corners', 'Köşeli') },
      {
        type: 'p',
        text: t(
          'The glass takes the corners of the element it sits on. Add a `rounded-*` class and the lens, its rim and its shadow follow; the bend stays as deep as on a pill.',
          'Cam, üstünde durduğu öğenin köşelerini alır. Bir `rounded-*` sınıfı ekle; mercek, kenarı ve gölgesi onu izler, bükülme haptaki kadar derin kalır.',
        ),
      },
      { type: 'demo', id: 'glass-button-pull', title: t('Hold and drag (pull)', 'Basılı tutup çek (pull)') },
      {
        type: 'p',
        text: t(
          'A pointer that holds the button and drags away pulls it after itself. The button follows a little way through a rubber band (10 px at most on a wide button), stretches along the pull and thins across it, and swings back like gel when you let go. A button up to 72 px follows from the point it was pressed at; a wider one moves only once the pointer is past its edge. On by default (`pull={false}` keeps the button in its place), and still under reduced motion. Let go outside the button and nothing is clicked, as with any button.',
          'Butonu basılı tutup uzağa sürükleyen imleç onu peşinden çeker. Buton bir lastik bantla biraz gelir (geniş butonda en çok 10 px), çekiş yönünde uzar, karşı yönde incelir; bırakınca jöle gibi yerine yaylanır. 72 px\'e kadar olan buton basıldığı noktadan itibaren imleci izler; daha geniş olan, imleç kenarını geçince kıpırdar. Varsayılan olarak açıktır (`pull={false}` butonu yerinde tutar); azaltılmış harekette buton yerinde durur. Butonun dışında bırakırsan, her butonda olduğu gibi tıklama gerçekleşmez.',
        ),
      },
      {
        type: 'p',
        text: t(
          'Two buttons that come near each other melt into one body, as two drops of liquid do: pull the round button towards the wide one above. Within reach the sides that face each other lean out, nearer still a bridge forms, and it thins and lets go as they part. They begin to melt once the gap between them is under 6 px, and join under half of that (`COHESION` in `engine.ts`). Joined, hold one and part of its light runs on into the other. Every button of the kit does it, Action Button and Button Group included; a card, a menu or a lens never melts.',
          'Birbirine yaklaşan iki buton, iki damla sıvı gibi tek gövdede kaynaşır: yukarıdaki yuvarlak butonu geniş olana doğru çek. Erime girince birbirine bakan kenarlar dışa doğru uzanır, daha da yaklaşınca aralarında bir köprü oluşur, ayrılırken köprü incelip kopar. Aradaki boşluk 6 px\'in altına inince kaynaşmaya başlarlar, bunun yarısının altında birleşirler (`engine.ts` içinde `COHESION`). Birleşince birini basılı tut, ışığının bir kısmı ötekine de akar. Kitin her butonu bunu yapar, Action Button ve Button Group da; kart, menü ya da mercek asla kaynaşmaz.',
        ),
      },
            { type: 'note', text: t('Speed: the kit has two, Default and Quick. Quick plays Emil Kowalski\'s timings; the default is the speed the glass was made with. Set it on one component with `tempo`, or for the whole page once with `setGlassTempo(\'quick\')`; the prop wins over the page. Nothing extra to install.', 'Hız: kitin iki hızı var, Varsayılan ve Hızlı. Hızlı, Emil Kowalski\'nin sürelerini oynar; varsayılan, camın yapıldığı hızdır. Tek bir bileşende `tempo` ile ya da bütün sayfa için bir kez `setGlassTempo(\'quick\')` ile ayarla; prop sayfadakini geçer. Ek bir kurulum gerekmez.') },
      h('API reference', 'API referansı'),
      {
        type: 'props',
        rows: [
          { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: t('On `GlassButton`: `quick`: the label changes in 250 ms instead of about 400 (Emil Kowalski\'s timings). Left out: the page\'s tempo (`setGlassTempo`), else `default`, the speed it was made with.', '`GlassButton` üzerinde: `quick`: etiket yaklaşık 400 ms yerine 250 ms\'de değişir (Emil Kowalski\'nin süreleri). Verilmezse sayfanın hızı (`setGlassTempo`), o da yoksa `default`, yapıldığı hız.') },
          { name: 'material', type: "'clear' | 'tinted'", default: "'clear'", description: t('Clear bends the page; tinted uses the background colour.', 'Clear sayfayı büker; tinted arka plan rengini kullanır.') },
          { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: t('Height 32, 40, 48 or 64 px.', 'Yükseklik 32, 40, 48 ya da 64 px.') },
          { name: 'icon', type: 'ReactNode', description: t('An icon element (e.g. a Hugeicons icon).', 'Bir ikon öğesi (ör. Hugeicons ikonu).') },
          { name: 'iconPosition', type: "'start' | 'end'", default: "'end'", description: t('Which side the icon sits on.', 'İkonun hangi tarafta durduğu.') },
          { name: 'tint', type: 'number', default: '0.6', description: t('Clear glass only: how much tint covers the backdrop (0–1).', 'Yalnız clear: renk tonunun arkayı ne kadar örttüğü (0–1).') },
          { name: 'asChild', type: 'boolean', default: 'false', description: t('Put the glass on the single child element instead of a `<button>`.', 'Camı `<button>` yerine tek çocuk öğeye koy.') },
          { name: 'pull', type: 'boolean', default: 'true', description: t('Hold and drag: the button follows the pointer a little way, stretches along the pull and swings back when let go.', 'Basılı tutup sürükle: buton imlecin peşinden biraz gelir, çekiş yönünde uzar, bırakınca yerine yaylanır.') },
          { name: '…rest', type: 'button attributes', description: t('Passed to the button: `onClick`, `disabled`, `type`, and UI SDK\'s `pendingAnnouncement` and `focusableWhenDisabled`.', 'Butona aktarılır: `onClick`, `disabled`, `type` ve UI SDK\'nın `pendingAnnouncement` ile `focusableWhenDisabled` prop\'ları.') },
        ],
      },
      h('Accessibility', 'Erişilebilirlik'),
      {
        type: 'list',
        items: [
          t('A real `<button>` (or your own element with `asChild`): focus, Enter and Space work as usual.', 'Gerçek bir `<button>` (ya da `asChild` ile kendi öğen): odak, Enter ve Space her zamanki gibi çalışır.'),
          t('The glass canvas is `aria-hidden`; only your label is announced.', 'Cam tuvali `aria-hidden`; yalnız senin etiketin okunur.'),
          t('Icon-only buttons need an `aria-label`.', 'Yalnız ikonlu butonlar `aria-label` ister.'),
        ],
      },
    ],
  }
