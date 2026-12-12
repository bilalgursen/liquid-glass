import { h, t, type DocPage } from '../types.ts'

export const dialogPage: DocPage = {
    slug: 'dialog',
    group: 'components',
    title: t('Dialog', 'Dialog'),
    name: 'GlassDialog',
    description: t(
      'A pane of glass that rises over the whole page: the page dims and waits, the pane comes up in the middle of the screen in Card\'s frosted glass, a little past its size, then settled, and keeps the focus until it is closed.',
      'Bütün sayfanın üstüne yükselen bir cam pano: sayfa kararıp bekler, pano ekranın ortasında Card\'ın buzlu camıyla yükselir, boyunu biraz aşıp yerine oturur ve kapanana kadar odağı kendinde tutar.',
    ),
    verb: t('Rise', 'Yüksel'),
    signature: t('A pane of glass rises over the whole page, which dims and waits behind it.', 'Bir cam pano bütün sayfanın üstüne yükselir; sayfa kararır ve arkasında bekler.'),
    hero: 'glass-dialog-basic',
    blocks: [
      {
        type: 'when',
        use: [
          t('A task the rest of the page should wait for: renaming something, a short form, a choice that needs a sentence of context.', 'Sayfanın geri kalanının beklemesi gereken bir iş: bir şeyi yeniden adlandırmak, kısa bir form, bir cümlelik açıklama isteyen bir seçim.'),
          t('Something that can be opened from anywhere: a menu item, a keyboard shortcut, your own code. It belongs to the page, not to one button.', 'Her yerden açılabilen bir şey: bir menü öğesi, bir klavye kısayolu, kendi kodun. Tek bir butona değil, sayfaya aittir.'),
        ],
        avoid: [
          t('A little more about one control: use Popover, which comes out of its button and leaves the page usable.', 'Tek bir kontrol hakkında biraz daha fazlası: butonundan çıkan ve sayfayı kullanılabilir bırakan Popover kullan.'),
          t('A list of actions: use Menu or Dropdown Menu. Picking a value: use Select.', 'Bir eylem listesi: Menu ya da Dropdown Menu kullan. Bir değer seçmek: Select kullan.'),
          t('News that asks nothing of the visitor (saved, copied): do not take the page away for it.', 'Ziyaretçiden bir şey istemeyen haberler (kaydedildi, kopyalandı): bunun için sayfayı elinden alma.'),
          t('Asking before something common that can be undone (moving a file to the trash), or anything as the page loads: ask only before what cannot be taken back.', 'Sık yapılan ve geri alınabilen bir şeyden (bir dosyayı çöpe taşımak) ya da sayfa yüklenirken bir şeyden önce sormak: yalnızca geri alınamayacak olandan önce sor.'),
        ],
      },
      { type: 'install', item: 'dialog' },
      {
        type: 'note',
        text: t(
          'The behaviour (the top layer, the inert page, the focus trap, Escape, the outside press, forms, ARIA) comes from UI SDK, so Dialog needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
          'Davranış (üst katman, etkisiz sayfa, odak tuzağı, Escape, dışarı basma, formlar, ARIA) UI SDK\'dan gelir; bu yüzden Dialog `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API\'si hâlâ değişebilir.',
        ),
      },
      h('Usage', 'Kullanım'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@/components/liquid-glass/glass-dialog'

<GlassDialog>
  <GlassDialogTrigger>Archive</GlassDialogTrigger>
  <GlassDialogContent>
    <GlassDialogTitle>Archive this board?</GlassDialogTitle>
    <GlassDialogDescription>It leaves the sidebar. You can bring it back from Settings.</GlassDialogDescription>
    <GlassDialogFooter>
      <GlassDialogClose>Cancel</GlassDialogClose>
      <GlassDialogClose variant="solid" onClick={archive}>Archive</GlassDialogClose>
    </GlassDialogFooter>
  </GlassDialogContent>
</GlassDialog>`,
      },
      {
        type: 'p',
        text: t(
          'The page dims and stops answering, and the pane comes up in the middle of the screen: it fades up as it grows from a little under its size, lands a little past it and settles. It wears the glass of every surface that opens over the page (a Popover, a Menu, the list of a Select), tuned so that what is on the pane reads over a page of text: a 60% tint (white, or black on a dark page), a 10 px frost in place of Card\'s 3, and a rim that bends the page it covers, close to the edge. It takes Card\'s `tint`, `blur` and `optics`, and its text follows the tone of the glass. It only fades and grows about its own middle and never slides, so the page the glass shows is the page behind it at every moment. Closing is quicker than opening: the pane sinks a little and goes, and the dim lifts with it. A press on a Close part lights the pane where it lands. The trigger is a GlassButton and takes its props (`material`, `size`, `icon`); `asChild` puts it on an element of your own.',
          'Sayfa kararır ve yanıt vermeyi bırakır, pano ekranın ortasında yükselir: boyunun biraz altından büyürken belirir, boyunu biraz aşar ve yerine oturur. Camı, sayfanın üstüne açılan her yüzeyin (Popover, Menu, Select\'in listesi) camıdır; panonun üstündeki yazı, yazı dolu bir sayfanın üstünde de okunsun diye ayarlandı: %60 ton (beyaz, koyu sayfada siyah), Card\'ın 3 px\'i yerine 10 px buz ve kapladığı sayfayı kenarın hemen yanında büken bir kenar. Card\'ın `tint`, `blur` ve `optics` değerlerini alır, yazısı da camın tonunu izler. Yalnızca belirir ve kendi ortası etrafında büyür, hiç kaymaz; böylece camın gösterdiği sayfa her an arkasındaki sayfadır. Kapanış açılıştan hızlıdır: pano biraz çöküp gider, karartı da onunla kalkar. Bir Close parçasına basmak panoyu basılan yerden aydınlatır. Tetikleyici bir GlassButton\'dır ve onun özelliklerini alır (`material`, `size`, `icon`); `asChild` onu kendi öğene koyar.',
        ),
      },
      h('Inside the pane', 'Panonun içi'),
      {
        type: 'p',
        text: t(
          'The pane is laid out as Apple lays out an alert in its Human Interface Guidelines. The title and the message lead, 22 px in from the edge; the buttons sit closer to it, 14 px, as capsules a finger can find (48 px). One or two buttons share the row in one width, the main action trailing; three, or two whose words do not fit side by side, stack, the main action on top and Cancel at the bottom. Write them in the order of a row, Cancel first: the footer turns them over when it stacks (`stack` stacks them always). The pane\'s corners are the buttons\' corners grown by the space around them (14 + 24 = 38 px), so the two curves run together. An alert is narrower than a dialog: 20rem, the width of an alert on a phone, where a dialog keeps 28rem for a form. `GlassDialogIcon` puts an icon over the title, as a Mac shows the app\'s icon in an alert. The main action is Apple\'s blue and a destructive answer Apple\'s red, each with its dark-mode value. Command-Period closes the pane, as Escape does.',
          'Pano, Apple\'ın İnsan Arayüzü Yönergeleri\'nde bir uyarıyı dizdiği gibi dizilir. Başlık ve mesaj önde gelir, kenardan 22 px içeride; butonlar kenara daha yakındır, 14 px, parmağın bulabileceği kapsüller olarak (48 px). Bir ya da iki buton satırı eşit genişlikte paylaşır, ana eylem sonda; üç buton ya da sözcükleri yan yana sığmayan iki buton alt alta dizilir, ana eylem en üstte, Cancel en altta. Onları bir satırın sırasıyla yaz, önce Cancel: alt alta dizerken footer sırayı kendisi çevirir (`stack` onları her zaman alt alta dizer). Panonun köşeleri, butonların köşelerinin çevrelerindeki boşluk kadar büyümüş hâlidir (14 + 24 = 38 px); böylece iki eğri birlikte akar. Uyarı, dialog\'dan dardır: telefondaki bir uyarının genişliği olan 20rem; dialog ise bir form için 28rem\'i korur. `GlassDialogIcon` başlığın üstüne bir ikon koyar; Mac\'in bir uyarıda uygulamanın ikonunu gösterdiği gibi. Ana eylem Apple\'ın mavisi, yok eden yanıt Apple\'ın kırmızısıdır; her biri koyu temadaki değeriyle. Command-Nokta, Escape gibi panoyu kapatır.',
        ),
      },
      {
        type: 'list',
        items: [
          t('The title says what happened, in two lines at most, never just "Error". A whole sentence ends in its mark ("Empty the trash?"); a fragment takes a capital on each word and no mark ("Rename Board").', 'Başlık ne olduğunu söyler, en fazla iki satırda; asla yalnızca "Hata" değil. Tam bir cümle kendi işaretiyle biter ("Çöp boşaltılsın mı?"); bir parça cümle (İngilizcede her sözcüğü büyük harfle) işaretsiz yazılır ("Panoyu Yeniden Adlandır").'),
          t('The message is there only when it adds something: short, in whole sentences. It does not explain the buttons; their words should.', 'Mesaj yalnızca bir şey kattığında vardır: kısa, tam cümlelerle. Butonları açıklamaz; bunu onların sözcükleri yapmalı.'),
          t('Three answers at most, each a verb or two for what it does ("Empty Trash", "Save"), never "Yes" or "No", and "OK" only when the pane only informs. The way out is always called "Cancel", and it is never the main action.', 'En fazla üç yanıt; her biri ne yaptığını söyleyen bir ya da iki sözcüklük bir fiil ("Çöpü Boşalt", "Kaydet"), asla "Evet" ya da "Hayır"; "Tamam" yalnızca pano sadece bilgi veriyorsa. Çıkış her zaman "Cancel" (İptal) adını taşır ve asla ana eylem olmaz.'),
          t('`variant="destructive"` is for an answer that destroys what the visitor did not set out to destroy ("Don\'t Save" when they only closed a draft). When they chose it (Empty Trash), the answer that confirms it is the main action, `solid`, and Cancel is always there beside a destructive one.', '`variant="destructive"`, ziyaretçinin yok etmeye niyetlenmediği bir şeyi yok eden yanıt içindir (yalnızca bir taslağı kapattığında "Kaydetme"). Bunu kendisi seçtiyse (Çöpü Boşalt), onu onaylayan yanıt ana eylemdir, `solid`; yok eden bir yanıtın yanında da her zaman bir Cancel bulunur.'),
          t('An alert that comes back every time can offer to stop asking: a checkbox ("Don\'t ask again") above the buttons.', 'Her seferinde yeniden çıkan bir uyarı sormayı bırakmayı önerebilir: butonların üstünde bir onay kutusu ("Bir daha sorma").'),
        ],
      },
      { type: 'demo', id: 'glass-dialog-stack', title: t('Three answers, stacked', 'Alt alta üç yanıt') },
      h('Forms', 'Formlar'),
      {
        type: 'p',
        text: t(
          'Put a `<form method="dialog">` in the pane and give the main action `type="submit"`: the form closes the dialog when it is submitted, and only once it is valid, so Enter in a field saves. The submit button\'s `value` comes back as `details.returnValue` in `onOpenChange`. Focus starts in the first field with its text selected; `initialFocus` on the content picks another place. The example at the top of the page is such a form.',
          'Panoya bir `<form method="dialog">` koy ve ana eyleme `type="submit"` ver: form gönderilince, ancak geçerliyse, dialog\'u kapatır; böylece bir alanda Enter kaydeder. Gönder butonunun `value` değeri `onOpenChange` içinde `details.returnValue` olarak döner. Odak ilk alanda, metni seçili olarak başlar; içerikteki `initialFocus` başka bir yer seçer. Sayfanın başındaki örnek böyle bir formdur.',
        ),
      },
      {
        type: 'code',
        title: 'rename.tsx',
        code: `<GlassDialogContent>
  <GlassDialogTitle>Rename Board</GlassDialogTitle>
  <form method="dialog" onSubmit={(event) => rename(new FormData(event.currentTarget))}>
    <input name="name" required defaultValue={name} />
    <GlassDialogFooter>
      <GlassDialogClose>Cancel</GlassDialogClose>
      <GlassDialogClose type="submit" variant="solid">Save</GlassDialogClose>
    </GlassDialogFooter>
  </form>
</GlassDialogContent>`,
      },
      h('Opening it yourself', 'Kendin açmak'),
      {
        type: 'p',
        text: t(
          'A dialog does not need a trigger. Control it with `open` and `onOpenChange`, or create a controller and open it from anywhere: a menu item, a row of a table, your own code. `controller.open()` returns a Promise that resolves when the dialog closes, with the reason and the `returnValue`. Focus goes back to wherever it was before the dialog opened.',
          'Dialog bir tetikleyiciye ihtiyaç duymaz. Onu `open` ve `onOpenChange` ile yönet ya da bir controller oluşturup her yerden aç: bir menü öğesinden, bir tablo satırından, kendi kodundan. `controller.open()`, dialog kapandığında nedeni ve `returnValue` değeriyle çözülen bir Promise döndürür. Odak, dialog açılmadan önce neredeyse oraya döner.',
        ),
      },
      {
        type: 'code',
        title: 'from-a-menu.tsx',
        code: `import { createDialogController, GlassDialog, GlassDialogContent } from '@/components/liquid-glass/glass-dialog'

const [rename] = useState(() => createDialogController())

<GlassMenu>
  <GlassMenuTrigger aria-label="More" className="w-12 px-0"><Ellipsis /></GlassMenuTrigger>
  <GlassMenuContent>
    <GlassMenuItem onSelect={() => rename.open()}>Rename…</GlassMenuItem>
  </GlassMenuContent>
</GlassMenu>

<GlassDialog controller={rename}>
  <GlassDialogContent>…</GlassDialogContent>
</GlassDialog>`,
      },
      h('A question that must be answered', 'Yanıtlanması gereken bir soru'),
      {
        type: 'p',
        text: t(
          '`alert` on `GlassDialog` makes it an alert dialog, for a question the visitor has to answer before anything happens: deleting something, leaving unsaved work. It is the same pane in the same glass. What changes is how it is left: a press outside does not close it, focus starts on the first Close part, so put the answer that loses nothing first, and screen readers hear it as an `alertdialog`. Escape still closes it, as that first answer would. `variant="destructive"` writes the Close part that destroys something in red.',
          '`GlassDialog` üzerindeki `alert` onu bir uyarı dialog\'una çevirir: bir şey olmadan önce ziyaretçinin yanıtlaması gereken bir soru için; bir şeyi silmek, kaydedilmemiş işi bırakmak. Aynı pano, aynı cam. Değişen, ondan nasıl çıkıldığıdır: dışarı basmak onu kapatmaz, odak ilk Close parçasında başlar (bu yüzden hiçbir şey kaybettirmeyen yanıtı başa koy) ve ekran okuyucular onu `alertdialog` olarak duyar. Escape onu yine kapatır; o ilk yanıtın yapacağı gibi. `variant="destructive"` bir şeyi yok eden Close parçasını kırmızıyla yazar.',
        ),
      },
      { type: 'demo', id: 'glass-dialog-alert', title: t('Empty the trash?', 'Çöp boşaltılsın mı?') },
      {
        type: 'p',
        text: t(
          'To ask from code, create the question once with `createConfirm()`, give its `controller` to the dialog and `value="confirm"` to the Close part that agrees. Calling it opens the dialog and returns a Promise of the answer: `true` for that part, `false` for every other way out. Questions asked while one is open wait their turn.',
          'Soruyu koddan sormak için onu `createConfirm()` ile bir kez oluştur, `controller` değerini dialog\'a, `value="confirm"` değerini de onaylayan Close parçasına ver. Onu çağırmak dialog\'u açar ve yanıtın Promise\'ini döndürür: o parça için `true`, diğer bütün çıkışlar için `false`. Biri açıkken sorulan sorular sırasını bekler.',
        ),
      },
      {
        type: 'code',
        title: 'delete.tsx',
        code: `import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'

const [ask] = useState(() => createConfirm())

async function remove() {
  if (await ask()) await deleteBoard()
}

<GlassDialog alert controller={ask.controller}>
  <GlassDialogContent>
    <GlassDialogTitle>Delete this board?</GlassDialogTitle>
    <GlassDialogFooter>
      <GlassDialogClose>Cancel</GlassDialogClose>
      <GlassDialogClose variant="destructive" value="confirm">Delete</GlassDialogClose>
    </GlassDialogFooter>
  </GlassDialogContent>
</GlassDialog>`,
      },
      h('Inside a frame', 'Bir çerçevenin içinde'),
      {
        type: 'p',
        text: t(
          '`inline` on `GlassDialogContent` keeps the pane and its dim inside the positioned box around the dialog instead of over the page: an app preview, a panel, a card. Pair it with `modal="trap-focus"`, which keeps Tab inside the pane and leaves the page around the frame usable.',
          '`GlassDialogContent` üzerindeki `inline`, panoyu ve karartısını sayfanın üstü yerine dialog\'u saran konumlandırılmış kutunun içinde tutar: bir uygulama önizlemesi, bir panel, bir kart. Onu `modal="trap-focus"` ile birlikte kullan; Tab panonun içinde kalır, çerçevenin dışındaki sayfa kullanılabilir olur.',
        ),
      },
      { type: 'demo', id: 'glass-dialog-inline', title: t('An album in its own frame', 'Kendi çerçevesinde bir albüm') },
      h('Long content', 'Uzun içerik'),
      {
        type: 'p',
        text: t(
          'The pane is never a scroll box itself: the glass is drawn a little past its edge, and a scroll box would cut it. It is a column no taller than the screen, so give the part that should scroll `min-h-0 overflow-y-auto` and keep the title and the actions outside it.',
          'Pano hiçbir zaman kendisi kaydırılan bir kutu değildir: cam kenarının biraz dışına çizilir ve kaydırma kutusu onu keserdi. Pano ekrandan uzun olmayan bir sütundur; bu yüzden kayması gereken bölüme `min-h-0 overflow-y-auto` ver, başlığı ve eylemleri onun dışında tut.',
        ),
      },
      h('API reference', 'API referansı'),
      {
        type: 'props',
        rows: [
          { name: 'open / defaultOpen / onOpenChange', type: 'boolean / boolean / (open: boolean, details) => void', description: t('On `GlassDialog`: control the dialog yourself, or let it keep its own state. `details.reason` says why it changed and `details.returnValue` what closed it.', '`GlassDialog` üzerinde: dialog\'u kendin yönet ya da kendi durumunu tutsun. `details.reason` neden değiştiğini, `details.returnValue` onu neyin kapattığını söyler.') },
          { name: 'alert', type: 'boolean', default: 'false', description: t('An alert dialog: always modal, a press outside does not close it, focus starts on the first Close part, and its role is `alertdialog`. Its controller comes from `createAlertDialogController()` or `createConfirm()`.', 'Bir uyarı dialog\'u: her zaman kiplidir, dışarı basmak onu kapatmaz, odak ilk Close parçasında başlar ve rolü `alertdialog` olur. Controller\'ı `createAlertDialogController()` ya da `createConfirm()` ile gelir.') },
          { name: 'modal', type: "boolean | 'trap-focus'", default: 'true', description: t('`true`: the page is inert and does not scroll. `trap-focus`: Tab stays in the pane, the page still scrolls and takes presses. `false`: a pane beside the page, with no dim.', '`true`: sayfa etkisizdir ve kaymaz. `trap-focus`: Tab panoda kalır, sayfa kaymaya ve basışları almaya devam eder. `false`: sayfanın yanında duran, karartısız bir pano.') },
          { name: 'dismissible', type: 'boolean', default: 'true', description: t('Whether Escape and a press outside close it. `false` while a form has unsaved changes; `onDismissAttempt` then tells you someone tried.', 'Escape ve dışarı basmanın onu kapatıp kapatmadığı. Formda kaydedilmemiş değişiklik varken `false`; o zaman `onDismissAttempt` birinin denediğini bildirir.') },
          { name: 'controller', type: 'DialogController', description: t('From `createDialogController()`: opens and closes the dialog from anywhere, and connects triggers outside it.', '`createDialogController()` ile oluşturulur: dialog\'u her yerden açıp kapatır ve dışındaki tetikleyicileri ona bağlar.') },
          { name: 'GlassDialogTrigger material / size / icon / iconPosition / tint / pull', type: 'GlassButton props', description: t('The trigger is a GlassButton: clear glass, `md`, by default.', 'Tetikleyici bir GlassButton\'dır: varsayılan olarak berrak cam, `md`.') },
          { name: 'GlassDialogTrigger asChild', type: 'boolean', default: 'false', description: t('Put the trigger on its single child (your own button, a `GlassButtonGroupItem`) instead of a GlassButton.', 'Tetikleyiciyi bir GlassButton yerine tek çocuğuna (kendi butonun, bir `GlassButtonGroupItem`) koyar.') },
          { name: 'GlassDialogTrigger shortcut', type: 'string', description: t('Keys that open it, as `mod+k` (Command on Apple platforms, Control elsewhere).', 'Onu açan tuşlar, `mod+k` biçiminde (Apple platformlarında Command, diğerlerinde Control).') },
          { name: 'GlassDialogContent dim', type: 'number', default: '0.3', description: t('How dark the page goes behind the pane, 0–1. `0` leaves it as it is.', 'Panonun arkasında sayfanın ne kadar karardığı, 0–1. `0` onu olduğu gibi bırakır.') },
          { name: 'GlassDialogContent tint / blur / optics', type: 'number / number / GlassOptics', default: '0.6 / 10.25', description: t('The pane\'s glass, as on Card: how much tint covers the page, how much it is frosted (px), and the fine-tuning.', 'Panonun camı, Card\'daki gibi: rengin sayfayı ne kadar örttüğü, ne kadar buzlandığı (px) ve ince ayarlar.') },
          { name: 'GlassDialogContent inline', type: 'boolean', default: 'false', description: t('Keep the pane and its dim inside the positioned box around the dialog instead of over the page.', 'Panoyu ve karartısını sayfanın üstü yerine dialog\'u saran konumlandırılmış kutunun içinde tutar.') },
          { name: 'GlassDialogContent initialFocus / finalFocus', type: 'string | Element | () => Element', description: t('Where focus goes as it opens (default: the first focusable element) and after it closes (default: where it was).', 'Açılırken odağın gittiği yer (varsayılan: odaklanabilir ilk öğe) ve kapandıktan sonra gittiği yer (varsayılan: önceden neredeyse).') },
          { name: 'GlassDialogContent className', type: 'string', description: t('Classes for the pane: `w-[min(28rem,calc(100%-2rem))]` (`20rem` for an alert), `rounded-[38px]`, `px-[22px] pt-[23px] pb-3.5`, `gap-4` by default.', 'Pano için sınıflar: varsayılan olarak `w-[min(28rem,calc(100%-2rem))]` (uyarıda `20rem`), `rounded-[38px]`, `px-[22px] pt-[23px] pb-3.5`, `gap-4`.') },
          { name: 'GlassDialogIcon', type: 'className', description: t('An icon over the title, at its leading edge: your app\'s mark or a symbol of what the pane is about.', 'Başlığın üstünde, baş kenarında bir ikon: uygulamanın işareti ya da panonun konusunun bir simgesi.') },
          { name: 'GlassDialogTitle / GlassDialogDescription', type: 'className', description: t('Name the dialog and say what it is for.', 'Dialog\'u adlandırır ve ne için olduğunu söyler.') },
          { name: 'GlassDialogFooter stack', type: 'boolean', description: t('The answers, written Cancel first. One or two share the row in one width; three, or two that do not fit, stack with the main action on top. `true` stacks them always, `false` keeps three in a row.', 'Yanıtlar, önce Cancel yazılır. Bir ya da iki tanesi satırı eşit genişlikte paylaşır; üç tanesi ya da sığmayan iki tanesi ana eylem en üstte olacak biçimde alt alta dizilir. `true` her zaman alt alta dizer, `false` üçünü bir satırda tutar.') },
          { name: 'GlassDialogClose variant', type: "'quiet' | 'solid' | 'destructive'", default: "'quiet'", description: t('A soft button in the pane\'s own tone (Cancel and every other answer), the main action in Apple\'s blue (systemBlue), or Apple\'s red (systemRed) in words on the soft button for an answer that destroys what the visitor did not set out to destroy. It closes the dialog; `onClick` runs as it does.', 'Panonun kendi tonunda yumuşak bir buton (Cancel ve diğer bütün yanıtlar), Apple\'ın mavisiyle (systemBlue) ana eylem ya da ziyaretçinin yok etmeye niyetlenmediği bir şeyi yok eden yanıt için yumuşak buton üstünde Apple\'ın kırmızısıyla (systemRed) sözcükler. Dialog\'u kapatır; `onClick` o sırada çalışır.') },
          { name: 'GlassDialogClose type / value / action', type: "'submit' / string / () => unknown", description: t('`type="submit"` submits the `<form method="dialog">` around it. `value` is reported as the `returnValue`. An `action` that returns a Promise keeps the dialog open, and the button pending, until it settles.', '`type="submit"` kendisini saran `<form method="dialog">` formunu gönderir. `value`, `returnValue` olarak bildirilir. Promise döndüren bir `action`, sonuçlanana kadar dialog\'u açık, butonu beklemede tutar.') },
        ],
      },
      h('Accessibility', 'Erişilebilirlik'),
      {
        type: 'list',
        items: [
          t('A modal `dialog` (an `alertdialog` with `alert`) named by its title and described by its description: always give it a `GlassDialogTitle`.', 'Adını başlığından, açıklamasını açıklama parçasından alan kipli bir `dialog` (`alert` ile bir `alertdialog`): ona her zaman bir `GlassDialogTitle` ver.'),
          t('Focus moves into the pane as it opens and Tab stays inside it; the rest of the page is inert and does not scroll.', 'Açılırken odak panoya geçer ve Tab içinde kalır; sayfanın geri kalanı etkisizdir ve kaymaz.'),
          t('Escape, a press outside and every Close part close it, and focus returns to the trigger, or to where it was. An alert dialog is not closed by a press outside.', 'Escape, dışarı basma ve her Close parçası onu kapatır; odak tetikleyiciye ya da önceden neredeyse oraya döner. Uyarı dialog\'unu dışarı basmak kapatmaz.'),
          t('An icon-only trigger or Close part needs an `aria-label`.', 'Yalnız ikonlu tetikleyici ya da Close parçası `aria-label` ister.'),
          t('With reduced motion the pane only fades. Without WebGL2 it is a plain frosted panel.', 'Hareketi azalt açıksa pano yalnızca belirir. WebGL2 yoksa düz, buzlu bir paneldir.'),
        ],
      },
    ],
  }
