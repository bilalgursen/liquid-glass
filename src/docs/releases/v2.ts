import { t, type Release } from '../types.ts'

export const RELEASES_V2: Release[] = [
  {
    version: '2.4.8',
    date: '2026-12-03',
    title: t('Toast: at the top right, and the same stack at the bottom.', 'Toast: sağ üstte, altta da aynı yığın.'),
    changes: [
      {
        kind: 'improved',
        page: 'toast',
        text: t(
          'Toasts now arrive at the top right of the screen: `GlassToaster` stands at `side="top"` and `align="end"` unless you say otherwise (it stood at the middle of the bottom edge; `side="bottom" align="center"` keeps it there).',
          'Bildirimler artık ekranın sağ üstünden geliyor: `GlassToaster`, aksini söylemedikçe `side="top"` ve `align="end"` ile durur (önceden alt kenarın ortasındaydı; `side="bottom" align="center"` onu orada tutar).',
        ),
      },
      {
        kind: 'improved',
        page: 'toast',
        text: t(
          'A stack at the bottom of the screen now looks as it does at the top: the newest toast on top and the ones behind it showing 10 px under it, where they used to show over it. The pile stands on its place, so the newest is lifted by the ones under it and nothing reaches past the gap to the edge. Opened, the list reads downwards too, under its header: the newest first, the rest below. The header follows the list as toasts come and go and stays where it was while a list is cleared, a toast on its way out keeps its place, and Show less folds into an arrow that points down, towards the pile.',
          'Ekranın altındaki yığın artık üstteki gibi görünüyor: en yeni bildirim üstte, arkasındakiler onun altından 10 px taşıyor; önceden üstünden taşıyorlardı. Yığın yerinin üstüne oturuyor: en yeni bildirimi altındakiler yukarı kaldırıyor ve hiçbir şey kenardaki boşluğa taşmıyor. Açılınca liste de başlığının altında aşağı doğru okunuyor: önce en yenisi, altında ötekiler. Başlık, bildirimler gelip giderken listeyi izliyor ve liste temizlenirken olduğu yerde kalıyor; giden bildirim yerini koruyor, Daha az göster de yığına doğru, aşağı bakan bir oka katlanıyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'toast',
        text: t(
          'The header of an open list now stands on a row that frosts the page behind it, with the blur the toasts and Dialog\'s pane have (10.25 px, set by `blur`): a row 44 px tall with round ends and nothing else of glass, no tint, no line, no bend, no light and no shadow. The list\'s name reads on it over text and colour, in the tone of the page.',
          'Açık listenin başlığı artık arkasındaki sayfayı buzlayan bir satırın üstünde duruyor; bulanıklık, bildirimlerin ve Dialog panosunun bulanıklığı (10,25 px, `blur` ile ayarlanır): 44 px boyunda, uçları yuvarlak bir satır ve camdan başka hiçbir şey taşımıyor; ton yok, çizgi yok, bükme yok, ışık yok, gölge yok. Listenin adı, sayfanın tonunda, yazının ve rengin üstünde okunuyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'toast',
        text: t(
          'On a page that sets `interpolate-size: allow-keywords` (this site does), the toasts behind the newest were measured as tall as the newest: after a one-line toast arrived, the two-line toasts behind it stood cut to its height in the open list, their text against the edge, and a short toast behind a tall one stood too tall. UI SDK measures a toast by setting its height to `auto` for a moment; with that setting the toast\'s height began a transition towards `auto`, and what was read was the height it started from. The stack now keeps `interpolate-size: numeric-only` for itself, so every toast is measured at its own height.',
          '`interpolate-size: allow-keywords` kullanan bir sayfada (bu site kullanıyor) en yeni bildirimin arkasındakiler onun boyunda ölçülüyordu: tek satırlık bir bildirim gelince arkasındaki iki satırlık bildirimler açık listede onun boyuna kesiliyor, yazıları kenara yapışıyordu; uzun bir bildirimin arkasındaki kısa bildirim de fazla uzun duruyordu. UI SDK bir bildirimi, boyunu bir an için `auto` yaparak ölçüyor; o ayarla bildirimin boyu `auto`ya doğru bir geçişe başlıyor ve okunan değer geçişin başladığı boy oluyordu. Yığın artık kendi içinde `interpolate-size: numeric-only` tutuyor; her bildirim kendi boyunda ölçülüyor.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'The Save Children band above the header now stands on the landing page only; the docs, the changelog and the sponsors page begin with the header.',
          'Başlığın üstündeki Çocukları kurtar bandı artık yalnızca ana sayfada duruyor; doküman, sürüm notları ve sponsorlar sayfası başlıkla başlıyor.',
        ),
      },
    ],
  },
  {
    version: '2.4.7',
    date: '2026-12-03',
    title: t('The landing page: nothing of the old page stays behind the band.', 'Ana sayfa: bandın ardında eski sayfadan bir şey kalmıyor.'),
    changes: [
      {
        kind: 'fixed',
        text: t(
          'After the band had crossed, the landing page\'s text could stay on the docs for about half a second, unbending as it faded. The turn ends once the band\'s front has left the screen, while the page\'s lean, which is a picture of the landing page, was kept until the page had been let go: only the turn\'s cut kept the docs clear of it. It showed whenever the page was let go over longer than the band takes to cross, as it now is. The lean ends with the turn now: when the band has crossed, on a press, a scroll or a key that ends it early, and when the docs arrive late.',
          'Bant geçtikten sonra ana sayfanın yazısı dokümanın üstünde yarım saniye kadar kalabiliyor, düzelerek soluyordu. Dönüş, bandın ön kenarı ekrandan çıkınca bitiyor; sayfanın bükülmesi ise ana sayfanın bir resmi ve sayfa bırakılana kadar tutuluyordu: dokümanı ondan yalnızca dönüşün kesimi koruyordu. Sayfa, bandın geçişinden uzun sürede bırakıldığında görünüyordu; şimdi öyle bırakılıyor. Bükülme artık dönüşle birlikte bitiyor: bant geçtiğinde, dönüşü erken bitiren bir basışta, kaydırmada ya da tuşta ve doküman geç geldiğinde.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'The turn has new numbers, tuned by hand. The slide draws the page in, late in the pull and soft around the slide, and the page no longer stands still once the slide has ended: it goes on leaning in for the second and a half it waits, is struck further in when the docs are there (a sixth of a second), and as the band comes a ripple leaves the slide through the landing page. The page is let go over 1.2 s while the band crosses in 1.7 s. The band is wider and brighter, and its ends trail further behind its middle.',
          'Dönüşün sayıları elle yeniden ayarlandı. Kaydırma sayfayı içe çekiyor, çekişin sonuna doğru ve kaydırmanın çevresinde yumuşayarak; kaydırma bitince de sayfa artık yerinde durmuyor: beklediği bir buçuk saniye boyunca bükülmeyi sürdürüyor, doküman hazır olunca bir vuruşla daha da içe oturuyor (saniyenin altıda biri) ve bant gelirken kaydırmadan çıkan bir dalga ana sayfanın içinden geçiyor. Bant 1,7 saniyede geçerken sayfa 1,2 saniyede bırakılıyor. Bant daha geniş ve daha parlak; uçları ortasının daha gerisinden geliyor.',
        ),
      },
      {
        kind: 'new',
        page: 'toast',
        text: t(
          '`leanPage`, the lean alone in `glass-gather.ts`, can go further and can ripple. `lean()` takes up to 2 (1 is as far as a toast draws the page in), and `ripple(along, strength)` places the crest of the ripple yourself: how far out of the point it is, as a share of the field, and how strong. A toast\'s own lean is as it was.',
          '`glass-gather.ts` içindeki yalın bükülme `leanPage` artık daha ileri gidebiliyor ve dalga da çıkarabiliyor. `lean()` 2\'ye kadar değer alıyor (1, bir bildirimin sayfayı çektiği kadardır); `ripple(along, strength)` ise dalganın tepesini senin yerleştirmeni sağlıyor: noktadan ne kadar uzakta olduğunu alanın payı olarak, bir de gücünü veriyorsun. Bildirimin kendi bükülmesi olduğu gibi duruyor.',
        ),
      },
    ],
  },
  {
    version: '2.4.6',
    date: '2026-12-03',
    title: t('Slide to Confirm: the label shimmers.', 'Slide to Confirm: etiket ışıldıyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'slide-to-confirm',
        text: t(
          'The label of the slide is now dim, and a band of light crosses it from left to right every two seconds (motion-primitives\' Text Shimmer at its defaults: light grey to black on a light page, grey to white on a dark one). It shimmers at rest and goes on while the thumb is dragged: the clear glass bends the band with the label it passes, and the fill covers both behind the thumb, where the label is written on it as before. It stops once the track has drawn in around the thumb, and does not run on an error, on a disabled slide, while the slide is out of view, or with reduced motion (the label is then plain, as it was). The reference moves a gradient clipped to the text, which a browser paints again on every frame; here the lit label lies under a mask shaped like the band, and the two move against each other, so only two transforms are animated, which a browser can run without painting anything again. The glass\'s picture of the track cannot see a mask, so the band is painted into it by hand, and that picture is taken on every frame while the glass is held clear over the label. No new dependency. `shimmer={false}` leaves the label plain.',
          'Kaydırmanın etiketi artık soluk duruyor ve üzerinden iki saniyede bir soldan sağa bir ışık bandı geçiyor (motion-primitives\'in Text Shimmer\'ı, varsayılan değerleriyle: açık sayfada açık griden siyaha, koyu sayfada griden beyaza). Etiket dururken de, topuz sürüklenirken de ışıldıyor: berrak cam, üstünden geçtiği etiketle birlikte bandı da büküyor; topuzun arkasında dolgu ikisini de örtüyor ve etiket orada eskisi gibi dolgunun üstünde yazıyor. Ray topuzun çevresine çekilince ışıltı duruyor; hata yazısında, devre dışı kaydırmada, kaydırma görünür değilken ve hareketi azalt açıkken çalışmıyor (etiket o zaman eskisi gibi düz). Referans, yazıya kırpılmış bir geçişi kaydırıyor; tarayıcı bunu her karede yeniden boyuyor. Burada aydınlık etiket, bant biçiminde bir maskenin altında duruyor ve ikisi birbirine karşı hareket ediyor; yalnızca iki transform canlanıyor, tarayıcı bunu hiçbir şeyi yeniden boyamadan yürütebiliyor. Camın ray resmi maskeyi göremediği için bant o resme elle çiziliyor; cam etiketin üstünde berrak tutulduğu sürece resim her karede yeniden alınıyor. Yeni bağımlılık yok. `shimmer={false}` etiketi düz bırakır.',
        ),
      },
    ],
  },
  {
    version: '2.4.5',
    date: '2026-12-03',
    title: t('Toast: a toast no longer widens the page on a phone.', 'Toast: bildirim telefonda sayfayı artık genişletmiyor.'),
    changes: [
      {
        kind: 'fixed',
        page: 'toast',
        text: t(
          'On an iPhone a toast made the page wider than the screen for as long as it stood there: the toast came out wider than it should, and the picture the page leans in with sat a few pixels off the page under it. The toast\'s glass kept its canvas\'s width to steps of 128 px, as glass that grows sideways does, and the columns it had to spare reached past the right edge of the screen (17 px on a screen 375 px wide). iOS counts that into the width of the page, even from what is pinned to the viewport. A toast keeps its width, so its canvas now ends 8 px past it (GlassLayer\'s `slack` takes `fixedWidth` for glass like this), which is also that much less to draw. The stack is its own layout too (`contain: layout`): a toast that lands a little larger than its size, or is swiped off to the side, is no part of the page\'s width either.',
          'iPhone\'da bir bildirim, durduğu sürece sayfayı ekrandan geniş yapıyordu: bildirim olması gerekenden geniş çıkıyor, sayfanın içe büküldüğü resim de altındaki sayfadan birkaç piksel kayık duruyordu. Bildirimin camı, yana doğru büyüyen camlar gibi tuvalinin genişliğini 128 px\'lik adımlarda tutuyordu ve yedekte kalan sütunlar ekranın sağ kenarını aşıyordu (375 px genişliğindeki bir ekranda 17 px). iOS bunu, görüntü alanına sabitlenmiş bir şeyden gelse bile sayfanın genişliğine sayıyor. Bildirimin genişliği değişmiyor; tuvali artık ondan 8 px ötede bitiyor (GlassLayer\'ın `slack` değeri böyle camlar için `fixedWidth` alıyor), çizilecek alan da o kadar küçüldü. Yığın artık kendi yerleşimi de (`contain: layout`): boyundan biraz büyük konan ya da yana kaydırılıp atılan bir bildirim de sayfanın genişliğine katılmıyor.',
        ),
      },
    ],
  },
  {
    version: '2.4.4',
    date: '2026-12-03',
    title: t('Toast: a toast goes where it stands.', 'Toast: bildirim durduğu yerde gidiyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'toast',
        text: t(
          'A toast that is closed no longer shrinks as it fades. It goes where it stands, as a notification does when its cross is pressed: within a seventh of a second what it says blurs away (10 px, and already a fifth of that on the first frame), and the glass fades as it grows to 103% of its size, so the page shows sharp through it before it has gone. The cross in its corner is gone on that first frame. Every toast goes this way: closed from its corner or with one of its buttons, left by itself, or cleared with the list; one that is swiped away does too, on its way off to the side. With reduced motion it only fades.',
          'Kapatılan bildirim artık solarken küçülmüyor. Çarpısına basılan bir bildirimin yaptığı gibi durduğu yerde gidiyor: saniyenin yedide biri içinde yazısı bulanıklaşarak kayboluyor (10 px; daha ilk karede bunun beşte biri), cam da boyunun %103\'üne büyürken soluyor; cam daha gitmeden sayfa arkasında net görünüyor. Köşedeki çarpı o ilk karede kayboluyor. Her bildirim böyle gidiyor: köşesinden ya da butonlarından biriyle kapatılan, kendiliğinden giden, listeyle birlikte temizlenen; kaydırılan da yana giderken aynı biçimde. Hareketi azalt açıksa yalnızca soluyor.',
        ),
      },
    ],
  },
  {
    version: '2.4.3',
    date: '2026-12-02',
    title: t('The landing page: the page leans in as the slide is pulled.', 'Ana sayfa: kaydırma çekilirken sayfa bükülmeye başlıyor.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'The landing page no longer waits for the slide to reach the end before it leans in. The page is drawn in towards the slide as the thumb is pulled, further the further it goes, and goes back with the thumb when it is let go early; at the end of the track the turn takes the lean from where the slide left it. One picture of the page is taken for a pull, as the thumb first moves. The slide is left out of that picture now: its spinner, which turns unseen all the time, had the picture taken again every 120 ms while the page waited for the docs.',
          'Ana sayfa artık bükülmek için kaydırmanın sona varmasını beklemiyor. Topuz çekildikçe sayfa kaydırmaya doğru toplanıyor, topuz ilerledikçe daha çok; erken bırakılırsa topuzla birlikte geri dönüyor. Rayın sonunda dönüş, bükülmeyi kaydırmanın bıraktığı yerden devralıyor. Bir çekiş için sayfanın tek resmi alınıyor, topuz ilk kıpırdadığında. Kaydırma artık o resmin dışında: hiç görünmeden sürekli dönen döner simgesi, sayfa dokümanı beklerken resmi 120 ms\'de bir yeniden aldırıyordu.',
        ),
      },
    ],
  },
  {
    version: '2.4.2',
    date: '2026-12-02',
    title: t('Sponsors: a page, and a place for them in the docs.', 'Sponsorlar: bir sayfa ve dokümanda onlara ayrılan yer.'),
    changes: [
      {
        kind: 'new',
        text: t(
          'Liquid Glass can now be sponsored through GitHub Sponsors, and the site says where a sponsor stands. The new Sponsors page lists the three tiers (Platinum, Gold, Silver) with what each one gets and who holds it; every docs page carries a sponsor panel beside it on wide screens and closes with the sponsors\' logos and a line on who makes the kit. The repository has a Sponsor button (`.github/FUNDING.yml`) and a Sponsors section in its README.',
          'Liquid Glass artık GitHub Sponsors üzerinden desteklenebiliyor ve site bir sponsorun nerede durduğunu söylüyor. Yeni Sponsorlar sayfası üç kademeyi (Platin, Altın, Gümüş), her birinin ne aldığını ve kimde olduğunu listeliyor; her doküman sayfasının yanında geniş ekranlarda bir sponsor paneli duruyor, sayfa da sponsorların logoları ve kiti kimin yaptığını söyleyen bir satırla bitiyor. Depoda bir Sponsor düğmesi (`.github/FUNDING.yml`) ve README\'de bir Sponsors bölümü var.',
        ),
      },
    ],
  },
  {
    version: '2.4.1',
    date: '2026-12-02',
    title: t('The landing page: the slide turns the page behind a band.', 'Ana sayfa: kaydırma, sayfayı bir bandın arkasında çeviriyor.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'Sliding the landing page\'s slide to the end now turns the page instead of swapping it. While the docs load, the page leans in towards the slide; then a band of colour comes down the screen and the docs are there behind it, with the landing page still ahead of it. The swap is a view transition (the View Transitions API): both pages are the browser\'s own pictures, the old one cut to what is still ahead of the band, and the docs take presses as soon as the band\'s front has left the screen. A press, a scroll or a key ends it at once. The motion is glimm\'s (glimm.dev, MIT), with its numbers; its ripple under the band is left out, because a picture the browser holds cannot be bent. Under reduced motion, without WebGL, or in a browser without view transitions the page turns as it did before.',
          'Ana sayfadaki kaydırmayı sona götürmek artık sayfayı değiştirmek yerine çeviriyor. Doküman yüklenirken sayfa kaydırmaya doğru toplanıyor; sonra ekranın üstünden bir renk bandı iniyor ve doküman onun arkasında duruyor, ana sayfa hâlâ bandın önünde. Değişim bir görünüm geçişi (View Transitions API): iki sayfa da tarayıcının kendi resmi, eskisi bandın önünde kalan kısma kesiliyor ve bandın ön kenarı ekrandan çıkar çıkmaz doküman basışları alıyor. Bir basış, bir kaydırma ya da bir tuş geçişi hemen bitiriyor. Hareket glimm\'in (glimm.dev, MIT), kendi sayılarıyla; bandın altındaki dalgası alınmadı, çünkü tarayıcının tuttuğu bir resim bükülemez. Azaltılmış harekette, WebGL yokken ya da görünüm geçişi olmayan bir tarayıcıda sayfa eskisi gibi dönüyor.',
        ),
      },
      {
        kind: 'new',
        page: 'toast',
        text: t(
          '`glass-gather.ts`, the page effect that comes with Toast, has a second way in. `leanPage(point)` is the lean alone, with no ripple after it, held for as long and as far as its caller says (`lean(0…1)`, `still()`, `end()`): for a page that waits on something it was asked for. Both it and `gatherPage` take `keep`, an element left as it is, live, while the page leans in around it: what was pressed, when it is glass (glass is in no picture of the page).',
          'Toast ile gelen sayfa efekti `glass-gather.ts`\'e ikinci bir giriş eklendi. `leanPage(point)` yalnızca toplanmadır, ardından dalga gelmez; çağıranın söylediği kadar süre ve söylediği kadar içeride tutulur (`lean(0…1)`, `still()`, `end()`): kendisinden istenen bir şeyi bekleyen sayfa için. Hem o hem `gatherPage`, `keep` alır: sayfa etrafında toplanırken olduğu gibi, canlı bırakılan bir eleman; yani basılan şey, cam olduğunda (cam, sayfanın hiçbir resminde yoktur).',
        ),
      },
    ],
  },
  {
    version: '2.4.0',
    date: '2026-12-02',
    title: t('Toast.', 'Toast.'),
    changes: [
      {
        kind: 'new',
        page: 'toast',
        text: t(
          'Toast: news that arrives on the page. The page around where a toast will stand leans in towards it for a third of a second, the toast comes up out of it on the spring Dialog\'s pane rises on, and a ripple runs out as the page lets go. Toasts pile up behind the newest one; a press opens the pile into a list under a header of two glass buttons, Show less and a cross that opens into Clear, as a notification centre has them. They are swiped away with the glass following the finger, and carry their type\'s icon, an action and a close button in the corner. The lean is ported from glimm\'s page effect and moves a picture of the page, so it runs wherever WebGL2 does; `gather={false}` leaves the page still. The queue, the timers, the swipe, the keyboard and the announcements come from UI SDK.',
          'Toast: sayfaya gelen haber. Bildirimin duracağı yerin etrafındaki sayfa saniyenin üçte biri boyunca ona doğru içe bükülür, bildirim oradan Dialog\'un panosunun yükseldiği yayla çıkar ve sayfa kendini bırakırken dışarı bir dalga yayılır. Bildirimler en yenisinin arkasında yığılır; yığına basınca, bir bildirim merkezindeki gibi iki cam butonlu bir başlığın altında listeye açılır: Daha az göster ve Temizle\'ye açılan bir çarpı. Cam parmağı izlerken kaydırılarak gönderilirler; türlerinin ikonunu, bir eylemi ve köşede bir kapatma düğmesini taşır. Bükülme glimm\'in sayfa efektinden taşındı ve sayfanın bir resmini hareket ettirir; yani WebGL2 olan her yerde çalışır. `gather={false}` sayfayı yerinde bırakır. Kuyruk, zamanlayıcılar, kaydırma, klavye ve duyurular UI SDK\'dan gelir.',
        ),
      },
    ],
  },
  {
    version: '2.3.8',
    date: '2026-12-02',
    title: t('Select, Dropdown Menu, Popover and Menu: no picture of the page while it scrolls.', 'Select, Dropdown Menu, Popover ve Menu: sayfa kayarken sayfanın resmi çekilmiyor.'),
    changes: [
      {
        kind: 'fixed',
        text: t(
          'The glass of a control that opens (Select, Dropdown Menu, Popover, Menu, a Button Group\'s menu) no longer pictures the page again while the page scrolls. 2.3.3 said so, but this glass still took a new picture of what lies behind it every 120 ms for as long as the scroll lasted, though it rides along with the page and nothing behind it changes. Now it takes none during the scroll and one once the scroll has ended, in the same queue as every other glass on the page: one at a time. A box that scrolls by itself elsewhere on the page is as before.',
          'Açılan bir kontrolün camı (Select, Dropdown Menu, Popover, Menu, Button Group\'un menüsü) sayfa kayarken artık sayfanın resmini yeniden çekmiyor. 2.3.3 bunu söylüyordu, ama bu cam kaydırma sürdükçe arkasındakinin resmini her 120 ms\'de bir yeniden çekiyordu; oysa sayfayla birlikte gidiyor ve arkasında hiçbir şey değişmiyor. Artık kaydırma boyunca hiç çekmiyor, kaydırma bitince bir tane çekiyor; sayfadaki öbür camlarla aynı sırada, teker teker. Sayfanın başka bir yerinde kendi içinde kayan bir kutu için değişen bir şey yok.',
        ),
      },
    ],
  },
  {
    version: '2.3.7',
    date: '2026-12-02',
    title: t('A page on building a whole screen, Hugeicons in the examples, and an install that brings everything.', 'Bütün bir ekran kurmak üzerine bir sayfa, örneklerde Hugeicons ve her şeyi getiren bir kurulum.'),
    changes: [
      {
        kind: 'new',
        page: 'layout',
        text: t(
          'A new page, Building a screen, for the case no component page covers: many controls at once, in an editor or a dashboard. It says where the glass goes (the controls, not the panels), gives every row one height (40 or 48 px, and the `size` that makes it), asks for icons on toolbar actions, sets one scale of gaps (and why glass buttons stay 8 px apart) and tells Select, Dropdown Menu, Menu, Popover and Dialog apart in a line each. It shows a toolbar done well and done badly, and ends with a list to check before you finish: a mistake and its fix on each line. The skill ships the page as a reference and `llms.txt` points to it, so an assistant asked for a whole interface reads it first.',
          'Hiçbir bileşen sayfasının anlatmadığı durum için yeni bir sayfa, Ekran kurmak: bir editörde ya da bir panoda aynı anda pek çok kontrol. Camın nereye konduğunu (panellere değil, kontrollere), her satıra tek boy verilmesini (40 ya da 48 px ve onu veren `size`), araç çubuğu eylemlerinde ikon kullanmayı, tek bir boşluk ölçeğini (ve cam butonların neden 8 px ayrı durduğunu) söylüyor; Select, Dropdown Menu, Menu, Popover ve Dialog\'u birer satırda ayırıyor. İyi ve kötü kurulmuş birer araç çubuğu gösteriyor ve bitirmeden önce bakılacak bir listeyle bitiyor: her satırda bir hata ve düzeltmesi. Skill sayfayı kaynak olarak taşıyor, `llms.txt` ona yönlendiriyor; bütün bir arayüz istenen asistan önce onu okuyor.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'The examples and the site now use Hugeicons in place of lucide-react: an icon is written `<HugeiconsIcon icon={PlayIcon} />`, from `@hugeicons/react` and `@hugeicons/core-free-icons`. The kit itself still ships no icons and takes any inline SVG; copy an example and it now asks for these two packages.',
          'Örnekler ve site artık lucide-react yerine Hugeicons kullanıyor: ikon `<HugeiconsIcon icon={PlayIcon} />` diye yazılıyor, `@hugeicons/react` ve `@hugeicons/core-free-icons` paketlerinden. Kitin kendisi hâlâ ikon getirmiyor ve satır içi her SVG\'yi alıyor; bir örneği kopyalarsan artık bu iki paketi ister.',
        ),
      },
      {
        kind: 'fixed',
        page: 'installation',
        text: t(
          'The command that installs everything (`/r/liquid-glass.json`) now does: it left out the slider, the switch and the checkbox, and every component imported from its own file (Select, Dropdown Menu, Popover, Menu, Search, Dialog, Accordion). The item is now built from the list of components, so a new one joins it by itself.',
          'Her şeyi kuran komut (`/r/liquid-glass.json`) artık gerçekten her şeyi kuruyor: kaydırıcıyı, anahtarı ve onay kutusunu, bir de kendi dosyasından içe aktarılan bileşenleri (Select, Dropdown Menu, Popover, Menu, Search, Dialog, Accordion) dışarıda bırakıyordu. Öğe artık bileşen listesinden kuruluyor; yeni gelen kendiliğinden katılıyor.',
        ),
      },
    ],
  },
  {
    version: '2.3.6',
    date: '2026-12-02',
    title: t('Tabs: the label\'s colour is cut to the lens.', 'Tabs: etiketin rengi merceğin biçimine kesiliyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'tabs',
        text: t(
          'A label now changes colour at the edge of the lens, not over time. Wherever the lens covers a label it reads in the selected colour, while the glass is clear too, and everywhere else in its own: a label the lens is half over is two colours, split along the glass. Before, the label the lens left faded over 0.2 s and labels under the clear lens stayed in their unselected colour. With GlassLens on your own markup the same holds wherever the selected colour reads on the track at least as well as the label\'s own; a dark label on a white pill over a dark track keeps its own colour under clear glass, as before.',
          'Etiketin rengi artık zamanla değil, merceğin kenarında değişiyor. Mercek bir etiketin neresini örtüyorsa orası, cam berrakken de, seçili renkte; geri kalanı kendi renginde okunuyor: merceğin yarısına geldiği etiket, camın kenarından bölünmüş iki renkte. Önceden merceğin ayrıldığı etiket 0,2 saniyede soluyor, berrak merceğin altındaki etiketler seçili olmayan renklerinde kalıyordu. GlassLens\'i kendi işaretlemende kullanırken de aynısı geçerli; yeter ki seçili renk zeminde en az etiketin kendi rengi kadar okunsun. Koyu zemindeki beyaz hapın koyu etiketi, berrak camın altında eskisi gibi kendi renginde kalıyor.',
        ),
      },
    ],
  },
  {
    version: '2.3.5',
    date: '2026-12-01',
    title: t('Card: no line on light glass, a white rim on dark.', 'Card: açık camda çizgi yok, koyu camda beyaz bir kenar.'),
    changes: [
      {
        kind: 'improved',
        page: 'card',
        text: t(
          'Card\'s edge is retuned. Light glass loses its line: the 0.5 px black hairline at 8% is gone, and the shadow alone sets the card off the page. Dark glass draws a brighter one, white at 45% and about 1 px wide in place of 8% at 0.5 px, with a faint dark outline on its very edge. The tint, the frost and the shadow are as they were. `optics.borderAlpha` sets your own line, on both.',
          'Card\'ın kenarı yeniden ayarlandı. Açık camda çizgi kalktı: %8\'lik, 0.5 px siyah çizgi artık yok, kartı sayfadan yalnız gölgesi ayırıyor. Koyu camdaki çizgi belirginleşti: %8 ve 0.5 px yerine %45 beyaz ve yaklaşık 1 px; en dış kenarında da silik, koyu bir dış çizgi var. Ton, buz ve gölge olduğu gibi. `optics.borderAlpha` kendi çizgini kurar, ikisinde de.',
        ),
      },
    ],
  },
  {
    version: '2.3.4',
    date: '2026-12-01',
    title: t('Accordion: pills that open into cards.', 'Accordion: karta açılan haplar.'),
    changes: [
      {
        kind: 'improved',
        page: 'accordion',
        text: t(
          'Accordion is now a list of glass pills that each expand into a card: the pill grows in width and height over 0.45 s while the others make room, its label leaves and the content rises in. `GlassAccordionPrevious` and `GlassAccordionNext` step from card to card without closing one, `GlassAccordionClose` or Escape hands the card back to its pill, and focus follows the card. The items now go inside `GlassAccordionList`. The motion and the behaviour are those of Chánh Đại\'s Apple Accordion (MIT), on UI SDK\'s accordion and the kit\'s engine.',
          'Accordion artık her biri bir karta genişleyen cam haplardan bir liste: hap 0,45 saniyede eni ve boyuyla büyür, diğerleri yer açar, etiketi çekilir ve içerik yükselerek gelir. `GlassAccordionPrevious` ve `GlassAccordionNext` kartı kapatmadan karttan karta geçer, `GlassAccordionClose` ya da Escape kartı hapına geri verir, odak da kartı izler. Öğeler artık `GlassAccordionList` içine girer. Hareket ve davranış Chánh Đại\'nin Apple Accordion\'ından (MIT) alındı; UI SDK\'nın accordion\'u ve kitin motoru üzerinde.',
        ),
      },
      {
        kind: 'improved',
        page: 'accordion',
        text: t(
          'The block of tiles that part is still here, as `variant="tiles"`. Unchanged otherwise: add the prop to an accordion you already have to keep it as it was.',
          'Ayrılan karolardan blok hâlâ burada: `variant="tiles"`. Başka hiçbir şeyi değişmedi: elindeki accordion\'u olduğu gibi tutmak için bu prop\'u ekle.',
        ),
      },
    ],
  },
  {
    version: '2.3.3',
    date: '2026-12-01',
    title: t('Accordion runs smoothly on a phone.', 'Accordion telefonda akıcı çalışıyor.'),
    changes: [
      {
        kind: 'fixed',
        page: 'accordion',
        text: t(
          'Accordion no longer hitches on a mid-range phone. A tap made every tile picture the page behind it again at once, the tiles did it several more times after they had come to rest, and a tile whose answer wrapped to more lines ran out of its picture half way and took another. Now nothing is pictured while the tiles move: a tile reads the picture it has, with room above and below only and twice as much of it, a sticky header nearby no longer counts as the page having moved, and once every tile is at rest they take their new pictures one at a time. Its canvas grows in steps instead of on every frame, and scrolling past an accordion draws nothing. On a phone-sized page with the processor slowed six times, four toggles went from 84 pictures of the page to 16, all of them after the motion, and from 11 frames later than 34 ms to 1. The motion and the look are unchanged.',
          'Accordion artık orta sınıf bir telefonda takılmıyor. Her dokunuşta bütün karolar arkalarındaki sayfanın resmini aynı anda baştan çekiyordu, durduktan sonra bunu birkaç kez daha yapıyorlardı, cevabı daha çok satıra sarılan karo da resminin dışına yolun ortasında çıkıp bir tane daha çekiyordu. Artık karolar hareket ederken hiç resim çekilmiyor: karo elindeki resimden okuyor; resimdeki pay yalnızca üstte ve altta, öncekinin iki katı; yakındaki yapışkan bir başlık artık sayfa kaymış sayılmıyor; bütün karolar durunca da yeni resimlerini sırayla, tek tek çekiyorlar. Karonun tuvali her karede değil, adım adım büyüyor; accordion\'un yanından kaydırıp geçmek de hiçbir şey çizdirmiyor. Telefon boyutunda bir sayfada, işlemci altı kat yavaşlatılmışken dört aç-kapa 84 sayfa resminden 16\'ya (hepsi hareket bittikten sonra), 34 ms\'den geç gelen kare sayısı da 11\'den 1\'e indi. Hareket ve görünüm değişmedi.',
        ),
      },
      {
        kind: 'fixed',
        page: 'accordion',
        text: t(
          'A tile\'s glass is drawn on the frame its tile changes. The springs ran on a loop of their own, after the glass had drawn, so the glass showed the height and the corners of the frame before: for a moment it was shorter than its opening tile and taller than its closing one. They now run on the engine\'s frame, before it draws.',
          'Karonun camı, karonun değiştiği karede çiziliyor. Yaylar kendi döngülerinde, cam çizildikten sonra çalışıyordu; cam da bir önceki karenin yüksekliğini ve köşelerini gösteriyordu: bir an için açılan karosundan kısa, kapanan karosundan uzun kalıyordu. Artık motorun karesinde, o çizmeden önce çalışıyorlar.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'Glass with no light of its own (Card, Dialog\'s pane, Accordion\'s tiles) no longer takes a picture of what surrounds it for a reflection it never shows. It took one each time it was measured: a walk of the page for nothing.',
          'Kendi ışığı olmayan cam (Card, Dialog\'un camı, Accordion\'un karoları) hiç göstermediği bir yansıma için artık çevresinin resmini çekmiyor. Her ölçüldüğünde bir tane çekiyordu: sayfa boşuna dolaşılıyordu.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'Scrolling a page no longer makes the glass on it picture the page again. Clear glass (Button, Dialog, Select, Dropdown Menu, Popover, Menu, Search, Button Group) took a new picture of what lies behind it every 120 ms for as long as the page scrolled, though it rides along with the page and nothing behind it changes. Now it takes none while the page scrolls and one once the scroll has ended, one glass at a time; a box that scrolls elsewhere on the page (a code block) is nothing to a button\'s glass at all.',
          'Sayfayı kaydırmak artık üzerindeki camlara sayfanın resmini baştan çektirmiyor. Berrak cam (Button, Dialog, Select, Dropdown Menu, Popover, Menu, Search, Button Group) sayfa kaydığı sürece her 120 ms\'de arkasındakinin yeni bir resmini çekiyordu; oysa sayfayla birlikte gidiyor ve arkasında hiçbir şey değişmiyor. Artık sayfa kayarken hiç çekmiyor, kaydırma bitince bir kez çekiyor, camlar sırayla; sayfanın başka bir yerinde kayan bir kutu (bir kod bloğu) ise düğmenin camını hiç ilgilendirmiyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'button',
        text: t(
          'For a spring of your own on a host\'s size: GlassLayer\'s `slack` also takes `{ x, y }`, room one way alone for glass that only travels that way, and the engine has `drive(step)`, which steps your spring at the start of each frame, so the glass is drawn as its host is on that same frame.',
          'Bir host\'un boyutuna kendi yayını yazanlar için: GlassLayer\'ın `slack` değeri `{ x, y }` de alıyor, yalnızca tek yönde giden cam için o yönde pay; motorda da `drive(step)` var: yayını her karenin başında adımlıyor, cam da host\'unun o karedeki haliyle çiziliyor.',
        ),
      },
    ],
  },
  {
    version: '2.3.2',
    date: '2026-12-01',
    title: t('Tabs: the glass opens where you press.', 'Tabs: cam bastığın yerde açılıyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'tabs',
        text: t(
          'Press and hold another option and glass appears there, under the pointer: it grows out of the press, already clear, while the selected highlight fades. Let go and it settles as the new selection; drag it first and it follows the pointer. A press that is cancelled lets the glass go back into the point it grew from, and the highlight returns. Before, the glass opened over the selected option, away from the press. A quick click still sends the lens travelling, and GlassLens does the same for your own options, in a column too.',
          'Başka bir seçeneğe basılı tuttuğunda cam orada, imlecin altında beliriyor: bastığın noktadan, baştan berrak olarak büyüyor; seçili vurgu da o sırada soluyor. Bırakınca yeni seçim olarak oturuyor; önce sürüklersen imleci izliyor. Yarıda kesilen basışta cam büyüdüğü noktaya geri çekiliyor ve vurgu geri geliyor. Önceden cam, basılan yerden uzakta, seçili seçeneğin üstünde açılıyordu. Hızlı tıklamada mercek yine yolculuk ediyor; GlassLens aynısını kendi seçeneklerinde de yapıyor, alt alta dizilmiş olsalar bile.',
        ),
      },
    ],
  },
  {
    version: '2.3.1',
    date: '2026-12-01',
    title: t('Accordion opens without a stutter.', 'Accordion takılmadan açılıyor.'),
    changes: [
      {
        kind: 'fixed',
        page: 'accordion',
        text: t(
          'Accordion no longer stutters as it opens and closes. Every tile pictured the whole page behind it again on each frame of the spring, four tiles at a time. Now a tile takes that picture once, a little wider than itself, and reads from it while it moves; it takes another only when it comes to rest or travels past it. The motion and the look are unchanged.',
          'Accordion artık açılıp kapanırken takılmıyor. Her karo, yayın her karesinde arkasındaki bütün sayfanın resmini baştan çekiyordu; dört karo birden. Artık karo o resmi bir kez, kendinden biraz geniş çekiyor ve hareket ederken ondan okuyor; yenisini yalnızca durduğunda ya da resmin dışına çıktığında çekiyor. Hareket ve görünüm değişmedi.',
        ),
      },
      {
        kind: 'improved',
        page: 'button',
        text: t(
          'GlassLayer takes `slack` and `except`. `slack` (px) is for glass you move or resize over a still page: its picture of the page is taken that much wider, and the glass reads from it for as long as it stays inside. `except` is a CSS selector of elements left out of what the glass bends, for glass that moves alongside it.',
          'GlassLayer `slack` ve `except` alıyor. `slack` (px), duran bir sayfanın üstünde taşıdığın ya da boyutunu değiştirdiğin cam için: sayfanın resmi o kadar geniş çekiliyor ve cam içinde kaldığı sürece ondan okuyor. `except`, camın büktüğü şeyin dışında bırakılan öğelerin CSS seçicisi; yanında hareket eden camlar için.',
        ),
      },
    ],
  },
  {
    version: '2.3.0',
    date: '2026-12-01',
    title: t('Accordion.', 'Accordion.'),
    changes: [
      {
        kind: 'new',
        page: 'accordion',
        text: t(
          'Accordion: a block of glass tiles that part to let one open. The tile steps 10 px away from its neighbours and its corners round, with the corners that face it; its height opens on a spring that goes a little past its size, and sinks as far under it when it closes, while the answer clears from a blur. The tiles wear the glass of Dialog\'s pane. One item or several open, `bounce={false}` for a height that only settles, and `hiddenUntilFound` so find in page can open an answer. The open items, the keyboard, the headings and ARIA come from UI SDK.',
          'Accordion: biri açılsın diye ayrılan cam karolardan bir blok. Karo komşularından 10 px uzaklaşır, köşeleri ve ona bakan köşeler yuvarlanır; boyu kendini biraz aşan bir yayla açılır, kapanırken o kadar altına çöker, cevap da bulanıktan netleşir. Karolar Dialog\'un panosunun camını taşır. Tek ya da birkaç öğe açık olabilir; `bounce={false}` yalnızca oturan bir boy içindir, `hiddenUntilFound` ile sayfada bul bir cevabı açabilir. Açık öğeler, klavye, başlıklar ve ARIA UI SDK\'dan gelir.',
        ),
      },
      {
        kind: 'improved',
        page: 'button',
        text: t(
          'The example on the Button page shows `tint` in five steps, 0, 0.25, 0.5, 0.75 and 1, each over a flat disc of its own. It showed only the two ends.',
          'Button sayfasındaki örnek `tint` değerini beş adımda gösteriyor: 0, 0.25, 0.5, 0.75 ve 1; her biri kendi düz renkli diskinin üstünde. Eskiden yalnızca iki ucu gösteriyordu.',
        ),
      },
      {
        kind: 'improved',
        page: 'card',
        text: t(
          'A glass whose corners differ keeps each its own. The glass took the top left corner for all four; now `rounded-t-3xl` on a Card, or any radius set corner by corner, is drawn as it is written.',
          'Köşeleri farklı olan bir cam artık her birini ayrı tutuyor. Cam dört köşe için de sol üst köşeyi alıyordu; artık bir Card üzerindeki `rounded-t-3xl` ya da köşe köşe verilen herhangi bir yarıçap yazıldığı gibi çiziliyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'card',
        text: t(
          'Card\'s glass is whiter on a light page: its tint covers 85% in place of 60%, so what is on the card reads over any colour behind it. The dark card keeps its 62% grey, and a `tint` of yours still applies to both.',
          'Card\'ın camı açık sayfada daha beyaz: tonu %60 yerine %85 örtüyor; böylece kartın üstündeki, arkasındaki her rengin üstünde okunuyor. Koyu kart %62 grisini koruyor; verdiğin `tint` yine ikisine de uygulanıyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'button',
        text: t(
          'The `tint` of clear glass covers it to its edge when the glass lies on a picture. Over a photo or a coloured block, the rim took what was under the glass for a neighbour and mirrored it over the tint, so only the middle looked tinted. The rim now mirrors what differs from what the glass lies on: a neighbour beside it shows as before, and glass on a plain page has not changed.',
          'Berrak camın `tint`\'i, cam bir resmin üstünde dururken de onu kenarına kadar örtüyor. Bir fotoğrafın ya da renkli bir bloğun üstünde kenar, camın altındakini komşu sanıp tint\'in üstüne yansıtıyordu; yalnızca orta tint\'li görünüyordu. Kenar artık camın üstünde durduğu şeyden farklı olanı yansıtıyor: yanındaki komşu eskisi gibi görünür, düz bir sayfadaki cam değişmedi.',
        ),
      },
    ],
  },
  {
    version: '2.2.2',
    date: '2026-12-01',
    title: t('Button Group is a toolbar, and Dialog can ask a question.', 'Button Group bir araç çubuğu oldu, Dialog da soru sorabiliyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'button-group',
        text: t(
          'Button Group is now a toolbar, on UI SDK. Tab stops in it once, on the item focused last; the arrow keys move between its items (up and down in a vertical group), Home and End go to the ends. Nested groups share that one tab stop. A disabled item stays reachable with the arrow keys and does nothing when pressed, and `disabled` on the group does the same for all of them; `loop={false}` stops the arrow keys from wrapping. The glass has not changed. Button Group now needs `@ui-sdk/core` and `@ui-sdk/react`: the install command adds them.',
          'Button Group artık UI SDK üstünde bir araç çubuğu. Tab onda bir kez durur: en son odaklanan öğede. Ok tuşları öğeler arasında gezer (dikey grupta yukarı ve aşağı), Home ve End uçlara gider. İç içe gruplar bu tek Tab durağını paylaşır. Devre dışı bir öğe ok tuşlarıyla erişilebilir kalır ve basılınca bir şey yapmaz; gruptaki `disabled` aynısını hepsi için yapar, `loop={false}` ok tuşlarının başa dönmesini durdurur. Cam değişmedi. Button Group artık `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar: kurulum komutu onları ekler.',
        ),
      },
      {
        kind: 'fixed',
        page: 'button-group',
        text: t(
          'The separator of a horizontal group is drawn again. Its height was a share of a row that has no height of its own, which came to nothing; it is now half an item tall, in each size.',
          'Yatay grubun ayracı yeniden çiziliyor. Boyu, kendi yüksekliği olmayan bir satırın payıydı ve sıfıra iniyordu; artık her boyutta bir öğenin yarısı kadar.',
        ),
      },
      {
        kind: 'improved',
        page: 'dialog',
        text: t(
          'Dialog can be an alert dialog. `alert` on `GlassDialog` is for a question that must be answered: a press outside does not close it, focus starts on the first Close part, and screen readers hear an `alertdialog`. `createConfirm()` asks it from code, `if (await ask()) remove()`, and `variant="destructive"` on a Close part paints the answer that deletes red. The pane and its glass are the same.',
          'Dialog artık bir uyarı dialog\'u olabiliyor. `GlassDialog` üzerindeki `alert`, yanıtlanması gereken bir soru içindir: dışarı basmak onu kapatmaz, odak ilk Close parçasında başlar ve ekran okuyucular bir `alertdialog` duyar. `createConfirm()` soruyu koddan sorar, `if (await ask()) remove()`; bir Close parçasındaki `variant="destructive"` de silen yanıtı kırmızıya boyar. Pano ve camı aynı.',
        ),
      },
    ],
  },
  {
    version: '2.2.1',
    date: '2026-11-30',
    title: t('A new glass for Card, and one for everything that opens over the page.', 'Card için yeni bir cam, sayfanın üstüne açılan her şey için bir başkası.'),
    changes: [
      {
        kind: 'improved',
        page: 'card',
        text: t(
          'Card has a new default glass, tuned in the lab beside Glisse\'s (MIT). The tint is lighter: 60% white on a light page and 62% of a dark grey (rgb(40 40 40)) on a dark one, in place of 70% white and black. The frost is 3 px in place of 5, what shows through is 1.5 times as vivid, and the rim\'s bend stays close to the edge instead of reaching half way in. The 1.3 px white line gives way to a 0.5 px hairline at 8%, black on light glass and white on dark. `tint` and `blur` still set your own, and a `tint` of yours applies to both themes.',
          'Card\'ın varsayılan camı yenilendi; labda Glisse\'in camının (MIT) yanında ayarlandı. Ton daha hafif: açık sayfada %60 beyaz, koyu sayfada %62 koyu gri (rgb(40 40 40)); eskiden %70 beyaz ve siyahtı. Buz 5 yerine 3 px, arkadan görünen 1.5 kat daha canlı, kenardaki büküm de kartın yarısına kadar uzanmak yerine kenarın yanında kalıyor. 1.3 px beyaz çizginin yerini %8\'lik, 0.5 px bir çizgi aldı; açık camda siyah, koyu camda beyaz. `tint` ve `blur` hâlâ kendi değerini kurar; verdiğin `tint` iki temaya da uygulanır.',
        ),
      },
      {
        kind: 'improved',
        page: 'dialog',
        also: ['select', 'dropdown-menu', 'popover', 'menu'],
        text: t(
          'Everything that opens over the page wears one glass, tuned over a page of text: Dialog\'s pane, the list of a Select, a Dropdown Menu, a Popover, and a Menu with its submenus. A 10 px frost in place of 5 lets the lines behind sit back, so what is on the surface reads; 11% of the sharp page still shows through it. The tint is 60%, white on a light page and black on a dark one, what shows through is 1.5 times as vivid, and the bend stays close to the edge. The line at the edge is 0.3 px: black at 8% on light glass, white at 79% on dark. The controls these surfaces open from keep Button\'s glass, and `tint`, `blur` and `optics` on `GlassDialogContent` still set your own.',
          'Sayfanın üstüne açılan her şey artık tek bir cam taşıyor; yazı dolu bir sayfanın üstünde ayarlandı: Dialog\'un panosu, Select\'in listesi, Dropdown Menu, Popover ve alt menüleriyle Menu. 5 yerine 10 px buz arkadaki satırları geride bırakır, yüzeydeki yazı okunur; keskin sayfanın %11\'i yine de içinden görünür. Ton %60; açık sayfada beyaz, koyu sayfada siyah. Arkadan görünen 1.5 kat daha canlı, büküm de kenarın hemen yanında kalır. Kenardaki çizgi 0.3 px: açık camda %8 siyah, koyu camda %79 beyaz. Bu yüzeyleri açan kontroller Button\'ın camını korur; `GlassDialogContent` üzerindeki `tint`, `blur` ve `optics` hâlâ kendi değerini kurar.',
        ),
      },
      {
        kind: 'improved',
        page: 'search',
        text: t(
          'Search\'s rim is a button\'s: the faint white line it drew just inside its edge, under the rim light, is gone, so the light on its rim is as thin as on a Button. The dark hairline on its very edge stays.',
          'Search\'ün kenarı artık bir butonunki gibi: kenarın hemen içine, kenar ışığının altına çizdiği soluk beyaz çizgi kalktı; kenarındaki ışık bir Button\'daki kadar ince. En dış kenardaki koyu ince çizgi duruyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'card',
        text: t(
          '`GlassOptics` has a third way to bend, `bendMode: \'bezel\'`: straight in from the rim, as light bends through a rounded bezel, by Glisse\'s own formula (github.com/0kzh/glisse, MIT). `bendDepth` is then the bevel\'s width as a share of half the glass, `refraction` how far it bends, and `zoom` and `rimShine` come with it; a bevel as wide as half the glass makes a lens. No component uses it by default. `optics.dark.tintColor` gives dark glass a tint colour of its own.',
          '`GlassOptics`\'e üçüncü bir büküm geldi, `bendMode: \'bezel\'`: ışığın yuvarlak bir pahtan geçerken büküldüğü gibi kenardan dümdüz içeri, Glisse\'in kendi formülüyle (github.com/0kzh/glisse, MIT). O zaman `bendDepth` pahın genişliğinin camın yarısına oranı, `refraction` ne kadar büküldüğüdür; `zoom` ve `rimShine` da onunla gelir. Camın yarısı kadar geniş bir pah bir mercek yapar. Hiçbir bileşen onu varsayılan olarak kullanmaz. `optics.dark.tintColor` koyu cama kendi ton rengini verir.',
        ),
      },
    ],
  },
  {
    version: '2.2.0',
    date: '2026-11-30',
    title: t('Dialog.', 'Dialog.'),
    changes: [
      {
        kind: 'new',
        page: 'dialog',
        text: t(
          'Dialog: a pane of glass that rises over the whole page. The page dims and waits; the pane comes up in the middle of the screen in Card\'s frosted glass, a little past its size, then settled, and sinks back faster than it came. It comes with a title, a description, a footer and Close parts, forms that close it once they are valid (`method="dialog"`), `inline` to keep it inside a frame, and a controller to open it from a menu item or from code. The inert page, the focus trap, Escape, the outside press and ARIA come from UI SDK.',
          'Dialog: bütün sayfanın üstüne yükselen bir cam pano. Sayfa kararıp bekler; pano ekranın ortasında Card\'ın buzlu camıyla yükselir, boyunu biraz aşıp yerine oturur ve geldiğinden hızlı geri çekilir. Başlık, açıklama, alt satır ve Close parçalarıyla, geçerli olduklarında onu kapatan formlarla (`method="dialog"`), onu bir çerçevenin içinde tutan `inline` ile ve bir menü öğesinden ya da koddan açmak için bir controller ile gelir. Etkisiz sayfa, odak tuzağı, Escape, dışarı basma ve ARIA UI SDK\'dan gelir.',
        ),
      },
    ],
  },
  {
    version: '2.1.2',
    date: '2026-11-28',
    title: t('Search: the field says when its results are closed.', 'Search: alan, sonuçları kapalıyken bunu söylüyor.'),
    changes: [
      {
        kind: 'fixed',
        page: 'search',
        text: t(
          'The field told screen readers its results were open at all times (`aria-expanded="true"`), also when it was empty or after Escape had emptied it. It now follows the glass: `true` while the results show, `false` when the field has closed over them.',
          'Alan, ekran okuyuculara sonuçlarının her zaman açık olduğunu söylüyordu (`aria-expanded="true"`); boşken de, Escape alanı boşalttıktan sonra da. Artık camı izliyor: sonuçlar görünürken `true`, alan üzerlerine kapanınca `false`.',
        ),
      },
    ],
  },
  {
    version: '2.1.1',
    date: '2026-11-28',
    title: t('Search: an example with other things to find.', 'Search: bulunacak başka şeylerle bir örnek.'),
    changes: [
      {
        kind: 'improved',
        page: 'search',
        text: t(
          'The example looks in other content: the people are companions of the Prophet (Bilal ibn Rabah, Muadh ibn Jabal, Musab ibn Umayr, Umar ibn al-Khattab), the apps are Quran, Prayer times and Qibla next to Calendar, Maps and Notes, and the files and actions follow them.',
          'Örnek başka bir içerikte arıyor: kişiler sahabeler (Bilal ibn Rabah, Muadh ibn Jabal, Musab ibn Umayr, Umar ibn al-Khattab), uygulamalar Calendar, Maps ve Notes\'un yanında Quran, Prayer times ve Qibla; dosyalar ve eylemler de onlara uyuyor.',
        ),
      },
    ],
  },
  {
    version: '2.1.0',
    date: '2026-11-28',
    title: t('Search: one field that looks in several layers.', 'Search: birkaç katmanda arayan tek alan.'),
    changes: [
      {
        kind: 'new',
        page: 'search',
        text: t(
          'Search (`GlassSearch`): a search field that looks in several layers at once. Left empty under focus or the pointer, it pulls its end back and lets its layers out as a string of droplets that grow, spread and let go of each other; typed in, they melt back, the best match completes the text and the field grows down into its results, with the layers that answered as chips. A layer can answer later (`search`), and its results join the list when they arrive. Behaviour is UI SDK\'s Command.',
          'Search (`GlassSearch`): aynı anda birkaç katmanda arayan arama alanı. Odak ya da imleç altında boş kalınca ucunu geri çeker ve katmanlarını büyüyen, yayılan ve birbirinden kopan bir damla dizisi olarak salar; yazınca damlalar geri erir, en iyi eşleşme yazıyı tamamlar ve alan aşağı doğru sonuçlarına büyür, cevap veren katmanlar da çip olarak dizilir. Bir katman sonradan cevap verebilir (`search`); sonuçları geldiklerinde listeye katılır. Davranış UI SDK\'nın Command\'ından gelir.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          '`GlassLayer` draws a row of droplets: with more than one `data-glass-drop` child they bud off the body\'s end as a chain, each to the place its own element has (four at most), and tells each element where its droplet is (`--glass-drop-x`, `--glass-drop-size`, `--glass-drop-out`) so its content rides with the glass. `restHeight` shades glass that grows as if it were still the height it has at rest, so its rim, bend and shadow stay the same size. `optics.outlineAlpha` (with `outlineColor` and `outlineWidth`) draws a hairline on the very edge of clear glass, outside the rim line.',
          '`GlassLayer` bir sıra damla çizer: birden fazla `data-glass-drop` çocuğu varsa gövdenin ucundan zincir hâlinde ayrılır, her biri kendi öğesinin durduğu yere gider (en fazla dört); her öğeye damlasının nerede olduğunu da söyler (`--glass-drop-x`, `--glass-drop-size`, `--glass-drop-out`), böylece içeriği camla birlikte gider. `restHeight`, büyüyen camı durduğu hâlin yüksekliğindeymiş gibi gölgelendirir; kenarı, bükmesi ve gölgesi aynı boyda kalır. `optics.outlineAlpha` (`outlineColor` ve `outlineWidth` ile) berrak camın en dış kenarına, kenar çizgisinin dışına ince bir çizgi çizer.',
        ),
      },
    ],
  },
  {
    version: '2.0.9',
    date: '2026-11-28',
    title: t('A shorter landing page: slide the glass to open the docs.', 'Daha kısa bir ana sayfa: camı kaydır, doküman açılsın.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'The landing page holds one glass now: a Slide to Confirm in the hero, the page\'s call to action, opens the docs. The components are a line of names under it, each one its page; the live tiles moved to the docs index.',
          'Ana sayfada artık tek bir cam var: hero\'daki Slide to Confirm sayfanın çağrısı, kaydırınca doküman açılıyor. Bileşenler altında bir isim satırı, her biri kendi sayfasına gidiyor; canlı kutular doküman girişine taşındı.',
        ),
      },
    ],
  },
  {
    version: '2.0.8',
    date: '2026-11-28',
    title: t('The sitemap lists the pages, and only the pages.', 'Site haritası sayfaları, yalnızca sayfaları listeliyor.'),
    changes: [
      {
        kind: 'fixed',
        text: t(
          'The sitemap also listed the anchors and filters of the changelog and the Markdown files, which search engines read as copies of the same page. It now holds one address per page.',
          'Site haritası sürüm notlarının çapalarını ve filtrelerini, bir de Markdown dosyalarını listeliyordu; arama motorları bunları aynı sayfanın kopyası olarak okuyordu. Artık her sayfa için tek adres var.',
        ),
      },
    ],
  },
  {
    version: '2.0.7',
    date: '2026-11-28',
    title: t('Every page opens at its own address, with no redirect on the way.', 'Her sayfa kendi adresinde açılıyor, yolda yönlendirme yok.'),
    changes: [
      {
        kind: 'fixed',
        text: t(
          'A page such as /docs/button used to send the browser on to /docs/button/ before it opened. It now opens where it is, so an old onemorethink.dev link arrives in one step instead of two.',
          '/docs/button gibi bir sayfa açılmadan önce tarayıcıyı /docs/button/ adresine gönderiyordu. Artık olduğu yerde açılıyor; eski bir onemorethink.dev bağlantısı iki adım yerine tek adımda varıyor.',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'An address that does not exist showed the home page. It now shows the "Page not found" page.',
          'Var olmayan bir adres ana sayfayı gösteriyordu. Artık "Sayfa bulunamadı" sayfasını gösteriyor.',
        ),
      },
    ],
  },
  {
    version: '2.0.6',
    date: '2026-11-28',
    title: t('Search engines find the site at its new address.', 'Arama motorları siteyi yeni adresinde buluyor.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'Every page says which address it lives at when it is shared, and the home page tells search engines the name of the site, the code it documents and who publishes it.',
          'Her sayfa paylaşıldığında hangi adreste durduğunu söylüyor; ana sayfa da arama motorlarına sitenin adını, anlattığı kodu ve yayıncısını bildiriyor.',
        ),
      },
    ],
  },
  {
    version: '2.0.5',
    date: '2026-11-27',
    title: t('The site moved to liquidglass.onemorethink.dev.', 'Site liquidglass.onemorethink.dev adresine taşındı.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'Docs, install commands, the registry and the llms files now use liquidglass.onemorethink.dev. The old onemorethink.dev addresses for the docs, the registry and the llms files redirect to the same page here; onemorethink.dev itself is now the OneMoreThink page.',
          'Dokümanlar, kurulum komutları, registry ve llms dosyaları artık liquidglass.onemorethink.dev adresini kullanıyor. Dokümanların, registry\'nin ve llms dosyalarının eski onemorethink.dev adresleri buradaki aynı sayfaya yönleniyor; onemorethink.dev\'in kendisi artık OneMoreThink sayfası.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'The header carries the name as text, "Liquid" light and "Glass" heavy. The drawn logo stays in the footer.',
          'Başlıkta ad artık yazıyla duruyor: "Liquid" ince, "Glass" kalın. Çizilmiş logo altbilgide kalıyor.',
        ),
      },
      {
        kind: 'removed',
        text: t('The brand page is gone; its address redirects to the home page.', 'Marka sayfası kaldırıldı; adresi ana sayfaya yönleniyor.'),
      },
    ],
  },
  {
    version: '2.0.4',
    date: '2026-11-25',
    title: t('Card: the rows behind it run edge to edge.', 'Card: arkasındaki sıralar kenardan kenara uzanıyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'card',
        text: t(
          'In the Card example the rows of colour run from one side of the stage to the other, with no padding at the sides, and fade in at both ends through an SVG mask instead of a progressive blur.',
          'Card örneğinde renk sıraları sahnenin bir yanından öbür yanına, yanlarda boşluk olmadan uzanıyor ve iki uçta kademeli bulanıklık yerine bir SVG maskeyle beliriyor.',
        ),
      },
    ],
  },
  {
    version: '2.0.3',
    date: '2026-11-25',
    title: t('Card: far less to paint, upload and copy on every frame.', 'Card: her karede boyanan, yüklenen ve kopyalanan çok daha az.'),
    changes: [
      {
        kind: 'improved',
        page: 'card',
        text: t(
          'A Card kept room under its glass for a drop shadow it does not cast (its shadow is CSS): close to half of its canvas was empty, and was still painted, uploaded, shaded and copied on every frame. Glass that casts no shadow now keeps no room for one. The rows that went were all empty.',
          'Card, camının altında atmadığı bir gölge için yer tutuyordu (gölgesi CSS): tuvalinin yarıya yakını boştu ve yine de her karede boyanıyor, yükleniyor, gölgelendiriliyor ve kopyalanıyordu. Gölge atmayan cam artık gölge için yer tutmuyor. Giden satırların hepsi boştu.',
        ),
      },
      {
        kind: 'improved',
        page: 'card',
        text: t(
          'Glass frosted all over never reads the page at full size: every reading is a few mip levels up. The page is now painted that much smaller to begin with (a quarter or a sixteenth of the pixels), so there is that much less to paint, upload and build mipmaps from, which counts most on a phone. A 176 px live card on a double-density screen sent 256,000 pixels of the page to the GPU on every frame and now sends 11,000. Against the full picture the glass differs by 3 levels in 255 at most.',
          'Baştan sona buzlu cam, sayfayı hiçbir zaman tam boyutta okumaz: her okuma birkaç mip seviyesi yukarıdandır. Sayfa artık baştan o kadar küçük boyanıyor (piksellerin dörtte biri ya da on altıda biri); boyanacak, yüklenecek ve mipmap\'i kurulacak o kadar az şey kalıyor. Bu en çok telefonda fark eder. Çift yoğunluklu ekranda 176 px\'lik canlı bir kart her karede sayfanın 256.000 pikselini GPU\'ya yolluyordu, şimdi 11.000. Tam resimle karşılaştırıldığında cam 255 üzerinden en çok 3 seviye farklı.',
        ),
      },
    ],
  },
  {
    version: '2.0.2',
    date: '2026-11-25',
    title: t('The engine does less: nothing at rest, and far less for the GPU.', 'Motor daha az iş yapıyor: boştayken hiç, çizerken GPU\'ya çok daha az.'),
    changes: [
      {
        kind: 'fixed',
        page: 'menu',
        also: ['popover'],
        text: t(
          'A Menu or a Popover that was shut asked the engine for a new frame on every frame, for as long as it was on the page: the loop never stopped, and the browser went through a whole frame of its own each time with nothing moving. It now says once that it has landed, and the page is still again.',
          'Kapalı duran bir Menu ya da Popover, sayfada olduğu sürece her karede motordan yeni bir kare istiyordu: döngü hiç durmuyor, hiçbir şey kıpırdamazken tarayıcı her seferinde baştan sona bir kare işliyordu. Artık yerine oturduğunu bir kez söylüyor ve sayfa yeniden duruyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'badge',
        text: t(
          'Once its glass has drawn, a Badge hides its plain CSS look, but the marquee in that look kept running unseen. It ran on the main thread, so on every frame of anything else on the page the browser worked out all of the page\'s layers again: several milliseconds a frame, on every page with a Badge. The hidden marquee now stops; without WebGL2 it runs as before.',
          'Camı çizildikten sonra Badge düz CSS görünümünü gizler, ama o görünümdeki kayan yazı görünmeden çalışmaya devam ediyordu. Ana iş parçacığında çalıştığı için, sayfadaki başka herhangi bir şeyin her karesinde tarayıcı sayfanın bütün katmanlarını yeniden hesaplıyordu: Badge olan her sayfada kare başına birkaç milisaniye. Gizlenen kayan yazı artık duruyor; WebGL2 yoksa eskisi gibi çalışıyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'card',
        text: t(
          'The frost of a Card is 32 readings of the page for every pixel of the glass, most of what the GPU does for it. On large frosted glass (a canvas of about 0.3 megapixels or more, so mostly on high-density screens) the frost is now worked out first, into a picture a half or a third of the size, and the glass reads it; along the rim it is still worked out in full. Measured on one GPU, that is about a fifth less GPU time on a 0.36 megapixel card and three quarters less on a 1.9 megapixel one. The two pictures differ by 5 levels in 255 at most; smaller cards are drawn exactly as before.',
          'Card\'ın buzlanması, camın her pikseli için sayfadan 32 okuma demek; GPU\'nun onun için yaptığı işin çoğu bu. Büyük buzlu camda (tuvali yaklaşık 0,3 megapiksel ve üstü, yani çoğunlukla yüksek yoğunluklu ekranlarda) buzlanma artık önce yarı ya da üçte bir boyutunda bir resme hesaplanıyor ve cam onu okuyor; kenar boyunca yine tam hesaplanıyor. Tek bir GPU\'da ölçüldüğünde bu, 0,36 megapiksellik kartta yaklaşık beşte bir, 1,9 megapiksellik kartta dörtte üç daha az GPU süresi. İki resim arasındaki fark 255 üzerinden en çok 5 seviye; daha küçük kartlar eskisiyle birebir aynı çiziliyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'slider',
        also: ['switch', 'checkbox'],
        text: t(
          'Slider, Switch and Checkbox share one WebGL canvas, and it was resized to each control before that control was drawn: with controls of different sizes on screen, every control got a new drawing buffer on every frame, the costliest call on such a page by far. The canvas now only grows, and each control is drawn into a corner of it.',
          'Slider, Switch ve Checkbox tek bir WebGL tuvalini paylaşır; bu tuval her kontrol çizilmeden önce onun boyutuna getiriliyordu: ekranda farklı boyutlarda kontroller varken her kontrol her karede yeni bir çizim arabelleği alıyordu, böyle bir sayfadaki açık ara en pahalı çağrı buydu. Tuval artık yalnızca büyüyor ve her kontrol onun bir köşesine çiziliyor.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'The engine asks nothing of the GPU for a frame that would come out as the one already on the canvas, sends only the uniforms that changed, and writes a new picture of the page into the texture it has instead of having one allocated each time. The canvases those pictures are painted on are kept per size, no longer resized for every glass in turn.',
          'Motor, tuvaldekinin aynısı çıkacak bir kare için GPU\'dan hiçbir şey istemiyor, yalnızca değişen uniform\'ları gönderiyor ve sayfanın yeni resmini her seferinde yeni bir doku ayırtmak yerine elindeki dokuya yazıyor. Bu resimlerin boyandığı tuvaller boyuta göre saklanıyor; artık sırayla her cam için yeniden boyutlanmıyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'select',
        also: ['dropdown-menu', 'popover', 'menu'],
        text: t(
          'The control of a surface that opens keeps its picture of the page while the page scrolls under it, as a Button does, instead of painting the page again on every frame of a scroll. Reading the page for any glass also leaves out sooner what lies outside it.',
          'Açılan bir yüzeyin kontrolü, sayfa altından kayarken sayfanın resmini bir Button gibi koruyor; kaydırmanın her karesinde sayfayı yeniden boyamıyor. Herhangi bir cam için sayfa okunurken camın dışında kalanlar da artık daha erken eleniyor.',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'The site, the README and the introduction said one WebGL2 shader draws every component. Slider, Switch and Checkbox are drawn by a renderer of their own, built on three.js, so the line now reads "React components drawn in WebGL2", and the introduction says which components that renderer draws.',
          'Site, README ve giriş sayfası bütün bileşenleri tek bir WebGL2 gölgelendiricisinin çizdiğini söylüyordu. Slider, Switch ve Checkbox ise three.js üzerine kurulu kendi çizicisiyle çiziliyor; cümle artık "WebGL2 ile çizilen React bileşenleri" ve giriş sayfası o çizicinin hangi bileşenleri çizdiğini söylüyor.',
        ),
      },
    ],
  },
  {
    version: '2.0.1',
    date: '2026-11-25',
    title: t('Button: an example with every prop side by side.', 'Button: bütün prop\'ların yan yana durduğu bir örnek.'),
    changes: [
      {
        kind: 'improved',
        page: 'button',
        text: t(
          'The Examples section is back on this page with one example, "Every prop, side by side": one row per prop (`material`, `tint`, `size`, `icon`, `pull`), with clear and tinted buttons of different colours next to each other, close enough to melt into one another when you pull one.',
          'Örnekler bölümü tek bir örnekle bu sayfaya geri geldi, "Bütün prop\'lar yan yana": her prop için bir satır (`material`, `tint`, `size`, `icon`, `pull`), farklı renklerde berrak ve renkli butonlar yan yana, birini çekince birbirine kaynaşacak kadar yakın.',
        ),
      },
    ],
  },
  {
    version: '2.0.0',
    date: '2026-11-24',
    title: t('Buttons melt into each other as they come near.', 'Butonlar birbirine yaklaşınca kaynaşıyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'button',
        also: ['action-button', 'button-group'],
        text: t(
          'Cohesion: two buttons that come near each other melt into one body, as two drops of liquid do (the fusion of Liquid Glass Studio, MIT). Within reach the sides that face each other lean out, nearer still a bridge forms between them, and it thins and lets go as they part, whatever brings them together: a pull, a swell, the layout. Each glass keeps its own canvas and draws its side of the bridge; across it the two share their bevel, bend, tint and shadow, so the line where they meet does not show. Joined, hold one and part of the light of the press runs on into the other (a little of it by default, `light` in `COHESION`). Pull the round button towards the wide one in the "Hold and drag" example to see it. The engine does it for every button (`COHESION` in `engine.ts`); a card, a menu or a lens never melts.',
          'Kohezyon: birbirine yaklaşan iki buton, iki damla sıvı gibi tek gövdede kaynaşıyor (Liquid Glass Studio\'daki kaynaşma, MIT). Erime girince birbirine bakan kenarlar dışa doğru uzanıyor, daha da yaklaşınca aralarında bir köprü oluşuyor, ayrılırken köprü incelip kopuyor. Onları neyin yaklaştırdığı fark etmiyor: çekiş, şişme ya da yerleşim. Her cam kendi tuvalini koruyor ve köprünün kendi yarısını çiziyor; köprü boyunca ikisi kenar eğimini, bükülmeyi, rengi ve gölgeyi paylaşıyor, bu yüzden buluştukları çizgi görünmüyor. Birleşince birini basılı tut, basışın ışığının bir kısmı ötekine de akar (varsayılan olarak azı; `COHESION` içinde `light`). Görmek için "Basılı tutup çek" örneğindeki yuvarlak butonu geniş olana doğru çek. Motor bunu her buton için yapıyor (`engine.ts` içinde `COHESION`); kart, menü ya da mercek asla kaynaşmıyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'button',
        text: t(
          'The rim of clear glass mirrors a picture of what lies around it, taken now and then. Taken while a neighbour was still lit by a press (or swollen), it could keep that light on the rim after it had gone, until the pointer came back over the glass. While anything on the page moves or is lit, the glass now keeps the picture it has, and takes a new one at once when all is still.',
          'Şeffaf camın kenarı, çevresinin arada bir çekilen bir resmini yansıtır. Bu resim, bir komşu hâlâ basışın ışığıyla yanarken (ya da şişmişken) çekilirse, o ışık söndükten sonra da kenarda kalabiliyordu; imleç camın üzerine geri gelene kadar. Sayfada bir şey hareket ederken ya da yanarken cam artık elindeki resmi koruyor ve her şey durunca hemen yenisini çekiyor.',
        ),
      },
    ],
  },
]
