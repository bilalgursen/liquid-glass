import { t, type Release } from '../types.ts'

export const RELEASES_V1: Release[] = [
  {
    version: '1.7.4',
    date: '2026-11-24',
    title: t('No magenta line as a Menu opens in Safari.', 'Safari\'de Menu açılırken mor çizgi yok.'),
    changes: [
      {
        kind: 'fixed',
        page: 'menu',
        also: ['dropdown-menu'],
        text: t(
          'Menu: in Safari on iPhone, a thin magenta line could show down the right side of the list for a frame or two as it came into focus. The list comes out of a blur while the glass, still smaller than the list, cuts it to its own shape, and WebKit draws a blur of under about a pixel and a half on a list cut that way with that line. The blur now ends at two device pixels instead of thinning to nothing. A Dropdown Menu with `over` brings its list in the same way, and its blur ends there too.',
          'Menu: iPhone\'da Safari\'de liste netleşirken bir iki kare boyunca listenin sağ kenarında ince, mor bir çizgi görünebiliyordu. Liste bir bulanıklıktan çıkıyor; bu sırada listeden henüz küçük olan cam onu kendi şekline kesiyor. WebKit böyle kesilmiş bir listede bir buçuk pikselden küçük bir bulanıklığı o çizgiyle çiziyor. Bulanıklık artık hiçe incelmek yerine iki cihaz pikselinde bitiyor. `over` ile açılan Dropdown Menu da listesini aynı yolla getiriyor; onun bulanıklığı da artık orada bitiyor.',
        ),
      },
    ],
  },
  {
    version: '1.7.3',
    date: '2026-11-24',
    title: t('A Menu out of a button group, and no line where the glass leaves its control.', 'Buton grubundan açılan Menu ve camın kontrolünden ayrıldığı yerde çizgi yok.'),
    changes: [
      {
        kind: 'improved',
        page: 'menu',
        text: t(
          'Menu opens out of a button group: `GlassMenuTrigger asChild` puts the trigger on an item of a GlassButtonGroup, and the whole group\'s glass grows into the menu. The three dots of the Button Group example are now a Menu.',
          'Menu artık bir buton grubundan açılabiliyor: `GlassMenuTrigger asChild` tetikleyiciyi bir GlassButtonGroup öğesine koyar ve menüye doğru bütün grubun camı büyür. Button Group örneğindeki üç nokta artık bir Menu.',
        ),
      },
      {
        kind: 'improved',
        page: 'menu',
        text: t(
          'The Menu page and its tile on the landing page now open with the menu button itself: the three dots that grow into a menu with a submenu. The four buttons that open to four sides moved down to "On any side".',
          'Menu sayfası ve açılış sayfasındaki karosu artık doğrudan menü butonuyla açılıyor: alt menülü bir menüye doğru büyüyen üç nokta. Dört yana açılan dört buton aşağıya, "Her yana" bölümüne taşındı.',
        ),
      },
      {
        kind: 'fixed',
        also: ['select', 'dropdown-menu', 'popover'],
        page: 'menu',
        text: t(
          'Menu, Select, Dropdown Menu and Popover: while the glass was on its way out of its control or back in, a thin dark line could show across it at the edge of the control, and the control\'s own box could look lighter than the rest. The glass is drawn there by two canvases, the control\'s and the surface\'s, that meet at the control\'s edge: each was cut at the same line, so both were half drawn along it and the page showed through, and the light of the press lit the control\'s side alone. The control\'s canvas now reaches a pixel under the surface\'s, and the surface\'s takes the same light.',
          'Menu, Select, Dropdown Menu ve Popover: cam kontrolünden çıkarken ya da geri dönerken, kontrolün kenarında camın üzerinde ince, koyu bir çizgi görünebiliyor ve kontrolün kendi kutusu camın geri kalanından açık görünebiliyordu. Cam orada iki tuvalle çiziliyor, kontrolünkü ve yüzeyinki; ikisi kontrolün kenarında buluşuyor. İkisi de aynı çizgiden kesildiği için o çizgi boyunca ikisi de yarım çiziliyor ve sayfa aradan görünüyordu; basışın ışığı da yalnız kontrol tarafını yakıyordu. Kontrolün tuvali artık yüzeyinkinin bir piksel altına uzanıyor ve yüzeyinki de aynı ışığı alıyor.',
        ),
      },
      {
        kind: 'improved',
        also: ['menu', 'select', 'dropdown-menu', 'popover'],
        text: t(
          'Select, Dropdown Menu, Popover and Menu: on the way out the content fades sooner, ahead of the glass. Popover and an over-the-control Dropdown Menu take it in 0.12 s instead of 0.24 s, Select and Dropdown Menu no longer keep it until the glass is nearly back in: it is gone in 0.07 s, and Menu no longer waits for the glass to shrink: its content is gone in 0.12 s.',
          'Select, Dropdown Menu, Popover ve Menu: kapanırken içerik camın önünde, daha çabuk saydamlaşıyor. Popover ve kontrolün üzerinde açılan Dropdown Menu bunu 0,24 sn yerine 0,12 sn\'de, Select ve Dropdown Menu içeriği artık cam neredeyse geri girene kadar tutmuyor, 0,07 sn\'de söndürüyor; Menu de artık camın küçülmesini beklemiyor, içeriği 0,12 sn\'de gidiyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'menu',
        text: t(
          'Menu: the moment its glass is a button again, the button swells once as under a hover and lets go, as Select, Dropdown Menu and Popover already did.',
          'Menu: camı yeniden düğme olduğu anda düğme, üzerine gelinmiş gibi bir kez şişip bırakıyor; Select, Dropdown Menu ve Popover zaten böyle yapıyordu.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'Docs: a component changed since the last one was added now says so with an Updated pill beside its name, in the sidebar and on its page.',
          'Dokümantasyon: son bileşen eklendiğinden beri değişen bir bileşenin adının yanında, kenar çubuğunda ve kendi sayfasında artık Güncellendi yazıyor.',
        ),
      },
    ],
  },
  {
    version: '1.7.2',
    date: '2026-11-24',
    title: t('Controls that open something: hold, pull, let go.', 'Bir şey açan kontroller: basılı tut, çekiştir, bırak.'),
    changes: [
      {
        kind: 'improved',
        also: ['menu', 'select', 'dropdown-menu', 'popover'],
        text: t(
          'Select, Dropdown Menu, Popover and Menu: the control that opens the surface is now held like a button. Press and hold it and it stays shut: it swells, lights up and, dragged, comes after the pointer and stretches as any button does (`PULL` in `engine.ts`). The surface opens when you let go on the control, and its opening starts from wherever the pull has the glass at that moment. Let go away from the control and nothing opens. Before, a mouse press opened a menu or a list at once, so there was nothing to hold. A press on an open control still closes it at once, and touch and the keyboard are as they were. Choosing an item by pressing the control, dragging to the item and letting go is gone.',
          'Select, Dropdown Menu, Popover ve Menu: yüzeyi açan kontrol artık bir buton gibi basılı tutulabiliyor. Basılı tuttuğunda kapalı kalır: şişer, ışıklanır; sürüklersen her buton gibi imlecin peşinden gelir ve esner (`engine.ts` içindeki `PULL`). Yüzey, kontrolün üzerinde bıraktığında açılır ve açılış, çekişin camı o an getirdiği yerden başlar. Kontrolün uzağında bırakırsan hiçbir şey açılmaz. Önceden fareyle basmak menüyü ya da listeyi hemen açıyordu, yani basılı tutacak bir şey yoktu. Açık bir kontrole basmak onu yine hemen kapatır; dokunma ve klavye eskisi gibidir. Kontrole basıp bir öğeye sürükleyerek bırakıp seçmek artık yok.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'The light of a press now follows one rule, kept in the engine. A button is lit by the flash of a press (`GLOW` in `engine.ts`): light comes up where the press lands, stays for a moment even on a quick click, then fades as it spreads; Space and Enter start it at the centre. Button, Action Button and Button Group take it now, as the controls of Select, Dropdown Menu, Popover and Menu do. A surface is lit by the soft light of 1.7.1 alone (`LIGHT`), where the press lands and for as long as it is held: Card, and the list or the menu a control opens. A surface that holds choices also lights up around a choice pressed in it, with a wide, soft light that stays inside the glass: the lists of Select, Dropdown Menu and Popover had it, and a Menu, its submenus and any card with rows take it now, from the engine. On every surface a control opens, the soft light is now measured from the surface itself, so it lands where the press does; before, it was measured from the control and mostly missed. The press that opens a Menu lights its button and fades there, without widening over the menu. A view tells the engine that it is a button (`button: true`); everything else is a surface.',
          'Basış ışığı artık motorda duran tek bir kurala bağlı. Buton, basışın parlamasıyla ışıklanır (`engine.ts` içindeki `GLOW`): ışık basışın indiği yerde yanar, hızlı bir tıklamada bile bir an kalır, sonra yayılarak söner; Space ve Enter onu ortadan başlatır. Button, Action Button ve Button Group artık bu ışığı alıyor; Select, Dropdown Menu, Popover ve Menu kontrolleri zaten alıyordu. Yüzey ise yalnızca 1.7.1\'in yumuşak ışığıyla (`LIGHT`) ışıklanır: basışın indiği yerde, basılı tutulduğu sürece. Card ve bir kontrolün açtığı liste ya da menü böyledir. Seçenek tutan yüzey ayrıca, içinde basılan seçeneğin çevresinde camın içinde kalan geniş, yumuşak bir ışıkla yanar: Select, Dropdown Menu ve Popover listelerinde bu vardı; Menu, alt menüleri ve satırlı kartlar da artık motordan alıyor. Bir kontrolün açtığı her yüzeyde yumuşak ışık artık yüzeyin kendisinden ölçülüyor, yani bastığın yere düşüyor; önceden kontrolden ölçülüyor ve çoğu zaman ıskalıyordu. Menu\'yü açan basış butonunu yakar ve ışık orada söner, menünün üzerine yayılmaz. Bir cam motora buton olduğunu söyler (`button: true`); geri kalan her şey yüzeydir.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'Pulled glass now draws its own stretch. Before, the whole picture was pulled out of shape with the button: the round ends went oval and what showed through the glass stretched with it. Now the glass stays a pill with round ends, as long and as thin as the pull makes it, and bends what really lies behind it, which stays where it is. A round button becomes a short pill. Button, Action Button, Button Group and the controls of Select, Dropdown Menu, Popover and Menu all do. The label still stretches with the button. A frame of a pull costs what it did (measured: 0.5 to 0.7 ms either way).',
          'Çekilen cam artık esnemesini kendisi çiziyor. Önceden bütün görüntü butonla birlikte geriliyordu: yuvarlak uçlar ovalleşiyor, camın içinden görünen de onunla uzuyordu. Artık cam, uçları yuvarlak bir hap olarak kalır, çekişin yaptığı kadar uzun ve ince; arkasında gerçekten ne varsa onu büker, arkadaki de yerinde durur. Yuvarlak buton kısa bir hapa dönüşür. Button, Action Button, Button Group ile Select, Dropdown Menu, Popover ve Menu kontrolleri böyle çalışır. Etiket yine butonla birlikte esner. Çekişin bir karesi eskisi kadar tutar (ölçüldü: iki durumda da 0,5–0,7 ms).',
        ),
      },
    ],
  },
  {
    version: '1.7.1',
    date: '2026-11-24',
    title: t('Glass lights up where it is pressed.', 'Cam, basıldığı yerde ışıklanıyor.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'Glass now lights up from within where it is pressed. Press a control and the light comes up where the press landed and stays there for as long as you hold; Space and Enter light the middle. Let go and it sinks back. The light follows nothing, and a pointer that only rests on the glass lights nothing. The light is white laid over the glass, strongest where the press landed and gone at its radius, and it never leaves the glass. Button, Action Button, Button Group, Badge, Slide to Confirm, Card, Slider, Switch and Checkbox take it, and the Tabs lens while it is held. Select, Dropdown Menu, Popover and Menu take it too, and keep the light of their own on top of it: the press that opens one lights it where it landed. On the first three that light widens with the surface as it opens; on Menu it stays where it is and fades. Its numbers are `LIGHT` in `engine.ts`; `on: false` there turns it off. The light is that of Glass HQ\'s liquid-glass (MIT).',
          'Cam artık basıldığı yerde içten ışıklanıyor. Bir kontrole bastığında ışık bastığın yerde yanar ve basılı tuttuğun sürece orada kalır; Space ve Enter camın ortasını yakar. Bırakınca söner. Işık hiçbir şeyi izlemez; yalnızca üzerinde duran imleç de hiçbir şeyi yakmaz. Işık, camın üzerine bindirilen beyazdır: bastığın yerde en güçlüdür, yarıçapının ucunda biter ve camın dışına taşmaz. Button, Action Button, Button Group, Badge, Slide to Confirm, Card, Slider, Switch ve Checkbox bu ışığı alır; Tabs merceği de basılı tutulurken. Select, Dropdown Menu, Popover ve Menu de bu ışığı alır ve bunun üstüne kendi ışıklarını korur: birini açan basış onu bastığın yerde yakar. İlk üçünde bu ışık yüzey açılırken onunla birlikte genişler; Menu\'de olduğu yerde kalır ve söner. Sayıları `engine.ts` içindeki `LIGHT` sabitindedir; oradaki `on: false` ışığı kapatır. Işık, Glass HQ\'nun liquid-glass kütüphanesindekidir (MIT).',
        ),
      },
    ],
  },
  {
    version: '1.7.0',
    date: '2026-11-24',
    title: t('Menu.', 'Menu.'),
    changes: [
      {
        kind: 'new',
        page: 'menu',
        text: t(
          'Menu: a menu its button grows into. The button\'s own glass pours towards where the menu lies (below, above or beside it), the edge that faces the menu ahead of the rest, and runs the same way back to close; a close turned round half way carries on from where it is. It comes with submenus, checkbox and radio items, groups with a label and shortcuts. Keyboard, typeahead, focus, positioning and ARIA come from UI SDK. The motion is that of Glass HQ\'s liquid-glass (MIT), ported onto the kit\'s own engine.',
          'Menu: butonunun büyüyerek dönüştüğü menü. Butonun kendi camı menünün durduğu yere (alta, üste ya da yana) akar; menüye bakan kenar önden gider. Kapanış aynı yolu geri gider; yarı yolda geri çevrilen kapanış bulunduğu yerden devam eder. Alt menüler, onay ve seçim öğeleri, etiketli gruplar ve kısayollarla gelir. Klavye, harfle arama, odak, konumlandırma ve ARIA UI SDK\'dan gelir. Hareket, Glass HQ\'nun liquid-glass kütüphanesindekidir (MIT); kitin kendi motoruna taşındı.',
        ),
      },
      {
        kind: 'improved',
        page: 'menu',
        text: t(
          '`GlassPopup` has a third way out: `useGlassPopup({ opening: \'grow\' })` grows a control\'s glass into the surface it opens, wherever that surface lies. One shape on one spring, drawn by one canvas once the label has gone, and the page behind is read once per opening. Its numbers are `MENU` in `engine.ts`. Select, Dropdown Menu and Popover keep their own motion.',
          '`GlassPopup`\'a üçüncü bir açılış geldi: `useGlassPopup({ opening: \'grow\' })`, kontrolün camını açtığı yüzeye, yüzey nerede duruyorsa oraya doğru büyütür. Tek yay üzerinde tek şekil; etiket gittikten sonra tek bir tuval çizer, arkadaki sayfa da her açılışta bir kez okunur. Sayıları `engine.ts` içindeki `MENU` sabitindedir. Select, Dropdown Menu ve Popover kendi hareketlerini korur.',
        ),
      },
    ],
  },
  {
    version: '1.6.13',
    date: '2026-11-24',
    title: t('Reflections: softer, stronger, closer to the rim.', 'Yansımalar: daha yumuşak, daha güçlü, kenara daha yakın.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'What the rim of clear glass mirrors of its neighbours has been retuned. A neighbour now shows more strongly just inside the rim, as a soft wash of its colour rather than a picture of itself. The wash is shallower (about half as deep) and fades evenly inwards. The rim also looks less far, so a neighbour has to be nearer to show. The values are `MIRROR` in `engine.ts`.',
          'Şeffaf camın kenarının komşularından yansıttığı görüntü yeniden ayarlandı. Komşu artık kenarın hemen içinde daha güçlü görünüyor; kendi resmi gibi değil, renginin yumuşak bir ışığı olarak. Bu ışık daha sığ (yaklaşık yarı derinlikte) ve içeri doğru eşit biçimde sönüyor. Kenar da daha yakına bakıyor: komşunun görünmesi için daha yakın olması gerekiyor. Değerler `engine.ts` içindeki `MIRROR` sabitinde.',
        ),
      },
    ],
  },
  {
    version: '1.6.12',
    date: '2026-11-24',
    title: t('Buttons: hold one and pull.', 'Butonlar: basılı tut, çekiştir.'),
    changes: [
      {
        kind: 'improved',
        page: 'button',
        text: t(
          'A new `pull` prop on Button and GlassLayer. A pointer that holds the glass and drags away pulls it after itself: it follows a little way through a rubber band, stretches along the pull and thins across it, and swings back like gel when let go. Small glass (up to 72 px) follows from the point it was pressed at, larger glass once the pointer is past its edge. It is for buttons, and on by default on all of them: Button, Action Button and Button Group (`pull={false}` on Button or GlassLayer keeps one in its place). No other glass is pulled. The engine does it; its numbers are `PULL` in `engine.ts`, and `on: false` there turns it off everywhere. The motion is that of Glass HQ\'s liquid-glass (MIT), ported onto the kit\'s engine.',
          'Button ve GlassLayer\'a yeni bir `pull` prop\'u geldi. Camı basılı tutup uzağa sürükleyen imleç onu peşinden çeker: cam bir lastik bantla biraz gelir, çekiş yönünde uzar, karşı yönde incelir; bırakınca jöle gibi yerine yaylanır. Küçük cam (72 px\'e kadar) basıldığı noktadan itibaren imleci izler, daha büyüğü imleç kenarını geçince. Butonlar içindir ve hepsinde varsayılan olarak açıktır: Button, Action Button ve Button Group (Button ya da GlassLayer üzerindeki `pull={false}` birini yerinde tutar). Başka hiçbir cam çekilmez. İşi motor yapar; sayıları `engine.ts` içindeki `PULL` sabitindedir, oradaki `on: false` hepsini kapatır. Hareket, Glass HQ\'nun liquid-glass kütüphanesindekinin (MIT) kit motoruna aktarılmış hâli.',
        ),
      },
    ],
  },
  {
    version: '1.6.11',
    date: '2026-11-24',
    title: t('Dropdown Menu: icons come back with the label, the list stays inside the glass.', 'Dropdown Menu: ikonlar yazıyla birlikte geri geliyor, liste camın içinde kalıyor.'),
    changes: [
      {
        kind: 'fixed',
        page: 'dropdown-menu',
        text: t(
          'With `over`, an icon on the control (the three dots of a Button Group, an icon beside a label) now comes back with the letters, out of the same blur and dark, instead of fading in on its own ahead of them.',
          '`over` ile kontroldeki ikon (Button Group\'un üç noktası, yazının yanındaki ikon) artık harflerle birlikte, aynı bulanıklıktan ve karanlıktan geri geliyor; onlardan önce kendi başına belirmiyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'dropdown-menu',
        text: t(
          'With `over`, the list no longer has its corners cut off while the surface is still round: it shrinks a little more until it fits inside the glass.',
          '`over` ile yüzey henüz yuvarlakken listenin köşeleri artık kesilmiyor: liste cama sığana dek biraz daha küçük kalıyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'dropdown-menu',
        text: t(
          'The light of the press that opens a surface spills past its edge as a much fainter glow, on every popup.',
          'Yüzeyi açan basışın ışığı, bütün açılır yüzeylerde kenarından çok daha hafif bir parıltıyla taşıyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'dropdown-menu',
        text: t(
          'With `over`, the content no longer leaves the surface empty and white while it goes back in: it shrinks with the glass and fades over 0.24 s, nearly to the end.',
          '`over` ile içerik, yüzey geri girerken onu artık boş ve beyaz bırakmıyor: camla birlikte küçülüyor ve 0,24 sn içinde, neredeyse sonuna kadar soluyor.',
        ),
      },
    ],
  },
  {
    version: '1.6.10',
    date: '2026-11-24',
    title: t('Action Button: a whole end after the merge.', 'Action Button: birleşmeden sonra uç tam.'),
    changes: [
      {
        kind: 'fixed',
        page: 'action-button',
        text: t(
          'With the pointer on the button, its end was cut off in a straight line for a few frames just after the droplet melted in: the swell that greets the merge pushed the droplet, not yet fully in, past the edge of the glass\'s canvas. The swell now waits until the two are one body, and the canvas makes room whenever the glass swells past it.',
          'İmleç butonun üstündeyken, damla gövdeye karıştıktan hemen sonra butonun ucu birkaç kare boyunca düz bir çizgiyle kesiliyordu: birleşmeyi karşılayan şişme, henüz tam erimemiş damlayı camın tuvalinin kenarından dışarı itiyordu. Şişme artık ikisi tek gövde olana dek bekliyor, tuval de cam ne zaman dışına taşsa ona yer açıyor.',
        ),
      },
    ],
  },
  {
    version: '1.6.9',
    date: '2026-11-24',
    title: t('Action Button: it answers when the action lands.', 'Action Button: eylem bitince karşılık veriyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'action-button',
        text: t(
          'The moment the action succeeds, the glass swells as it does under a hover and a press together. It stays swollen until the new label and the check are in, waits a moment, then settles. The label and the check stretch with it as it swells, a little more in height than in width, and are even again while it waits. GlassLayer has a new `pulse` prop for it: change its value and the glass answers once (`pulseHold` sets how long it stays swollen), and content with `scale: var(--glass-bend, 1)` follows it.',
          'Eylem başarıyla bittiği anda cam, üstüne gelinip basılmış gibi şişiyor. Yeni etiket ve onay işareti yerine gelene dek şişik kalıyor, bir an bekliyor, sonra yerine oturuyor. Etiket ve onay işareti de şişerken onunla birlikte esniyor (boyuna, enine olduğundan biraz daha fazla), cam beklerken yeniden düz duruyor. GlassLayer\'a bunun için yeni bir `pulse` prop\'u geldi: değeri değişince cam bir kez karşılık verir (`pulseHold` ne kadar şişik kalacağını belirler), `scale: var(--glass-bend, 1)` verilen içerik de onu izler.',
        ),
      },
      {
        kind: 'improved',
        page: 'action-button',
        text: t(
          'The glass also swells once, as it does under the pointer, when the droplet melts in and when it splits off again.',
          'Cam, damla gövdeye karışırken ve yeniden ayrılırken de imlecin altındaki gibi bir kez şişiyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'action-button',
        text: t(
          'Merged, the spinner and the check sit by the label as an icon in a button does: close after the text, with a little less room on their side than on the label\'s (20 px to 24 px on the large size). The merged button is narrower for it.',
          'Birleşik hâlde döner simge ve onay işareti, bir butondaki ikon gibi etiketin yanında duruyor: yazının hemen ardında, kendi taraflarında etiket tarafındakinden biraz daha az boşlukla (büyük boyda 24 px\'e karşı 20 px). Birleşik buton da bu kadar daralıyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'action-button',
        text: t(
          'As the droplet melts in, the button\'s end no longer grows taller than the rest for a moment and shrinks back: the bridge now only fills the dip between the droplet and the body.',
          'Damla gövdeye karışırken butonun ucu artık bir anlığına gövdeden uzun olup geri küçülmüyor: köprü yalnızca damla ile gövde arasındaki çukuru dolduruyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'action-button',
        text: t(
          'The blur of a label changing letter by letter is no longer cut off in a box around the text: it has room on every side and fades out softly.',
          'Harf harf değişen etiketin bulanıklığı artık yazının çevresinde bir kutu gibi kesilmiyor: her yanında yer var ve yumuşakça sönüyor.',
        ),
      },
    ],
  },
  {
    version: '1.6.8',
    date: '2026-11-23',
    title: t('Popover and Dropdown Menu: a softer close.', 'Popover ve Dropdown Menu: daha yumuşak kapanış.'),
    changes: [
      {
        kind: 'improved',
        page: 'action-button',
        text: t(
          'The label now changes letter by letter as the state changes, each letter coming out of a blur and the dark. A label that is not plain text rises in as one piece, as before.',
          'Durum değişirken etiket artık harf harf değişiyor; her harf bulanıklıktan ve karanlıktan çıkıyor. Düz metin olmayan etiketler eskisi gibi tek parça yükseliyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'popover',
        text: t(
          'Closing is no longer the opening played backwards. The content fades first, then the surface slides back into the button and slows as it lands, with no throw and no flash at the end, and the button\'s label comes back letter by letter. A press on a Close part now lights the surface where it lands, and the light goes into the button with it.',
          'Kapanış artık açılışın tersine oynatılması değil. Önce içerik soluyor, ardından yüzey butona geri girip yaklaşırken yavaşlıyor; sonda savrulma ve parlama yok, butonun yazısı da harf harf geri geliyor. Bir Close parçasına basmak artık yüzeyi basılan yerden aydınlatıyor ve ışık yüzeyle birlikte butona giriyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'popover',
        text: t(
          'The popover now opens around its button and comes up into place from below. `over="edge"` on `GlassPopoverContent` brings back the opening from the button\'s edge, and the new `from` prop on `GlassPopover` picks the way: `from="top"` brings back the drop from above.',
          'Popover artık butonunun çevresine açılıyor ve yerine aşağıdan çıkıyor. `GlassPopoverContent` üzerinde `over="edge"` butonun kenarından açılışı geri getirir; `GlassPopover` üzerindeki yeni `from` prop\'u da yönü seçiyor: `from="top"` yukarıdan inişi geri getirir.',
        ),
      },
      {
        kind: 'improved',
        page: 'dropdown-menu',
        text: t(
          'With `over="center"`, the menu closes the same softer way and the button\'s label comes back letter by letter. `over="edge"` is new: the menu grows from the button\'s own edge. The new `from` prop picks whether it comes down from above (the default) or up from below.',
          '`over="center"` ile menü de aynı yumuşak hareketle kapanıyor ve butonun yazısı harf harf geri geliyor. `over="edge"` yeni: menü butonun kendi kenarından büyür. Yeni `from` prop\'u yukarıdan mı (varsayılan) aşağıdan mı geleceğini seçiyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'dropdown-menu',
        text: t(
          'The soft close now ends still: once the surface is back in, the button no longer swells and settles for a moment. It showed most on a small button, such as the three dots of a Button Group. Popover closes the same way.',
          'Yumuşak kapanış artık durarak bitiyor: yüzey geri girdikten sonra buton bir anlığına şişip inmiyor. En çok küçük butonda görünüyordu, örneğin bir Button Group\'un üç noktasında. Popover da aynı şekilde kapanıyor.',
        ),
      },
      {
        kind: 'removed',
        text: t(
          'The stage that stood in for the Examples sections on the component pages is gone, heading included. The pages now show only what is there.',
          'Bileşen sayfalarında Örnekler bölümlerinin yerinde duran alan, başlığıyla birlikte kaldırıldı. Sayfalar artık yalnızca var olanı gösteriyor.',
        ),
      },
    ],
  },
  {
    version: '1.6.7',
    date: '2026-11-23',
    title: t('Action Button: no twitch after the merge.', 'Action Button: birleşmeden sonra seğirme yok.'),
    changes: [
      {
        kind: 'fixed',
        page: 'action-button',
        text: t(
          'With the pointer still on the button, its end no longer jumps out and back for a moment just after the droplet has melted in.',
          'İmleç butonun üstündeyken, damla gövdeye karıştıktan hemen sonra butonun ucu artık bir anlığına dışarı çıkıp geri dönmüyor.',
        ),
      },
    ],
  },
  {
    version: '1.6.6',
    date: '2026-11-23',
    title: t('A brand page.', 'Marka sayfası.'),
    changes: [
      {
        kind: 'new',
        text: t(
          'The new Brand page (linked in the footer) holds the logo and its symbol as SVG and PNG, the clear space and smallest sizes, the logo on the site\'s colours, the palette, the type and what not to do with the logo.',
          'Yeni Marka sayfası (alt bilgide) logoyu ve sembolünü SVG ve PNG olarak, güvenli alanı ve en küçük boyutları, logonun sitenin renkleri üstündeki hâlini, paleti, yazı tiplerini ve logoyla yapılmaması gerekenleri bir arada sunuyor.',
        ),
      },
    ],
  },
  {
    version: '1.6.5',
    date: '2026-11-23',
    title: t('The site moved to onemorethink.dev.', 'Site onemorethink.dev adresine taşındı.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'Docs, install commands, the registry and the llms files now use onemorethink.dev. The old address redirects to the same page.',
          'Dokümanlar, kurulum komutları, registry ve llms dosyaları artık onemorethink.dev adresini kullanıyor. Eski adres aynı sayfaya yönlendiriyor.',
        ),
      },
    ],
  },
  {
    version: '1.6.4',
    date: '2026-11-23',
    title: t('A new logo.', 'Yeni logo.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'The header, the phone menu and the footer now carry the new logo in place of the written name, and the browser tab shows its hand.',
          'Üst bilgi, telefon menüsü ve alt bilgi artık yazılı ad yerine yeni logoyu taşıyor, tarayıcı sekmesinde de logonun eli görünüyor.',
        ),
      },
    ],
  },
  {
    version: '1.6.3',
    date: '2026-11-23',
    title: t('Dropdown Menu: it can open around its button.', 'Dropdown Menu: butonunun çevresinde açılabiliyor.'),
    changes: [
      {
        kind: 'new',
        page: 'dropdown-menu',
        text: t(
          'With `over="center"`, the button or Button Group unfolds into the menu and the menu settles around it, the way Popover opens. The examples now use it. Without the prop, the opening has not changed.',
          '`over="center"` ile buton ya da Button Group menüye dönüşüyor ve menü, Popover\'ın açıldığı gibi çevresine oturuyor. Örnekler artık bunu kullanıyor. Bu prop verilmezse açılış değişmiyor.',
        ),
      },
    ],
  },
  {
    version: '1.6.2',
    date: '2026-11-23',
    title: t('Popover: the content and the glass move as one.', 'Popover: içerik ve cam tek parça hareket ediyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'popover',
        text: t(
          'The content now follows the width and the height of the glass, so it takes the glass\'s swing instead of resting inside it while it still moves. It fades up gradually as it comes into focus, and closing is quicker.',
          'İçerik artık camın genişliğini ve yüksekliğini izliyor; cam hâlâ hareket ederken içinde durmak yerine onun salınımına katılıyor. Netleşirken kademeli olarak beliriyor ve kapanış daha hızlı.',
        ),
      },
    ],
  },
  {
    version: '1.6.1',
    date: '2026-11-23',
    title: t('Select and Dropdown Menu: no square behind the control as it opens.', 'Select ve Dropdown Menu: açılırken kontrolün arkasında kare çıkmıyor.'),
    changes: [
      {
        kind: 'fixed',
        page: 'select',
        text: t(
          'Opening a Select no longer shows a faint square around its control. While the list swells out, the control\'s glass and the list\'s are two canvases that meet along the control\'s box; they overlapped by a pixel, and by more while the control was still swollen from the hover, so the shadow there was drawn twice. They now meet on one line and draw in the same space.',
          'Select açılırken kontrolün çevresinde artık silik bir kare görünmüyor. Liste şişerken kontrolün camı ile listenin camı, kontrolün kutusu boyunca birleşen iki ayrı canvas; bunlar bir piksel, kontrol hover\'dan hâlâ şişkinken daha da fazla üst üste biniyordu ve oradaki gölge iki kez çiziliyordu. Artık tek bir çizgide birleşiyor ve aynı uzayda çiziliyorlar.',
        ),
      },
      {
        kind: 'fixed',
        page: 'dropdown-menu',
        text: t(
          'The same square is gone from Dropdown Menu, and from a Button Group that opens one.',
          'Aynı kare Dropdown Menu\'den ve menü açan Button Group\'tan da kalktı.',
        ),
      },
    ],
  },
  {
    version: '1.6.0',
    date: '2026-11-23',
    title: t('Popover.', 'Popover.'),
    changes: [
      {
        kind: 'new',
        page: 'popover',
        text: t(
          'Popover: a small surface its button unfolds into, right where the button is. It grows from the button\'s edge, thrown a little way by its own weight, and settles with the content coming into focus inside. The button, the card and the light are Select\'s. Positioning, focus, Escape and ARIA come from UI SDK.',
          'Popover: butonun bulunduğu yerde yayılarak dönüştüğü küçük yüzey. Butonun kenarından büyür, kendi ağırlığıyla hafifçe savrulur ve yerine oturur, içerik içeride netleşir. Buton, kart ve ışık Select\'inkidir. Konumlandırma, odak, Escape ve ARIA UI SDK\'dan gelir.',
        ),
      },
      {
        kind: 'improved',
        page: 'popover',
        text: t(
          '`GlassPopup` has a second way out: `useGlassPopup({ opening: \'morph\' })` turns any control into the surface it opens, for a menu of your own. Popover is built on it; Select and Dropdown Menu keep their stretch.',
          '`GlassPopup`\'a ikinci bir açılış geldi: `useGlassPopup({ opening: \'morph\' })`, kendi menün için herhangi bir kontrolü açtığı yüzeye dönüştürür. Popover bunun üstüne kurulu; Select ve Dropdown Menu esnemelerini korur.',
        ),
      },
      {
        kind: 'improved',
        page: 'popover',
        text: t(
          'Popover answers its own closing: as the surface comes back in, the button swells, lights up and is thrown the other way before it settles. The light reaches the label and the content too.',
          'Popover kendi kapanışına tepki veriyor: yüzey geri girerken buton şişiyor, parlıyor ve yerine oturmadan önce ters yöne savruluyor. Işık etiketi ve içeriği de etkiliyor.',
        ),
      },
    ],
  },
  {
    version: '1.5.12',
    date: '2026-11-23',
    title: t('Action Button: start over without a jump.', 'Action Button: baştan başlarken sıçramıyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'action-button',
        text: t(
          'A new `resetKey` prop returns the button to idle whenever its value changes: the droplet splits off again and the label morphs back, from a success or in the middle of an action (whose result is then dropped). "Start over" in the preview uses it; it used to rebuild the button, which snapped back to its first shape.',
          'Yeni `resetKey` prop\'u, değeri her değiştiğinde butonu boşta durumuna döndürüyor: damla yeniden ayrılıyor, etiket eski hâline dönüşüyor; başarıdan sonra da, eylemin ortasında da (o eylemin sonucu artık butona yansımıyor). Önizlemedeki "Start over" bunu kullanıyor; eskiden butonu baştan kuruyordu ve buton ilk biçimine birden atlıyordu.',
        ),
      },
    ],
  },
  {
    version: '1.5.11',
    date: '2026-11-23',
    title: t('Slide to Confirm: the check waits for the track, and the thumb greets it.', 'Slide to Confirm: tik rayı bekliyor, topuz da onu karşılıyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'slide-to-confirm',
        text: t(
          'A success now shows only once the track has drawn in around the thumb, however soon `onConfirm` settles: the glass takes its colour and the icon turns into the check then, not while the track is still moving. As the check appears the thumb swells and settles, on the same springs a button swells with under the pointer. On a bare track (`fill={false}`) the landed thumb keeps its clear-glass icon colour until the lens is half frosted over, so the icon never sits dark on dark glass.',
          'Başarı artık `onConfirm` ne kadar çabuk sonuçlanırsa sonuçlansın, ray topuzun çevresine oturduktan sonra görünüyor: cam rengini o zaman alıyor, ikon da o zaman tike dönüşüyor; ray hâlâ hareket ederken değil. Tik belirirken topuz, bir butonun imleç altında şiştiği yaylarla büyüyüp yerine oturuyor. Dolgusuz rayda (`fill={false}`) sona oturan topuz, mercek yarı buzlanana dek berrak camdaki ikon rengini koruyor; ikon böylece koyu camda koyu kalmıyor.',
        ),
      },
    ],
  },
  {
    version: '1.5.10',
    date: '2026-11-23',
    title: t('Slide to Confirm is introduced by the alarm.', 'Slide to Confirm artık alarmla tanıtılıyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'slide-to-confirm',
        text: t(
          'The alarm (your own clock, a Snooze button and a bare slide whose thumb mirrors it) is now the preview at the top of the page and the component\'s tile on the home page. The short "Send" track with its fill and pending action moves to the Examples.',
          'Alarm (kendi saatin, bir Snooze butonu ve topuzu onu yansıtan dolgusuz bir ray) artık sayfanın başındaki önizleme ve bileşenin ana sayfadaki kutusu. Dolgulu ve beklemeli kısa "Send" rayı Örnekler\'e taşındı.',
        ),
      },
      {
        kind: 'fixed',
        page: 'slide-to-confirm',
        text: t(
          'The thumb\'s shadow is no longer cut off at the sides: the glass now has room for all of it, at every size. And after a theme switch the thumb re-reads its colours, so a held thumb no longer shows the old theme\'s page through it.',
          'Topuzun gölgesi artık yanlardan kesilmiyor: cam, her boyutta gölgenin tamamına yer bırakıyor. Tema değiştikten sonra topuz renklerini yeniden okuyor; tutulan topuzun içinden artık eski temanın zemini görünmüyor.',
        ),
      },
      {
        kind: 'removed',
        text: t('The version pill beside the wordmark in the header. The version still sits in the footer and on the changelog.', 'Üst bilgide logonun yanındaki sürüm rozeti. Sürüm, alt bilgide ve sürüm notlarında durmaya devam ediyor.'),
      },
    ],
  },
  {
    version: '1.5.9',
    date: '2026-11-23',
    title: t('Slide to Confirm: the mirror is yours to turn on, and the track can go bare.', 'Slide to Confirm: ayna artık isteğe bağlı, ray da dolgusuz olabiliyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'slide-to-confirm',
        text: t(
          'The thumb\'s rim no longer mirrors the page around the track unless you ask: the new `mirror` prop turns it on, and a colourful neighbour then lights the rim that faces it while the thumb is held, with the icon inside glowing. `fill={false}` leaves the track bare, with no fill behind the thumb. A new example shows both: an alarm with your own clock, a plain orange Snooze button and a bare slide whose thumb mirrors it.',
          'Topuzun kenarı artık sen istemedikçe rayın çevresindeki sayfayı yansıtmıyor: yeni `mirror` prop\'u bunu açar; topuz tutulurken renkli bir komşu kendisine bakan kenarı aydınlatır, içindeki ikon da ışıldar. `fill={false}` rayı dolgusuz bırakır; topuzun arkasında dolgu olmaz. Yeni bir örnek ikisini birlikte gösteriyor: kendi saatini gösteren bir alarm, düz turuncu bir Snooze butonu ve topuzu onu yansıtan dolgusuz bir ray.',
        ),
      },
      {
        kind: 'fixed',
        page: 'slide-to-confirm',
        text: t(
          'When `onConfirm` settles at once, the icon no longer disappears and comes back before the check. The success now starts as the thumb lands, and a custom `icon` swaps straight to the check: it shrinks, blurs and fades while the check comes in the same way reversed.',
          '`onConfirm` hemen sonuçlandığında ikon artık tikten önce kaybolup geri gelmiyor. Başarı topuz sona oturur oturmaz başlıyor ve özel bir `icon` doğrudan tike dönüşüyor: küçülüp bulanıklaşarak sönerken tik aynı yolla, tersinden geliyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'slide-to-confirm',
        text: t(
          'The Examples section is back on this page, with the alarm as its one example; the full-width payment and the coloured fills are gone.',
          'Örnekler bölümü bu sayfada geri geldi; tek örneği alarm. Tam genişlikte ödeme ve renkli dolgu örnekleri kaldırıldı.',
        ),
      },
    ],
  },
  {
    version: '1.5.8',
    date: '2026-11-23',
    title: t('A clear badge mirrors what is around it.', 'Şeffaf rozet çevresini yansıtır.'),
    changes: [
      {
        kind: 'improved',
        page: 'badge',
        text: t(
          'A clear badge (`tint` at 0.6 or below) now mirrors its surroundings on its rim, as clear buttons do; a badge in its own colour looks the same as before. The first example is now a plain outlined card with one orange badge on its corner.',
          'Şeffaf rozet (`tint` 0.6 ya da altı) artık şeffaf butonlar gibi çevresini kenarında yansıtıyor; kendi renginde bir rozet eskisi gibi görünür. İlk örnek artık köşesinde tek bir turuncu rozet olan sade çerçeveli bir kart.',
        ),
      },
    ],
  },
  {
    version: '1.5.7',
    date: '2026-11-23',
    title: t('Clear glass mirrors what is around it.', 'Şeffaf cam çevresini yansıtır.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'The rim of clear glass now mirrors its surroundings. A neighbour of another colour than the surface the glass sits on shows on the rim that faces it: an orange button above a clear control lights its top edge orange, as a soft crescent that is deepest where the neighbour is nearest and thins out round the sides. Tinted glass, and a lens frosted over at rest (the Tabs lens, the Slide to Confirm thumb), mirror nothing until they turn clear. For this the engine takes a small picture of the page around each clear glass, and only when the glass is measured again: nothing extra runs at rest, on scroll or while the cursor moves. `optics.mirror` scales the reflection; 0 turns it off.',
          'Şeffaf camın kenarı artık çevresini yansıtıyor. Camın oturduğu yüzeyden farklı renkte bir komşu, kendisine bakan kenarda görünür: şeffaf bir kontrolün üstündeki turuncu buton, kontrolün üst kenarını turuncu aydınlatır; komşunun en yakın olduğu yerde en derin, yanlara doğru incelen yumuşak bir hilal olarak. Renkli cam ve dururken buzlu olan mercekler (Tabs merceği, Slide to Confirm topuzu) şeffaflaşana dek hiçbir şey yansıtmaz. Motor bunun için her şeffaf camın çevresindeki sayfanın küçük bir resmini çeker, o da yalnız cam yeniden ölçüldüğünde: dururken, kaydırırken ya da imleç gezerken fazladan hiçbir şey çalışmaz. `optics.mirror` yansımayı ölçekler; 0 kapatır.',
        ),
      },
      {
        kind: 'improved',
        page: 'button-group',
        text: t(
          'In the first example Snooze stands apart, in clear glass: it bends the grid behind it, and its rim mirrors the white glass on either side.',
          'İlk örnekte Snooze ayrı duruyor ve şeffaf camdan: arkasındaki ızgarayı büküyor, kenarı da iki yanındaki beyaz camı yansıtıyor.',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'The blue edge every glass carried on its far side is gone. It was a fixed colour that came from nowhere on the page, and it stood out most on a dark one. That side of the rim light is now plain white; on clear glass it takes the colour of what is around the glass.',
          'Her camın uzak tarafında taşıdığı mavi kenar kalktı. Sayfadaki hiçbir şeyden gelmeyen sabit bir renkti ve en çok koyu sayfada göze batıyordu. Kenar ışığının o tarafı artık düz beyaz; şeffaf camda rengini camın çevresinden alıyor.',
        ),
      },
    ],
  },
  {
    version: '1.5.6',
    date: '2026-11-23',
    title: t('One frame loop, however often a list opens.', 'Liste kaç kez açılırsa açılsın, tek kare döngüsü.'),
    changes: [
      {
        kind: 'fixed',
        text: t(
          'Opening and closing a Select, a Dropdown Menu or the menu on a Button Group no longer slows the page down. Each time a list went back into its control, the engine started a second frame loop beside the one already running. On a page where some glass never rests (a Badge), those loops never ended, so every open and close made each frame do more work: interactions grew slower and the fans louder. The engine now keeps to one loop, whatever wakes it.',
          'Select, Dropdown Menu ya da Button Group üzerindeki menüyü açıp kapatmak artık sayfayı yavaşlatmıyor. Liste kontrolüne her geri döndüğünde motor, çalışan döngünün yanında ikinci bir kare döngüsü başlatıyordu. Camın hiç durmadığı bir sayfada (bir Badge) bu döngüler hiç bitmiyor, her açıp kapatma her karenin işini artırıyordu: etkileşimler yavaşlıyor, fanlar hızlanıyordu. Motor artık onu ne uyandırırsa uyandırsın tek döngüde kalıyor.',
        ),
      },
    ],
  },
  {
    version: '1.5.5',
    date: '2026-11-23',
    title: t('One card on a phone.', 'Telefonda tek kart.'),
    changes: [
      {
        kind: 'fixed',
        page: 'card',
        text: t(
          'The first example shows one card where two do not fit side by side, centred on the two rows of colour. On a phone the cards used to stack, and the rows ran through the gap between them.',
          'İlk örnek, iki kartın yan yana sığmadığı yerde tek kart gösteriyor; kart iki renk şeridinin ortasında duruyor. Telefonda kartlar eskiden alt alta diziliyor, şeritler aralarındaki boşluktan geçiyordu.',
        ),
      },
    ],
  },
  {
    version: '1.5.4',
    date: '2026-11-23',
    title: t('A choice lights its own spot.', 'Seçim, kendi yerini aydınlatıyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'select',
        text: t(
          'Choosing an option lights the glass around that option only, and the light leaves with the list: a list on its way back into the button is no longer lit whole. Pressing the button to close the list lights the button alone. Dropdown Menu gets the same.',
          'Bir seçenek seçmek artık yalnızca o seçeneğin çevresindeki camı aydınlatıyor; ışık listeyle birlikte gidiyor: butona geri dönen liste artık baştan sona parlamıyor. Listeyi kapatmak için butona basmak yalnızca butonu aydınlatıyor. Dropdown Menu da aynısını alıyor.',
        ),
      },
    ],
  },
  {
    version: '1.5.3',
    date: '2026-11-23',
    title: t('A press lets light into the glass.', 'Basış, cama ışık salıyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'select',
        text: t(
          'Pressing the button lets light into the glass where the press lands. The light paints nothing: it brightens the glass\'s own colour; it lights the glass around that spot evenly, the near end of the list included, stays inside the button but spills a little past the edge of the open list, spreads and fades. Opened from the keyboard, it starts at the button\'s centre. The press that opens the list carries its light into it: the light grows with the list until it covers it whole, then fades. Presses that land before the last light has faded add up, so it grows brighter the more you press. Choosing an option lights the list where it lands, more softly. Dropdown Menu does the same. The list is now one surface from start to finish: it leaves the button already wearing the card\'s glass and the card\'s shadow, instead of the button\'s glass turning into a card once the neck lets go.',
          'Butona basmak, basılan noktadan camın içine ışık salıyor. Işık üstüne bir şey boyamıyor: camın kendi rengini parlatıyor; ışık o noktanın çevresindeki camı, listenin yakın ucu dahil, eşit aydınlatıyor, butonun dışına taşmıyor ama açık listenin kenarından biraz dışarı yansıyor, yayılıp sönüyor. Klavyeyle açılınca butonun ortasından başlıyor. Listeyi açan basışın ışığı listeyle birlikte büyüyor: bütün listeyi kaplayıp sönüyor. Önceki ışık sönmeden gelen basışlar üst üste biniyor; bastıkça daha çok parlıyor. Bir seçenek seçmek, listeyi basılan yerde daha sönük aydınlatıyor. Dropdown Menu da aynısını yapıyor. Liste artık baştan sona tek bir yüzey: butondan, kartın camını ve kartın gölgesini taşıyarak çıkıyor; eskiden butonun camı, boyun koptuktan sonra karta dönüşüyordu.',
        ),
      },
      {
        kind: 'improved',
        page: 'select',
        text: t(
          'The list closes faster, and the bridge between the button and the list is thinner. Dropdown Menu gets the same.',
          'Liste daha hızlı kapanıyor; butonla liste arasındaki köprü daha ince. Dropdown Menu da aynısını alıyor.',
        ),
      },
    ],
  },
  {
    version: '1.5.2',
    date: '2026-11-22',
    title: t('Lighter on every frame.', 'Her karede daha hafif.'),
    changes: [
      {
        kind: 'fixed',
        page: 'select',
        text: t(
          'Opening no longer stutters. The page behind the glass is uploaded once per opening instead of on every frame, the popup measures the page once per frame instead of after each of its own style writes, and it no longer reads its colours and sizes again while the list comes in. The drawing loop also stops once the motion has died out, where it used to run for seconds after. Closing is lighter too: it uploaded the page some twenty times as the button settled, and now does so once, when the motion ends. Dropdown Menu gets the same.',
          'Açılış artık takılmıyor. Camın arkasındaki sayfa her karede değil, açılış başına bir kez yükleniyor; açılır yüzey sayfayı kendi her stil yazısından sonra değil, kare başına bir kez ölçüyor; liste gelirken renklerini ve ölçülerini baştan okumuyor. Çizim döngüsü de hareket bitince duruyor; eskiden saniyelerce sürüyordu. Kapanış da hafifledi: buton yerine otururken sayfayı yirmi kadar kez yüklüyordu, artık hareket bitince bir kez yüklüyor. Dropdown Menu da aynısını alıyor.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'Scrolling costs far less. A clear glass that scrolls with the page keeps its picture of what lies behind it instead of reading the page again on every frame; it reads it again when a sticky or fixed element reaches it. If a script moves what lies behind as the page scrolls (parallax), `live` on Card or GlassLayer keeps the glass in step.',
          'Kaydırma artık çok daha ucuz. Sayfayla birlikte kayan şeffaf cam, arkasındakinin resmini her karede baştan okumak yerine saklıyor; yapışkan ya da sabit bir öğe ona ulaşınca yeniden okuyor. Sayfa kayarken arkadakini bir betik oynatıyorsa (paralaks), Card ya da GlassLayer üzerindeki `live` camı onunla aynı adımda tutuyor.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'Less work per frame for every component, with the same picture: a frame that would come out exactly as the one on screen is not drawn, a cursor moving far from a glass no longer redraws it, pixels outside the glass leave the shader early, an empty front layer is no longer uploaded, a hover or a state change no longer uploads a picture that came out the same, and colours are resolved once.',
          'Her bileşen için kare başına daha az iş, görüntü aynı: ekrandakiyle birebir aynı çıkacak kare çizilmiyor, camdan uzakta gezen imleç onu yeniden çizdirmiyor, camın dışındaki pikseller gölgelendiriciden erken çıkıyor, boş ön katman artık yüklenmiyor, üstüne gelme ya da durum değişimi aynı çıkan resmi yeniden yüklemiyor, renkler bir kez çözülüyor.',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'Slider, Switch and Checkbox now rest. Their drawing loop used to run on every frame for as long as the page was open, and three.js\'s own frame loop with it; both now stop when nothing moves and start again on a press, a key, a theme change or a cursor that changes their light. A cursor moving far from a control no longer redraws it.',
          'Slider, Switch ve Checkbox artık dinleniyor. Çizim döngüleri sayfa açık kaldıkça her karede çalışıyordu, three.js\'in kendi kare döngüsü de onunla birlikte; ikisi de artık hiçbir şey kıpırdamadığında duruyor, bir basışta, bir tuşta, tema değişiminde ya da ışıklarını değiştiren bir imleçte yeniden başlıyor. Kontrolden uzakta gezen imleç onu yeniden çizdirmiyor.',
        ),
      },
    ],
  },
  {
    version: '1.5.1',
    date: '2026-11-22',
    title: t('Behaviour from UI SDK.', 'Davranış UI SDK\'dan.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'Button, Tabs, Slider, Switch and Checkbox now take their behaviour (keyboard, focus, forms, ARIA) from UI SDK, as Select and Dropdown Menu do. They look and move as before, but now need `@ui-sdk/core` and `@ui-sdk/react`; the install command adds them.',
          'Button, Tabs, Slider, Switch ve Checkbox artık davranışını (klavye, odak, formlar, ARIA) Select ve Dropdown Menu gibi UI SDK\'dan alıyor. Görünüm ve hareket aynı; ama artık `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyuyorlar, kurulum komutu onları ekliyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'button',
        text: t(
          'Return a Promise from `onClick` and the button stays pending until it settles: no second press, and screen readers are told.',
          '`onClick`\'ten bir Promise döndürürsen buton, o sonuçlanana kadar beklemede kalıyor: ikinci basış yok, ekran okuyuculara da bildiriliyor.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'Tabs, Slider, Switch and Checkbox take a `name` and submit with the form around them.',
          'Tabs, Slider, Switch ve Checkbox bir `name` alıyor ve çevrelerindeki formla birlikte gönderiliyor.',
        ),
      },
    ],
  },
  {
    version: '1.5.0',
    date: '2026-11-22',
    title: t('Button Group and Dropdown Menu.', 'Button Group ve Dropdown Menu.'),
    changes: [
      {
        kind: 'improved',
        page: 'select',
        text: t(
          'The button now swells under the pointer and grows when pressed, as Button does. The neck thins more slowly before it snaps, and the snap no longer throws the button or the list out of place. The bridge no longer raises a ridge on the far edge of a small control, and small controls get a tighter bridge of their own. The label sways with the glass, and once the list is back inside, the button swells as if hovered and lets go.',
          'Buton artık Button gibi imleç altında şişiyor ve basınca büyüyor. Boyun kopmadan önce daha yavaş inceliyor; kopuş artık butonu ya da listeyi yerinden savurmuyor. Köprü artık küçük bir kontrolün uzak kenarında çıkıntı oluşturmuyor; küçük kontroller kendi dar köprüsünü alıyor. Etiket camla birlikte sallanıyor; liste içeri döndüğünde buton, üstüne gelinmiş gibi şişip bırakıyor.',
        ),
      },
      {
        kind: 'new',
        page: 'dropdown-menu',
        text: t(
          'Dropdown Menu: a list of actions that swells out of its button as one body of glass, with Select\'s stretch. Wrap a Button Group in it and the list pours out of the whole group, in its colour. Keyboard, focus and ARIA come from UI SDK.',
          'Dropdown Menu: Select\'in esnemesiyle, butonundan tek bir cam gövde olarak şişen eylem listesi. Bir Button Group\'u onunla sar; liste bütün grubun içinden, onun renginde dökülür. Klavye, odak ve ARIA UI SDK\'dan gelir.',
        ),
      },
      {
        kind: 'new',
        page: 'button-group',
        text: t(
          'Button Group: related actions share one body of glass, side by side or stacked, with separators and text; nest groups to set some apart. It wears Button\'s glass, tinted white unless you colour it, in three sizes.',
          'Button Group: ilişkili eylemler tek bir cam gövdeyi paylaşır; yan yana ya da üst üste, ayraç ve metinle; bazılarını ayırmak için grupları iç içe koy. Button\'ın camını taşır; sen boyamadıkça beyaz renkli camdır, üç boyutta.',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'Less work per frame. Moving the mouse no longer re-uploads every visible glass\'s textures on each frame: only the light is shaded again. A `live` Card reads the page behind it about 60 times a second instead of on every frame of a 120 Hz display, and skips the upload when the picture is the same. The look is unchanged.',
          'Kare başına daha az iş. Fareyi oynatmak artık görünen her camın dokularını her karede yeniden yüklemiyor: yalnızca ışık yeniden hesaplanıyor. `live` bir Card arkasındaki sayfayı 120 Hz bir ekranın her karesinde değil, saniyede yaklaşık 60 kez okuyor ve görüntü aynıysa yüklemeyi atlıyor. Görünüm değişmedi.',
        ),
      },
    ],
  },
  {
    version: '1.4.2',
    date: '2026-11-22',
    title: t('Slide to Confirm gets a short, chunky size.', 'Slide to Confirm\'e kısa ve şişko bir boyut geldi.'),
    changes: [
      {
        kind: 'improved',
        page: 'slide-to-confirm',
        text: t(
          'New `xl` size: a 96 px track with an 88 px thumb, made for narrow widths.',
          'Yeni `xl` boyutu: dar genişlikler için 96 px ray ve 88 px topuz.',
        ),
      },
    ],
  },
  {
    version: '1.4.1',
    date: '2026-11-22',
    title: t('Select wears Button and Card glass.', 'Select, Button ve Card camını giydi.'),
    changes: [
      {
        kind: 'improved',
        page: 'select',
        text: t(
          'The button now has Button\'s glass. The open list has Card\'s frost with no light of its own, a thin line at the edge and a soft shadow beneath. The stretch between them stays. GlassPopup gets the same look.',
          'Buton artık Button\'ın camını taşıyor. Açık listede Card\'ın buzlu camı var; kendi ışığı yok, kenarda ince bir çizgi, altında yumuşak bir gölge var. Aralarındaki esneme korunuyor. GlassPopup da aynı görünümü aldı.',
        ),
      },
    ],
  },
  {
    version: '1.4.0',
    date: '2026-11-22',
    title: t('Select: a list that stretches out of its button.', 'Select: butonundan esneyerek çıkan liste.'),
    changes: [
      {
        kind: 'new',
        page: 'select',
        text: t(
          'Select: the list swells out of the whole button as one body of glass, a neck stretches between them and snaps, and closing plays the same motion backwards. Keyboard, focus and ARIA come from UI SDK.',
          'Select: liste butonun tamamından tek bir cam gövde olarak şişer, aralarında bir boyun esneyip kopar ve kapanış aynı hareketi tersine oynatır. Klavye, odak ve ARIA UI SDK\'dan gelir.',
        ),
      },
      {
        kind: 'new',
        page: 'select',
        text: t(
          'GlassPopup, the building block behind it: put the same stretch on your own menu or popover.',
          'Arkasındaki yapı taşı GlassPopup: aynı esnemeyi kendi menüne ya da popover\'ına koy.',
        ),
      },
    ],
  },
  {
    version: '1.3.12',
    date: '2026-11-22',
    title: t('Examples are held back.', 'Örnekler şimdilik kaldırıldı.'),
    changes: [
      {
        kind: 'removed',
        text: t(
          'The Examples sections on the component pages are held back for now; a quiet stage with a fine grid stands in their place.',
          'Bileşen sayfalarındaki Örnekler bölümleri şimdilik kaldırıldı; yerlerinde ince bir ızgaralı sade bir alan duruyor.',
        ),
      },
    ],
  },
  {
    version: '1.3.11',
    date: '2026-11-22',
    title: t('The wordmark reads LiquidGlass Interfaces.', 'Logo artık LiquidGlass Interfaces yazıyor.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'The header and footer wordmark gains "Interfaces", set light like "Liquid".',
          'Üst ve alt bilgideki logoya "Liquid" gibi ince yazılmış "Interfaces" eklendi.',
        ),
      },
    ],
  },
  {
    version: '1.3.10',
    date: '2026-11-19',
    title: t('Dark text on a light badge.', 'Açık renkli rozette koyu yazı.'),
    changes: [
      {
        kind: 'fixed',
        page: 'badge',
        text: t(
          'A `text-*` class on the badge now always wins over its built-in white. Dark text on a light badge stayed white before: the Live badge in the examples was white on white.',
          'Rozete verilen `text-*` sınıfı artık yerleşik beyazı her zaman ezer. Açık renkli rozette koyu yazı önceden beyaz kalıyordu: örneklerdeki Live rozeti beyaz üstüne beyazdı.',
        ),
      },
    ],
  },
  {
    version: '1.3.9',
    date: '2026-11-19',
    title: t('Shorter URLs, without the glass- prefix.', 'glass- öneki olmadan, daha kısa URL\'ler.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'Component pages and registry items lose the `glass-` prefix: `/docs/button`, `/r/button.json`. The old addresses redirect.',
          'Bileşen sayfaları ve registry öğeleri `glass-` önekini bıraktı: `/docs/button`, `/r/button.json`. Eski adresler yönlendirilir.',
        ),
      },
      {
        kind: 'improved',
        page: 'tabs',
        text: t('The icons example uses the plain lens, with no colour of its own.', 'İkonlu örnek artık kendi rengi olmayan sade merceği kullanıyor.'),
      },
    ],
  },
  {
    version: '1.3.8',
    date: '2026-11-19',
    title: t('Your colour on Slider, Switch and Checkbox.', 'Slider, Switch ve Checkbox\'ta kendi rengin.'),
    changes: [
      {
        kind: 'improved',
        page: 'slider',
        text: t('A `color` prop for the filled part of the track. The examples are now the slider in a few colours, nothing else.', 'Rayın dolu kısmı için `color` prop\'u. Örnekler artık yalnızca birkaç renkte kaydırıcı.'),
      },
      {
        kind: 'improved',
        page: 'switch',
        text: t('A `color` prop for the track while on. The examples are now the switch in a few colours, nothing else.', 'Açıkken rayın rengi için `color` prop\'u. Örnekler artık yalnızca birkaç renkte anahtar.'),
      },
      {
        kind: 'improved',
        page: 'checkbox',
        text: t('A `color` prop for the box while checked. The examples are now the checkbox in a few colours, nothing else.', 'İşaretliyken kutunun rengi için `color` prop\'u. Örnekler artık yalnızca birkaç renkte onay kutusu.'),
      },
    ],
  },
  {
    version: '1.3.7',
    date: '2026-11-19',
    title: t('Badges in more colours.', 'Daha çok renkte rozetler.'),
    changes: [
      {
        kind: 'improved',
        page: 'badge',
        text: t(
          'Three more examples: a palette of six colours, a rose sale badge on a product and an orange badge on a dock item.',
          'Üç örnek daha: altı renkli bir palet, bir ürünün üstünde gül rengi indirim rozeti ve bir dock öğesinin üstünde turuncu rozet.',
        ),
      },
    ],
  },
  {
    version: '1.3.6',
    date: '2026-11-19',
    title: t('Glass sees hairlines.', 'Cam ince çizgileri görür.'),
    changes: [
      {
        kind: 'fixed',
        text: t(
          'Clear glass now bends 1 px lines behind it (dividers, grid lines). They were left out of the picture, so the glass looked filled over a fine grid.',
          'Berrak cam artık arkasındaki 1 piksellik çizgileri (ayraçlar, ızgara çizgileri) de büker. Bunlar görüntüye girmiyordu; ince bir ızgaranın üstünde cam dolu görünüyordu.',
        ),
      },
      {
        kind: 'improved',
        page: 'button',
        text: t(
          'The Play example is fully clear (`tint={0}`): only the bent grid shows through.',
          'Play örneği tamamen şeffaf (`tint={0}`): içinden yalnızca bükülen ızgara görünür.',
        ),
      },
    ],
  },
  {
    version: '1.3.5',
    date: '2026-11-19',
    title: t('One light for every glass.', 'Bütün camlarda tek ışık.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'The rim light leans towards the cursor on Tabs, Badge, Slider, Switch and Checkbox too, as it does on Button. Card stays unlit.',
          'Kenar ışığı artık Tabs, Badge, Slider, Switch ve Checkbox\'ta da Button\'daki gibi imlece doğru yatar. Card ışıksız kalır.',
        ),
      },
    ],
  },
  {
    version: '1.3.4',
    date: '2026-11-19',
    title: t('Widgets made of Card.', 'Card\'dan yapılmış widget\'lar.'),
    changes: [
      {
        kind: 'improved',
        page: 'card',
        text: t(
          'A new example in place of the notification: an activity ring, a battery list and a now-playing card over a still wallpaper of plain CSS. It scales down to fit a phone.',
          'Bildirim örneğinin yerine yeni bir örnek: düz CSS\'ten durağan bir duvar kâğıdının üstünde bir hareket halkası, bir pil listesi ve çalan parça kartı. Telefona sığacak şekilde küçülür.',
        ),
      },
    ],
  },
  {
    version: '1.3.3',
    date: '2026-11-19',
    title: t('More examples, and news that only means new components.', 'Daha fazla örnek; yenilik artık yalnız yeni bileşen demek.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'No gradients in the examples any more. Backdrops are flat colour and plain DOM: discs under the scrim, ruled lines behind the square corners, a grid drawn cell by cell on the Button page, solid tiles and bands behind the badges, and a stepped edge blur on the Card rows.',
          'Örneklerde artık gradyan yok. Zeminler düz renk ve sade DOM: örtünün altında diskler, köşeli butonların arkasında yatay çizgiler, Button sayfasında hücre hücre çizilen ızgara, rozetlerin arkasında düz karolar ve bantlar, Card satırlarında kademeli kenar bulanıklığı.',
        ),
      },
      {
        kind: 'improved',
        page: 'badge',
        text: t(
          'Three examples: your own colours, clearer glass over a colourful backdrop (`tint`, `speed`, a wider badge), and a badge inline next to a label.',
          'Üç örnek: kendi renklerin, renkli bir zeminde daha berrak cam (`tint`, `speed`, daha geniş rozet) ve bir etiketin yanında satır içi rozet.',
        ),
      },
      {
        kind: 'improved',
        page: 'slider',
        text: t('Examples for the four sizes, a range of its own with `min`, `max` and `step`, icons, and clear glass at rest.', 'Dört boyut, `min`, `max` ve `step` ile kendi aralığı, ikonlar ve dururken berrak cam için örnekler.'),
      },
      {
        kind: 'improved',
        page: 'switch',
        text: t('Examples: a settings list with a disabled switch, the three sizes and the label on either side.', 'Örnekler: devre dışı bir anahtar içeren ayar listesi, üç boyut ve iki yandaki etiket.'),
      },
      {
        kind: 'improved',
        page: 'checkbox',
        text: t('Examples: a list of choices with descriptions, both shapes in three sizes and a disabled box.', 'Örnekler: açıklamalı bir seçim listesi, üç boyutta iki biçim ve devre dışı bir kutu.'),
      },
      {
        kind: 'improved',
        text: t(
          'Versions have two levels. A version (v1.3) is announced when it adds a component; the fixes and refinements after it are its patch releases (v1.3.1, v1.3.2…), folded under it in the changelog. The site shows the version, the New pill marks only the components of the latest one, and the Updated pill is gone.',
          'Sürümler artık iki katmanlı. Bir sürüm (v1.3) bileşen eklediğinde duyurulur; ardından gelen düzeltme ve iyileştirmeler onun alt sürümleridir (v1.3.1, v1.3.2…) ve sürüm notlarında onun altında katlanır. Site sürümü gösterir, Yeni etiketi yalnız son sürümün bileşenlerini işaretler, Güncellendi etiketi kalktı.',
        ),
      },
    ],
  },
  {
    version: '1.3.2',
    date: '2026-11-19',
    title: t('Numbers roll to their new value.', 'Rakamlar yeni değerine kayarak geçiyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'tabs',
        text: t(
          'In the Tabs examples the figure above the control rolls to its new value with NumberFlow instead of swapping. The examples now import `@number-flow/react`; the component itself still needs no package.',
          'Tabs örneklerinde kontrolün üstündeki rakam, yer değiştirmek yerine NumberFlow ile yeni değerine kayıyor. Örnekler artık `@number-flow/react` içe aktarıyor; bileşenin kendisi hâlâ paket istemiyor.',
        ),
      },
      {
        kind: 'improved',
        text: t('The counts in the changelog filters animate as the filters change.', 'Değişiklik günlüğü filtrelerindeki sayılar, filtre değiştikçe animasyonla güncelleniyor.'),
      },
    ],
  },
  {
    version: '1.3.1',
    date: '2026-11-19',
    title: t('Bigger, clearer examples.', 'Daha büyük, daha anlaşılır örnekler.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'The examples for Button, Action Button, Tabs, Badge, Slide to Confirm and Card show the component at a larger size in a scene of its own, with no boxed card around it. What sits behind the clear glass is plain CSS and text: no pictures, no SVG.',
          'Button, Action Button, Tabs, Badge, Slide to Confirm ve Card örnekleri bileşeni daha büyük ve kendi sahnesinde gösteriyor; etrafında kutu yok. Berrak camın arkasında yalnız düz CSS ve yazı var: görsel yok, SVG yok.',
        ),
      },
    ],
  },
  {
    version: '1.3.0',
    date: '2026-11-19',
    title: t('Slider, Switch and Checkbox are back.', 'Slider, Switch ve Checkbox geri döndü.'),
    changes: [
      { kind: 'new', page: 'slider', text: t('The range slider of the first previews: a glass pill that opens into a wide lens while held.', 'İlk önizlemelerdeki aralık kaydırıcısı: basılı tutunca geniş bir merceğe açılan cam hap.') },
      { kind: 'new', page: 'switch', text: t('The switch of the first previews: its knob swells into clear glass as it crosses the track.', 'İlk önizlemelerdeki anahtar: topuzu rayı geçerken berrak cama şişer.') },
      { kind: 'new', page: 'checkbox', text: t('The checkbox of the first previews: always under a cap of clear glass.', 'İlk önizlemelerdeki onay kutusu: hep berrak bir cam kapağın altında.') },
    ],
  },
  {
    version: '1.2.2',
    date: '2026-11-19',
    title: t('A softer, deeper shadow under Card.', 'Card\'ın altında daha yumuşak, daha derin bir gölge.'),
    changes: [
      {
        kind: 'fixed',
        page: 'card',
        text: t(
          'Card\'s drop shadow is two soft layers (16.5 px and 26.4 px down, 8% black each), the same at every card size.',
          'Card\'ın gölgesi iki yumuşak katman (16.5 px ve 26.4 px aşağıda, her biri %8 siyah); her kart boyutunda aynı.',
        ),
      },
      {
        kind: 'improved',
        page: 'card',
        text: t(
          'In the example, the rows of colour blur progressively as they reach either end, and the shadow is no longer cut off.',
          'Örnekte renk sıraları iki uca yaklaştıkça kademeli olarak bulanıklaşıyor ve gölge artık kesilmiyor.',
        ),
      },
      {
        kind: 'improved',
        text: t('Page titles, landing headings and the wordmark are set in Cal Sans.', 'Sayfa başlıkları, ana sayfa başlıkları ve logo yazısı Cal Sans ile yazılıyor.'),
      },
      {
        kind: 'removed',
        text: t(
          'The number and verb tags ("01 · Press") on the component tiles, the docs pages and the header menu.',
          'Bileşen kutularındaki, doküman sayfalarındaki ve üst menüdeki numara ve fiil etiketleri ("01 · Bas").',
        ),
      },
    ],
  },
  {
    version: '1.2.1',
    date: '2026-11-19',
    title: t('Flat resting pill for Tabs.', 'Tabs için düz bir duran hap.'),
    changes: [
      {
        kind: 'fixed',
        page: 'tabs',
        text: t(
          'The resting pill has no shadow, like a plain shadcn tab; the examples are back to their first versions.',
          'Duran hapın gölgesi yok, sade bir shadcn sekmesi gibi; örnekler ilk hallerine döndü.',
        ),
      },
    ],
  },
  {
    version: '1.2.0',
    date: '2026-11-19',
    title: t('Card brings back its radial rim.', 'Card radyal kenarına geri dönüyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'card',
        text: t(
          'Card\'s glass is the first card\'s again: the rim pulls what is behind towards the centre, deep and wide, and a 5 px frost blurs the bent picture, under a 70% tint (white on a light page, black on a dark one) and a 1.3 px white line. It is drawn by the WebGL glass, so it now looks the same in Safari, Firefox and on phones. Your `tint`, `blur` and `optics` still override it.',
          'Card\'ın camı yeniden ilk kartınki: kenar arkada kalanı merkeze doğru, derin ve geniş çeker; 5 px buz bükülmüş görüntüyü bulanıklaştırır; üstünde %70 ton (açık sayfada beyaz, koyu sayfada siyah) ve 1.3 px beyaz bir çizgi var. WebGL camla çizildiği için artık Safari\'de, Firefox\'ta ve telefonlarda da aynı görünür. `tint`, `blur` ve `optics` hâlâ bunun üstüne yazar.',
        ),
      },
    ],
  },
  {
    version: '1.1.4',
    date: '2026-11-19',
    title: t('A glass thumb for Slide to Confirm.', 'Slide to Confirm için cam bir tutamaç.'),
    changes: [
      {
        kind: 'improved',
        page: 'slide-to-confirm',
        text: t(
          'The thumb is drawn by the same glass as Button in every state, not only while it moves: frosted white glass with the chevron at rest and with the spinner while pending, and glass in the fill\'s colour with the check once it succeeds. Without WebGL2 or with reduced motion it stays a flat white disc.',
          'Tutamaç artık yalnızca hareket ederken değil, her hâlde Button\'la aynı camla çiziliyor: beklerken okla, yüklenirken dönen simgeyle buzlu beyaz cam; başarınca tikle, dolgunun renginde cam. WebGL2 yoksa ya da hareket azaltılmışsa düz beyaz bir disk olarak kalır.',
        ),
      },
    ],
  },
  {
    version: '1.1.3',
    date: '2026-11-18',
    title: t('A new look for Card.', 'Card için yeni bir görünüm.'),
    changes: [
      {
        kind: 'improved',
        page: 'card',
        text: t(
          'Card has a new default glass: a lighter 3.5 px frost with more vivid colour, a 68% white tint on light pages and 79% black on dark ones, a hairline of white at the rim, and a tighter bend with a slight colour split. The face carries no light or shadow. Your `tint`, `blur` and `optics` still override it.',
          'Card\'ın varsayılan camı yenilendi: daha hafif 3.5 px buz ve daha canlı renk, açık sayfada %68 beyaz, koyu sayfada %79 siyah ton, kenarda kıl inceliğinde beyaz bir çizgi ve hafif renk ayrışmalı daha sıkı bir bükülme. Yüzde ışık ya da gölge yok. `tint`, `blur` ve `optics` hâlâ bunun üstüne yazar.',
        ),
      },
      {
        kind: 'new',
        page: 'card',
        text: t(
          'GlassOptics: `dark` gives dark glass its own tint and rim line.',
          'GlassOptics: `dark`, koyu cama kendi tonunu ve kenar çizgisini verir.',
        ),
      },
    ],
  },
  {
    version: '1.1.2',
    date: '2026-11-18',
    title: t(
      'Shorter names in the docs, and a site built on shadcn/ui that works with a keyboard, a screen reader and a phone.',
      'Dokümanda kısa adlar ve klavyeyle, ekran okuyucuyla, telefonla çalışan, shadcn/ui üstüne kurulu bir site.',
    ),
    changes: [
      {
        kind: 'improved',
        text: t(
          'The docs say Button, Action Button, Tabs, Badge, Slide to Confirm and Card. The site is Liquid Glass already; the prefix stays in the code (`GlassButton`).',
          'Doküman artık Button, Action Button, Tabs, Badge, Slide to Confirm ve Card diyor. Site zaten Liquid Glass; ön ek kodda kalıyor (`GlassButton`).',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'The site chrome is shadcn/ui in the site\'s own look: the header menus, the phone menu, the Preview / Code and package-manager tabs, the release filters and the props tables.',
          'Site arayüzü, sitenin kendi görünümüyle shadcn/ui: header menüleri, telefon menüsü, Önizleme / Kod ve paket yöneticisi sekmeleri, sürüm filtreleri ve prop tabloları.',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'Keyboard: Tab from an open header menu goes into it, the tabs answer the arrow keys, and the phone menu keeps focus inside and gives it back when it closes.',
          'Klavye: açık bir header menüsünden Tab içine girer, sekmeler ok tuşlarına yanıt verir; telefon menüsü odağı içinde tutar ve kapanınca geri verir.',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'Screen readers: only the page you are on is announced as current, landmarks on Turkish pages have Turkish names, and copying says "Copied".',
          'Ekran okuyucular: yalnız bulunduğun sayfa "geçerli" diye okunur, Türkçe sayfalardaki bölgelerin adı Türkçe ve kopyalayınca "Kopyalandı" denir.',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'Small grey text, release labels and code comments reach 4.5:1 contrast in both themes.',
          'Küçük gri metinler, sürüm etiketleri ve kod yorumları iki temada da 4.5:1 kontrasta ulaşıyor.',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'Phones: the install command wraps instead of hiding its end, the release filters move to a second row, and the component picker no longer zooms the page on iOS.',
          'Telefonda: kurulum komutu sonunu gizlemek yerine alt satıra iniyor, sürüm filtreleri ikinci satıra geçiyor ve bileşen seçici iOS\'ta sayfayı yakınlaştırmıyor.',
        ),
      },
      {
        kind: 'fixed',
        text: t('With reduced motion, arrows no longer slide and chevrons flip without turning.', 'Hareketi azalt açıkken oklar kaymıyor; açılır oklar dönmeden yön değiştiriyor.'),
      },
    ],
  },
  {
    version: '1.1.1',
    date: '2026-11-18',
    title: t('The tabs lens takes the corners of your options.', 'Sekme merceği seçeneklerinin köşelerini alıyor.'),
    changes: [
      {
        kind: 'fixed',
        page: 'tabs',
        text: t(
          'GlassLens takes its corners from the highlight: rectangular options (`rounded-lg`) get a rounded-rectangle lens instead of a pill, its corners grow as it swells, and between options of different sizes they travel with the size. GlassTabs keeps its pill.',
          'GlassLens köşelerini vurgudan alıyor: dikdörtgen seçeneklere (`rounded-lg`) hap yerine köşeleri yuvarlatılmış dikdörtgen bir mercek geliyor; köşeler mercek şiştikçe büyüyor, farklı boyuttaki seçenekler arasında boyutla birlikte geçiyor. GlassTabs hap olarak kalıyor.',
        ),
      },
    ],
  },
  {
    version: '1.1.0',
    date: '2026-11-18',
    title: t('GlassCard is back, a 64 px glass button, and a quieter site.', 'GlassCard geri döndü, 64 px cam buton ve daha sade bir site.'),
    changes: [
      {
        kind: 'new',
        page: 'card',
        text: t(
          'GlassCard: a card of frosted glass that holds your content. As on the 0.x card, its face blurs (`blur`, 5 px) and tints (`tint`, 60%) what is behind, its rim bends it, and it stays still under the pointer. Rebuilt on the shared engine, so it works in every browser with WebGL2.',
          'GlassCard: içeriğini tutan buzlu cam kart. 0.x kartındaki gibi yüzü arkasında kalanı bulanıklaştırır (`blur`, 5 px) ve tonlar (`tint`, %60), kenarı onu büker; imlecin altında büyümez. Ortak motorun üstüne yeniden kuruldu; WebGL2 olan her tarayıcıda çalışır.',
        ),
      },
      {
        kind: 'improved',
        page: 'card',
        text: t(
          'GlassLayer: `blur` frosts what clear glass shows, and `swell={false}` keeps the glass still under the pointer. GlassCard uses both; every other glass looks as before.',
          'GlassLayer: `blur` berrak camın gösterdiğini buzlar, `swell={false}` camı imlecin altında sabit tutar. GlassCard ikisini de kullanır; diğer camların görünümü değişmedi.',
        ),
      },
      {
        kind: 'improved',
        page: 'button',
        text: t('`size="xl"`: a 64 px glass button for the one action a page is about.', '`size="xl"`: sayfanın asıl eylemi için 64 px cam buton.'),
      },
      {
        kind: 'improved',
        page: 'button',
        text: t(
          'The clear-glass example is a larger button on a quiet grid and nothing else: the lines bending at its rim are what you see first.',
          'Berrak cam örneği artık sade bir ızgaranın ortasında büyük bir buton, başka bir şey yok: ilk gördüğün, kenarında bükülen çizgiler.',
        ),
      },
      {
        kind: 'improved',
        page: 'button',
        text: t(
          'The square-corners example sits on fine diagonal lines instead of a blue grid, so the Press demo keeps the site’s only grid.',
          'Köşeli örnek artık mavi ızgara yerine ince çapraz çizgilerin üstünde; sitenin tek ızgarası Press demosunda kalıyor.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'The home page is quiet again: neutral stages, no light effects, and colour only inside the demos, where the glass bends it.',
          'Ana sayfa yeniden sade: nötr sahneler, ışık efekti yok; renk yalnız camın büktüğü demoların içinde.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'The language switch moved to the footer, so the header keeps only what gets you around.',
          'Dil seçimi alt bilgiye taşındı; üst bar yalnız gezinmeye yarayanları tutuyor.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'Release notes: filters show how many changes each kind has, and a pill in the sidebar now means something (New for this minor line, Updated for the latest release).',
          'Sürüm notları: filtreler her türde kaç değişiklik olduğunu gösteriyor; kenar çubuğundaki etiket artık bir şey anlatıyor (bu sürüm hattı için Yeni, son sürüm için Güncel).',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'On phones the menu opened as a thin strip under the bar; it fills the screen again. The "What\'s new" row on component pages fits phones, and at tablet widths the version badge no longer sits under the menu.',
          'Telefonda menü, barın altında ince bir şerit olarak açılıyordu; artık yine tüm ekranı kaplıyor. Bileşen sayfalarındaki yenilikler satırı telefona sığıyor; tablet genişliğinde sürüm etiketi artık menünün altında kalmıyor.',
        ),
      },
      {
        kind: 'fixed',
        text: t('Versions and dates in the release notes are easier to read.', 'Sürüm notlarındaki sürüm numaraları ve tarihler daha kolay okunuyor.'),
      },
    ],
  },
  {
    version: '1.0.1',
    date: '2026-11-18',
    title: t('A centred arrow in the action droplet.', 'Eylem damlasında ortalanmış ok.'),
    changes: [
      {
        kind: 'fixed',
        page: 'action-button',
        text: t('The arrow sits optically centred in the droplet.', 'Ok, damlanın tam ortasında (optik olarak ortalı) duruyor.'),
      },
    ],
  },
  {
    version: '1.0.0',
    date: '2026-11-18',
    title: t(
      'Five components, one verb each, drawn by one zero-dependency WebGL2 engine.',
      'Her biri tek fiilli beş bileşen; hepsini bağımlılıksız tek bir WebGL2 motoru çiziyor.',
    ),
    changes: [
      { kind: 'new', page: 'button', text: t('A clear or tinted glass button that swells under the pointer.', 'İmlecin altında şişen, şeffaf ya da renkli cam buton.') },
      { kind: 'new', page: 'action-button', text: t('An async action whose arrow droplet melts into the body when pressed.', 'Basınca ok damlası gövdeye eriyen asenkron eylem butonu.') },
      { kind: 'new', page: 'tabs', text: t('The selection travels between options as a lens (GlassLens included).', 'Seçim, seçenekler arasında bir mercek olarak kayar (GlassLens dahil).') },
      { kind: 'new', page: 'badge', text: t('A badge whose text flows through the glass.', 'Yazısı camın içinden akan rozet.') },
      { kind: 'new', page: 'slide-to-confirm', text: t('Drag a glass thumb to the end to run one deliberate action.', 'Tek bir bilinçli eylem için cam tutamağı sona kadar sürükle.') },
      { kind: 'new', page: 'installation', text: t('A shadcn registry: one command copies the exact files into components/liquid-glass/.', 'shadcn kaydı: tek komut birebir dosyaları components/liquid-glass/ içine kopyalar.') },
      { kind: 'new', page: 'ai', text: t('llms.txt, Markdown for every page and an agent skill, generated from the same docs.', 'Aynı dokümandan üretilen llms.txt, her sayfanın Markdown hâli ve bir ajan skill\'i.') },
      { kind: 'new', text: t('Bilingual documentation (English and Turkish) with release notes.', 'Sürüm notlarıyla birlikte iki dilli (İngilizce ve Türkçe) doküman.') },
      { kind: 'improved', text: t('The engine is shared: one WebGL2 context draws every glass surface and sleeps when nothing moves.', 'Motor ortak: tek WebGL2 bağlamı tüm cam yüzeyleri çizer, hiçbir şey kıpırdamıyorsa uyur.') },
      { kind: 'removed', text: t('GlassCard, the slider and the form controls of the 0.x previews. The kit is now five components.', '0.x önizlemelerindeki GlassCard, kaydırıcı ve form kontrolleri. Kit artık beş bileşen.') },
    ],
  },
]
