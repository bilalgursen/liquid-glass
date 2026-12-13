import { t, type Release } from '../types.ts'

export const RELEASES_V3: Release[] = [
  {
    version: '3.4.18',
    date: '2026-12-12',
    title: t('Carousel: the glass on the ends is back on touch screens.', 'Carousel: uçlardaki cam dokunmatik ekranlarda geri geldi.'),
    changes: [
      {
        kind: 'fixed',
        page: 'carousel',
        text: t(
          '3.4.17 left the ends plain on a touch screen, and with them went the bend and the parting colours. The glass (`bend`) is drawn there again. Under a finger the browser scrolls the row before a frame of the kit\'s can follow, so the glass now draws the slides where they will be a frame on, by how fast the row is going, and no longer a frame behind.',
          '3.4.17 dokunmatik ekranda uçları yalın bırakmıştı; kırılma ve ayrışan renkler de onunla gitmişti. Cam (`bend`) orada yeniden çiziliyor. Parmağın altında tarayıcı sırayı kitin bir karesi yetişemeden kaydırır; cam artık slaytları bir kare geriden değil, sıranın hızına göre bir kare sonra olacakları yerde çiziyor.',
        ),
      },
    ],
  },
  {
    version: '3.4.17',
    date: '2026-12-12',
    title: t('Carousel: smooth on a phone, and its last slide comes to the middle.', 'Carousel: telefonda akıcı, son slaydı da ortaya geliyor.'),
    changes: [
      {
        kind: 'fixed',
        page: 'carousel',
        text: t(
          'In Safari on an iPhone the last slide of a horizontal Carousel stopped at the window\'s edge and not in its middle. WebKit sized the row by what its slides hold and not by their size, so the room after the last one was lost; a slide now says its size as a width too.',
          'iPhone\'da Safari\'de yatay bir Carousel\'in son slaydı pencerenin ortasında değil kenarında duruyordu. WebKit sırayı slaytların boyutuna göre değil içlerindekine göre ölçüyordu, bu yüzden sonuncudan sonraki boşluk kayboluyordu; slayt artık boyutunu genişlik olarak da söylüyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'carousel',
        text: t(
          'On a touch screen the glass on the ends (`bend`) showed the slides a frame or two behind while the row was dragged: doubled pictures and a jump at the ends. A phone scrolls the row faster than the glass can be drawn, so on a touch screen the ends are now left plain; with a mouse or a trackpad nothing has changed.',
          'Dokunmatik ekranda uçlardaki cam (`bend`), sıra sürüklenirken slaytları bir iki kare geriden gösteriyordu: çift görüntü ve uçlarda sıçrama. Telefon sırayı camın çizilebildiğinden hızlı kaydırıyor; bu yüzden dokunmatik ekranda uçlar artık yalın bırakılıyor. Fare ya da izleme dörtgeniyle hiçbir şey değişmedi.',
        ),
      },
      {
        kind: 'improved',
        page: 'carousel',
        text: t(
          'The Carousel page opens with the vertical carousel, and the horizontal one is its example.',
          'Carousel sayfası dikey carousel ile açılıyor; yatay olan artık örneği.',
        ),
      },
    ],
  },
  {
    version: '3.4.16',
    date: '2026-12-12',
    title: t('Carousel: plain ends unless you ask for the fade.', 'Carousel: sen istemedikçe uçlar yalın.'),
    changes: [
      {
        kind: 'improved',
        page: 'carousel',
        text: t(
          'The ends of a Carousel no longer blur and fade by themselves, on any screen: `fade` on `GlassCarouselSlides` is now off unless you ask, and a slide is cut off where the window ends (or passes under the glass, with `bend`). `fade` brings the blur and the fade back as they were, and still takes `edge` and `blur`. If you relied on the old look, add `fade`.',
          'Bir Carousel\'in uçları artık hiçbir ekranda kendiliğinden bulanıklaşıp sönmüyor: `GlassCarouselSlides` üstündeki `fade` artık sen istemedikçe kapalı ve slayt pencerenin bittiği yerde kesiliyor (ya da `bend` ile camın altından geçiyor). `fade`, blur\'u ve sönmeyi eskisi gibi geri getirir; `edge` ve `blur` almaya devam eder. Eski görünüme güveniyorsan `fade` ekle.',
        ),
      },
    ],
  },
  {
    version: '3.4.15',
    date: '2026-12-12',
    title: t('Carousel: on a phone the ends only fade again.', 'Carousel: telefonda uçlar yine yalnızca sönüyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'carousel',
        text: t(
          'The blur that 3.4.14 drew on the ends of a Carousel on a phone is set aside for now: under Tailwind\'s `sm` the ends only fade, as they did before it. The controls keep their 48 px there, and nothing has changed from `sm` up.',
          '3.4.14\'ün telefonda bir Carousel\'in uçlarına çizdiği blur şimdilik kenara alındı: Tailwind\'in `sm` genişliğinin altında uçlar, ondan önce olduğu gibi yalnızca sönüyor. Kontroller orada 48 px kalıyor; `sm` ve üstünde hiçbir şey değişmedi.',
        ),
      },
    ],
  },
  {
    version: '3.4.14',
    date: '2026-12-12',
    title: t('Carousel on a phone: blurred ends and full-size controls.', 'Telefonda Carousel: bulanık uçlar ve tam boy kontroller.'),
    changes: [
      {
        kind: 'improved',
        page: 'carousel',
        text: t(
          'On a phone the ends of a Carousel only faded: the progressive blur is layers of `backdrop-filter`, which stutter over a row that moves there, so they were left out under Tailwind\'s `sm`. The same blur is now drawn there in WebGL2, by the canvases that already draw the glass on the ends, from a picture of each slide taken once: nothing is pictured while the row moves. It stops where the slide in the middle begins, so that one stays sharp. From `sm` up nothing has changed.',
          'Telefonda bir Carousel\'in uçları yalnızca sönüyordu: progressive blur, orada hareket eden bir sıranın üstünde takılan `backdrop-filter` katmanlarıdır ve bu yüzden Tailwind\'in `sm` genişliğinin altında bırakılmıştı. Aynı blur artık orada WebGL2 ile çiziliyor; uçlardaki camı zaten çizen canvas\'lar, her slaydın bir kez çekilen resminden çiziyor: sıra hareket ederken resim çekilmiyor. Ortadaki slaydın başladığı yerde bitiyor, yani o net kalıyor. `sm` ve üstünde hiçbir şey değişmedi.',
        ),
      },
      {
        kind: 'improved',
        page: 'carousel',
        text: t(
          'The controls under a Carousel stay 48 px on a phone. They used to drop to 32 px in every carousel under 420 px wide; now they do only where the row does not fit at 48 px, which the carousel measures. Beside a vertical carousel under 340 px wide the two columns are 32 px, so the slides keep their room, and the vertical example sizes its slides by the carousel\'s width there, so its pictures stay square.',
          'Bir Carousel\'in altındaki kontroller telefonda 48 px kalıyor. Eskiden 420 px\'ten dar her carousel\'de 32 px\'e düşüyorlardı; artık yalnızca satırın 48 px\'te sığmadığı yerde düşüyorlar, bunu carousel ölçüyor. 340 px\'ten dar bir dikey carousel\'in yanındaki iki sütun 32 px, böylece slaytlara yer kalıyor; dikey örnek de orada slaytlarını carousel\'in genişliğine göre boyutlandırıyor, yani resimleri kare kalıyor.',
        ),
      },
    ],
  },
  {
    version: '3.4.13',
    date: '2026-12-12',
    title: t('On a phone the frameworks stand in the page\'s own grid.', 'Telefonda framework\'ler sayfanın kendi ızgarasında duruyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'installation',
        text: t(
          'On a phone the frameworks on the Installation page now stand in the grid the landing page shows them in: React on a row of its own, the others two to a row, from rail to rail, with lines as thin as the rails and a rivet where the first and the last line meet them. The row of five of 3.4.12 made them too small to read. On a wider screen the row of five stays, each framework now in the middle of its column.',
          'Telefonda Kurulum sayfasındaki framework\'ler artık ana sayfadaki ızgarada duruyor: React kendi satırında, diğerleri ikişer ikişer, raydan raya; çizgileri raylar kadar ince, ilk ve son çizginin raylara değdiği yerde birer perçin var. 3.4.12\'nin beşli satırı onları okunmayacak kadar küçültüyordu. Geniş ekranda beşli satır duruyor, her framework artık sütununun ortasında.',
        ),
      },
      {
        kind: 'fixed',
        page: 'input',
        text: t(
          'In the first example Subscribe goes under the field wherever the two do not fit side by side, not only on a phone: the example now asks its own width (`@container`), not the screen\'s. In a narrow column, such as its tile on the docs index, the field was squeezed to a few letters beside the button.',
          'İlk örnekte Subscribe, ikisinin yan yana sığmadığı her yerde alanın altına iniyor, yalnızca telefonda değil: örnek artık ekranın değil kendi genişliğine bakıyor (`@container`). Dar bir sütunda, örneğin doküman girişindeki karosunda, alan butonun yanında birkaç harfe sıkışıyordu.',
        ),
      },
    ],
  },
  {
    version: '3.4.12',
    date: '2026-12-12',
    title: t('A button\'s shadow no longer jumps as a pull begins.', 'Bir butonun gölgesi çekme başlarken artık sıçramıyor.'),
    changes: [
      {
        kind: 'fixed',
        page: 'button',
        text: t(
          'Press a button, hold it and drag away: in the frame the pull began, its shadow grew at both sides at once, and shrank back in steps while the button was held and when it came to rest. The canvas takes more room in that frame, for the stretch, and the shadow fades out before the canvas\'s edge, so it moved out with it. The engine now knows which room is for the glass alone (`room` on a lens), and the shadow ends where it did before the pull. Button, Action Button and Button Group; a button that is not pulled draws what it drew, to the pixel.',
          'Bir butona bas, basılı tut ve sürükle: çekmenin başladığı karede gölgesi iki yanda birden büyüyor, buton tutulurken ve yerine dönerken de basamak basamak küçülüyordu. Tuval o karede esneme için daha çok yer alıyor, gölge de tuvalin kenarından önce sönüyor; kenarla birlikte o da dışarı kayıyordu. Motor artık hangi yerin yalnızca cam için olduğunu biliyor (lens\'te `room`) ve gölge çekmeden önce bittiği yerde bitiyor. Button, Action Button ve Button Group; çekilmeyen buton pikseline kadar eskisi gibi çiziliyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'installation',
        text: t(
          'On a phone the frameworks on the Installation page now stand in one row of five, their marks and their words a step smaller; they used to take three rows, two to a row.',
          'Telefonda Kurulum sayfasındaki framework\'ler artık beşi tek satırda duruyor, logoları ve yazıları bir boy küçük; eskiden ikişer ikişer üç satır tutuyordu.',
        ),
      },
    ],
  },
  {
    version: '3.4.11',
    date: '2026-12-12',
    title: t('Vue, Svelte, Solid and Angular are coming.', 'Vue, Svelte, Solid ve Angular geliyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'installation',
        text: t(
          'The Installation page now says which frameworks the kit is for: React today, and Vue, Svelte, Solid and Angular marked as coming soon, each under its own logo; the same list stands at the top of the docs menu and on the landing page. They are the frameworks UI SDK has a package for; the engine that draws the glass is plain TypeScript and stays the same in each.',
          'Kurulum sayfası artık kitin hangi framework\'ler için olduğunu söylüyor: bugün React; Vue, Svelte, Solid ve Angular ise yakında ibaresiyle, her biri kendi logosunun altında; aynı liste doküman menüsünün başında ve ana sayfada da duruyor. Bunlar UI SDK\'nın paketi olan framework\'ler; camı çizen motor düz TypeScript ve hepsinde aynı kalıyor.',
        ),
      },
    ],
  },
  {
    version: '3.4.10',
    date: '2026-12-12',
    title: t('Sweep\'s ring gathers before it leaves, and no longer bends the page while it waits.', 'Sweep\'in halkası kalkmadan önce toplanıyor; beklerken sayfayı artık bükmüyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'sweep',
        text: t(
          'A ring from under a control (`from: \'center\'`: Action Button\'s `sweep`, the Pay now button on this page) now gathers before it leaves, as the Center wave of Distortion Waves does and as a wave from an edge has done since 3.4.9: for a quarter of a second the page is drawn a little towards the control, and the ring leaves. That is its whole way in: the page is no longer leaned in while the work runs, in a picture of its own, nor struck when it is done, so nothing moves while the page waits and the wave begins as soon as the work is done, where it used to wait a second and a half at the least. The turn is lighter for it: measured as a phone runs it (the processor slowed six times), the ring on this page takes two pictures of the page where it took four or five, and 10 frames come late where 24 did. Only a page that a slide has already pulled in (`pullPage`, as on this site\'s landing page) keeps its lean and its blow, and its ring leaves at once, as before.',
          'Bir kontrolün altından çıkan halka (`from: \'center\'`: Action Button\'ın `sweep`\'i, bu sayfadaki Pay now butonu) artık kalkmadan önce toplanıyor; Distortion Waves\'in Center dalgası gibi ve 3.4.9\'dan beri kenardan gelen dalganın yaptığı gibi: çeyrek saniye boyunca sayfa kontrole doğru biraz çekiliyor ve halka kalkıyor. Girişin tamamı bu: sayfa artık iş sürerken kendi resminin içinde içe bükülmüyor, iş bitince de vurulmuyor; beklerken hiçbir şey kıpırdamıyor ve dalga iş biter bitmez başlıyor, eskiden en az bir buçuk saniye beklerdi. Dönüş bununla hafifledi: bir telefonun çalıştırdığı gibi ölçüldüğünde (işlemci altı kat yavaşlatılmış) bu sayfadaki halka, sayfanın dört beş resmi yerine iki resmini alıyor ve 24 yerine 10 kare geç geliyor. Yalnızca bir kaydırmanın önceden içe çektiği sayfa (`pullPage`, bu sitenin ana sayfasındaki gibi) bükülmesini ve vuruşunu koruyor; halkası da eskisi gibi hemen kalkıyor.',
        ),
      },
    ],
  },
  {
    version: '3.4.9',
    date: '2026-12-12',
    title: t('Sweep\'s wave has a look for light pages.', 'Sweep\'in dalgasının açık sayfalar için bir görünümü var.'),
    changes: [
      {
        kind: 'improved',
        page: 'sweep',
        text: t(
          'The wave now follows Distortion Waves as it stands today (its source of 10 December 2026), which draws a light surface differently: on a light page its colour is 40% fainter, the blur along its front lighter, the line at its edge and its particles near-black instead of white, and the near-white core behind the front is left out. The page\'s own colour decides, by the package\'s rule, as the wave leaves. On a dark page nothing changes, to the pixel; four colours of your own stay as they are on both. Measured against the package\'s preview frame by frame: the same numbers go to the shader in every frame, in both looks.',
          'Dalga artık Distortion Waves\'in bugünkü hâlini (10 Aralık 2026 kaynağı) izliyor; o da açık zemini farklı çiziyor: açık sayfada rengi %40 daha soluk, cephesi boyunca bulanıklık daha hafif, kenarındaki çizgi ve parçacıklar beyaz yerine siyaha yakın, cephenin ardındaki beyaza yakın çekirdek de yok. Karar, dalga kalkarken sayfanın kendi rengine göre, paketin kuralıyla verilir. Koyu sayfada pikseline kadar hiçbir şey değişmedi; kendi dört rengin iki zeminde de olduğu gibi kalır. Paketin önizlemesiyle kare kare ölçüldü: iki görünümde de her karede shader\'a aynı sayılar gidiyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'sweep',
        text: t(
          'A wave that comes from an edge of the screen (`top`, `bottom`, `left`, `right`) now gathers before it leaves, as Distortion Waves does: for half a second the page is drawn towards that edge, light gathers on it and particles run in to it, and then the front leaves. That is its whole way in: the page is no longer leaned in and struck first, so the wave begins as soon as the work is done. It now gathers and leaves along the whole of that edge, from one end to the other, where it used to leave from a part of it. A ring from under a control (`center`, Action Button, Slide to Confirm) keeps the lean and the blow and leaves at once, as before.',
          'Ekranın bir kenarından gelen dalga (`top`, `bottom`, `left`, `right`) artık kalkmadan önce toplanıyor, Distortion Waves\'teki gibi: yarım saniye boyunca sayfa o kenara doğru çekiliyor, ışık orada toplanıyor, parçacıklar oraya koşuyor, sonra cephe kalkıyor. Girişin tamamı bu: sayfa artık önce içe bükülüp vurulmuyor, dalga iş biter bitmez başlıyor. Artık o kenarın tamamında, bir uçtan öbürüne toplanıp kalkıyor; eskiden bir kısmından kalkıyordu. Bir kontrolün altından çıkan halka (`center`, Action Button, Slide to Confirm) bükülmeyi ve vuruşu koruyor, eskisi gibi hemen kalkıyor.',
        ),
      },
    ],
  },
  {
    version: '3.4.8',
    date: '2026-12-11',
    title: t('The value of a Slider rolls on drums.', 'Slider\'ın değeri tambur üzerinde dönüyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'slider',
        text: t(
          'The value beside the label no longer just changes: each digit turns on a drum to the new one, up for a larger value and down for a smaller one, keeps turning while the thumb is dragged and lands with a small bounce when it stops (the "Spinning counter" of Transitions.dev). It is a new file of the kit, `glass-counter.tsx` (`GlassCounter`), which the Slider installs with it; under reduced motion the number simply changes.',
          'Etiketin yanındaki değer artık yalnızca değişmiyor: her basamak yeni rakama bir tambur üzerinde dönüyor; değer büyüyünce yukarı, küçülünce aşağı. Başparmak sürüklenirken dönmeyi sürdürüyor, durunca küçük bir yaylanmayla yerine oturuyor (Transitions.dev\'in "Spinning counter" geçişi). Kit\'in yeni bir dosyası: `glass-counter.tsx` (`GlassCounter`); Slider ile birlikte kuruluyor. Azaltılmış harekette rakam yalnızca değişiyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'tabs',
        text: t(
          'The figure in the first Tabs example rolls the same way, with `GlassCounter` in place of the digit swap of 3.4.7. The Tabs item installs the file too.',
          'İlk Tabs örneğindeki rakam da aynı şekilde dönüyor: 3.4.7\'deki basamak değişiminin yerinde `GlassCounter` var. Tabs öğesi de dosyayı kuruyor.',
        ),
      },
    ],
  },
  {
    version: '3.4.7',
    date: '2026-12-11',
    title: t('Numbers change digit by digit.', 'Rakamlar basamak basamak değişiyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'tabs',
        text: t(
          'In the first Tabs example the figure above the control no longer rolls: the digits that changed leave upward into a blur and the new ones rise in from below and settle with a small bounce, the last two a moment after the others (the "Number pop-in" of Transitions.dev). The example no longer imports `@number-flow/react`.',
          'İlk Tabs örneğinde kontrolün üstündeki rakam artık kaymıyor: değişen basamaklar bulanıklaşarak yukarı çıkıyor, yenileri aşağıdan gelip küçük bir yaylanmayla yerine oturuyor; son iki basamak ötekilerden bir an sonra (Transitions.dev\'in "Number pop-in" geçişi). Örnek artık `@number-flow/react` içe aktarmıyor.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'The counts in the changelog filters change the same way.',
          'Sürüm notları filtrelerindeki sayılar da aynı şekilde değişiyor.',
        ),
      },
    ],
  },
  {
    version: '3.4.6',
    date: '2026-12-11',
    title: t('Menu opens the way an iOS 26 menu does: thrown towards its place, past it, and back.', 'Menu artık iOS 26 menüsü gibi açılıyor: yerine doğru fırlıyor, onu aşıyor ve geri geliyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'menu',
        text: t(
          'Menu has a new opening, in the same time as before. The button\'s glass used to pour towards the menu on one spring, tall and narrow first, while the items waited in their place. It is now thrown towards the menu as a pill and swells into it: the edge that faces the menu and the size run on springs of their own, so the edge by the button is carried along behind the body, the glass lands past the menu (about a seventh of the way along, a little across) and comes back, and takes the menu\'s own corners as it settles. The label goes at once, and the items come into focus under the glass a fifth larger than they are and settle to their size. The motion is the context menu of iOS 26, measured frame by frame on a screen recording and played over Menu\'s own time. Closing, the glass shrinks back into the button box to box. `MENU` has the new springs (`reach`, `size`, `reachAcross`, `sizeAcross`, `contentZoom`) in place of `lead` and `follow`, and `/menu-lab` has their sliders.',
          'Menu\'nün açılışı yenilendi, süresi aynı kaldı. Butonun camı eskiden tek bir yayla, önce uzun ve dar olarak menüye doğru akıyor, öğeler yerlerinde bekliyordu. Artık bir hap olarak menüye doğru fırlıyor ve şişerek ona dönüşüyor: menüye bakan kenar ile boyut kendi yaylarında gidiyor; böylece butondaki kenar gövdenin peşinden sürükleniyor, cam menüyü aşıyor (yol boyunca yaklaşık yedide bir, enine biraz) ve geri geliyor, otururken de menünün kendi köşelerini alıyor. Etiket hemen gidiyor; öğeler camın altında, olduklarından beşte bir büyük netleşip kendi boyutlarına oturuyor. Hareket iOS 26\'nın bağlam menüsü: bir ekran kaydında kare kare ölçüldü ve Menu\'nün kendi süresine yayıldı. Kapanırken cam kutudan kutuya butona geri küçülüyor. `MENU` içinde `lead` ve `follow` yerine yeni yaylar var (`reach`, `size`, `reachAcross`, `sizeAcross`, `contentZoom`); `/menu-lab` da bunların sürgülerini taşıyor.',
        ),
      },
    ],
  },
  {
    version: '3.4.5',
    date: '2026-12-11',
    title: t('One version everywhere, and the one in the header opens the changelog.', 'Her yerde tek sürüm; header\'daki sürüm notlarını açıyor.'),
    changes: [
      {
        kind: 'fixed',
        text: t(
          'The "What\'s new" row under the docs menu showed the version that last added a component (v3.2) while the header and the footer showed the current one. Every place now reads the same value.',
          'Doküman menüsünün altındaki "Yenilikler" satırı, en son bileşen ekleyen sürümü (v3.2) gösteriyordu; header ve footer ise güncel olanı. Artık her yer aynı değeri okuyor.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'The version under the name in the header is a link to the changelog.',
          'Header\'da adın altındaki sürüm, sürüm notlarına giden bir bağlantı.',
        ),
      },
    ],
  },
  {
    version: '3.4.4',
    date: '2026-12-11',
    title: t('A picture of the page costs less to take.', 'Sayfanın resmini almak daha ucuz.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'Taking a picture of the page reads fewer of each element\'s computed values: a box\'s four corners in one read, and only when something is drawn to them, and its `display`, `position` and fill once each. On a phone profile (the processor slowed six times) the script of a motion takes 16% less on Search and on Card and 9% less on Accordion, and fewer frames of Search and Accordion come late. What is drawn is the same, pixel for pixel.',
          'Sayfanın resmi alınırken her elemanın hesaplanmış değerlerinden daha azı okunuyor: bir kutunun dört köşesi tek okumayla ve yalnız oraya bir şey çizilecekse, `display`, `position` ve dolgusu da birer kez. Telefon profilinde (işlemci altı kat yavaşlatılmış) bir hareketin betiği Search\'te ve Card\'da %16, Accordion\'da %9 daha az sürüyor; Search ve Accordion\'da daha az kare geç kalıyor. Çizilen şey piksel piksel aynı.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'The kit\'s WebGL contexts no longer ask for a depth and a stencil buffer that nothing drew into: a little less GPU memory for every one of them (about 0.6 MB on the Button page and 10 MB on Carousel\'s, measured).',
          'Kitin WebGL bağlamları artık hiçbir şeyin çizmediği derinlik ve şablon tamponunu istemiyor: her biri için biraz daha az GPU belleği (ölçülen: Button sayfasında yaklaşık 0,6 MB, Carousel\'inkinde 10 MB).',
        ),
      },
    ],
  },
  {
    version: '3.4.3',
    date: '2026-12-11',
    title: t('Carousel is held back for more work.', 'Carousel üzerinde çalışmak için geri çekildi.'),
    changes: [
      {
        kind: 'removed',
        text: t(
          'Carousel is taken off the site, the registry and the llms files while it is worked on. Its name stays in the docs menu with "Soon" beside it, and it comes back when it is ready.',
          'Carousel, üzerinde çalışılırken siteden, registry\'den ve llms dosyalarından kaldırıldı. Adı, yanında "Yakında" yazısıyla doküman menüsünde duruyor; hazır olduğunda geri gelecek.',
        ),
      },
    ],
  },
  {
    version: '3.4.2',
    date: '2026-12-11',
    title: t('The name in the header is drawn with the hand of the logo.', 'Header\'daki ad logodaki elle çiziliyor.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'The name in the header is drawn with the hand of the OneMoreThink logo, where the logo has it: "Liquid Glass" stands where "more think" does, and under it, small and grey, the version and the word Beta.',
          'Header\'daki ad, OneMoreThink logosundaki elle, logodaki yerinde çiziliyor: "more think" yerine "Liquid Glass" yazıyor; altında da küçük ve gri, sürüm ve Beta sözü.',
        ),
      },
    ],
  },
  {
    version: '3.4.1',
    date: '2026-12-11',
    title: t('Glass reads the page behind it less often while the pointer moves.', 'İmleç hareket ederken cam arkasındaki sayfayı daha seyrek okuyor.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'While only the pointer moved, every clear glass on the screen took its picture of the page again every 120 ms, for a hover that could change what lay behind it: with many glasses on a page, moving the mouse over an empty part of it took about a hundred pictures a second. Now only glass the pointer is near (or was near a moment ago) takes one; the rest keep the picture they have, which is the same page. On a page of every component, slowed four times, that is 38% fewer pictures, 19% fewer uploads and a third fewer long frames; the screens compared before and after (at rest, hovered, held, opened) are the same.',
          'Yalnız imleç hareket ederken ekrandaki her şeffaf cam, arkasındaki bir hover değişebilir diye sayfanın resmini 120 ms\'de bir yeniden alıyordu: çok camlı bir sayfada farenin boş bir yerde gezinmesi saniyede yüz kadar resim demekti. Artık yalnız imlecin yakınındaki (ya da az önce yakınında olan) cam resim alıyor; diğerleri ellerindeki resmi, yani aynı sayfayı tutuyor. Bütün bileşenlerin olduğu, dört kat yavaşlatılmış bir sayfada %38 daha az resim, %19 daha az yükleme ve üçte bir daha az uzun kare; önce ve sonra karşılaştırılan ekranlar (durağan, üzerine gelinmiş, tutulmuş, açılmış) aynı.',
        ),
      },
      {
        kind: 'improved',
        page: 'slide-to-confirm',
        text: t(
          'A thumb that moves no longer makes the browser lay the page out again on every frame: the track\'s box is read before the frame writes the thumb, not after.',
          'Hareket eden topuz artık her karede tarayıcıya sayfayı yeniden yerleştirtmiyor: rayın kutusu kare topuzu yazmadan önce okunuyor, sonra değil.',
        ),
      },
    ],
  },
  {
    version: '3.4.0',
    date: '2026-12-10',
    title: t('Carousel: a row of slides with its neighbours in view.', 'Carousel: komşuları görünen bir slayt sırası.'),
    heldTitle: t('Fixes for Sweep and Button.', 'Sweep ve Button için düzeltmeler.'),
    changes: [
      {
        kind: 'new',
        page: 'carousel',
        text: t(
          'Carousel is a row of slides you browse by dragging, flicking, a trackpad swipe, the arrow keys or a tap on a neighbour. The current slide sits in the middle and its neighbours wait at the sides, smaller and dimmer the further they are. Under them a pill of dots whose current one is a bar, and round glass buttons, the kit\'s own Button, for previous and next; with an `interval` there is a play button too, and the bar fills as each slide\'s time runs. At the two ends the slides go out of focus and fade away, under a progressive blur. The first time its controls are seen, the play button and the dots come up from below as one body of glass, and the button buds off the pill as a layer buds off Search\'s field; previous and next arrive the same way. The look is that of Arc UI\'s Carousel and the dots are those of Chánh Đại\'s Apple Carousel (both MIT); the behaviour is UI SDK\'s Carousel.',
          'Carousel; sürükleyerek, savurarak, izleme dörtgeninde kaydırarak, ok tuşlarıyla ya da bir komşuya dokunarak gezilen bir slayt sırası. Geçerli slayt ortada durur; komşuları yanlarda, uzaklaştıkça daha küçük ve daha soluk bekler. Altlarında, geçerli olanı bir çubuk olan bir nokta hapı ve önceki ile sonraki için yuvarlak cam butonlar, kitin kendi Button\'ı; bir `interval` verilirse bir oynat butonu da gelir ve çubuk her slaytın süresi boyunca dolar. İki uçta slaytlar bir progressive blur\'un altında bulanıklaşıp söner. Kontrolleri ilk görüldüğünde oynat butonu ile noktalar aşağıdan tek bir cam gövde olarak gelir ve buton, Search\'ün alanından bir katman kopar gibi haptan kopar; önceki ve sonraki de aynı şekilde gelir. Görünüm Arc UI Carousel\'inin, noktalar Chánh Đại\'nin Apple Carousel\'inindir (ikisi de MIT); davranış UI SDK\'nın Carousel\'inden gelir.',
        ),
      },
      {
        kind: 'new',
        page: 'carousel',
        text: t(
          'With `bend` on `GlassCarouselSlides` the two ends are thick glass as well: a slide that passes under an edge is pushed towards the middle and its colours part, like through the rim of a lens, under the same blur and fade. The law of the bend is that of HorizonX\'s Glass Edge Slider, read off its running preview; the numbers are the kit\'s own (`CAROUSEL.bend`), and an object in place of `true` changes some of them.',
          '`GlassCarouselSlides` üzerindeki `bend` ile iki uç ayrıca kalın cam olur: bir kenarın altından geçen slayt ortaya doğru itilir ve bir merceğin kenarından bakılıyormuş gibi renkleri ayrışır, aynı bulanıklığın ve sönmenin altında. Kırılmanın kuralı, çalışan önizlemesinden okunan HorizonX Glass Edge Slider\'ınkidir; sayılar kitin kendisinindir (`CAROUSEL.bend`) ve `true` yerine verilen bir nesne bunların bazılarını değiştirir.',
        ),
      },
      {
        kind: 'new',
        page: 'carousel',
        text: t(
          'A slide the row is sent to (a dot, a neighbour tapped, an arrow key, the rotation) arrives softly: on a critically damped spring of 5 rad/s (`CAROUSEL.glide`), the step of HorizonX\'s Glass Edge Slider, read off its running preview. UI SDK still moves the row, on its own quicker spring; the slides are shown that much behind it, and their size, their dimness and the glass on the ends follow what is shown. A drag let go keeps UI SDK\'s spring, and with reduced motion nothing glides.',
          'Sıranın gönderildiği slayt (bir nokta, dokunulan bir komşu, bir ok tuşu, otomatik oynatma) yumuşakça gelir: 5 rad/s\'lik kritik sönümlü bir yayla (`CAROUSEL.glide`); bu, çalışan önizlemesinden okunan HorizonX Glass Edge Slider\'ın adımıdır. Sırayı yine UI SDK kendi daha hızlı yayıyla hareket ettirir; slaytlar onun o kadar gerisinde gösterilir ve boyutları, solukluğu ve uçlardaki cam gösterileni izler. Bırakılan bir sürükleme UI SDK\'nın yayını korur; azaltılmış harekette hiçbir şey süzülmez.',
        ),
      },
      {
        kind: 'new',
        page: 'carousel',
        text: t(
          '`orientation="vertical"` stands it up: a column of slides that scrolls up and down, as tall as `height` says, with the ends that blur, fade and bend at the top and the bottom. The controls stand beside it, at the middle of its height: play and the dots (one under the other, with a bar that fills downwards) at its start, up and down at its end. They arrive as the row\'s do, the play button budding off the pill\'s top. The page has the example.',
          '`orientation="vertical"` onu ayağa kaldırır: `height` kadar uzun, yukarı aşağı kayan bir slayt sütunu; bulanıklaşan, sönen ve kırılan uçlar üstte ve altta. Kontroller yanında, yüksekliğinin ortasında durur: başında oynat ve noktalar (alt alta, çubuğu aşağı doğru dolar), sonunda yukarı ve aşağı. Satırdakiler gibi gelirler; oynat butonu hapın tepesinden kopar. Örneği sayfada.',
        ),
      },
      {
        kind: 'fixed',
        page: 'sweep',
        text: t(
          'A Slide to Confirm that ends in a sweep: the light its thumb takes as it succeeds was cut off on a straight line a little above the thumb, at the edge of the box marked `data-sweep-keep`, and it showed on a dark page. The picture of the leaning page now fades out over that box\'s padding, so the light fades with it. A control with no box around it is drawn as it was.',
          'Sweep ile biten bir Slide to Confirm: topuzun başarıda aldığı ışık, topuzun biraz üstünde, `data-sweep-keep` ile işaretli kutunun kenarında düz bir çizgide kesiliyordu; koyu sayfada belli oluyordu. Bükülen sayfanın resmi artık o kutunun iç boşluğu boyunca sönüyor, ışık da onunla birlikte. Çevresinde kutu olmayan bir kontrol eskisi gibi çiziliyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'button',
        text: t(
          'Two glass buttons one over the other, near enough to melt into one body (a press or a pull brings them there): the upper one\'s shadow stopped at a straight line between the two. Each now casts its shadow whole, on both sides of that line. Buttons side by side draw as they did.',
          'Üst üste duran, tek gövdeye eriyecek kadar yakın iki cam buton (bir basış ya da çekiş onları oraya getirir): üsttekinin gölgesi ikisinin arasındaki düz bir çizgide kesiliyordu. Artık her biri gölgesini o çizginin iki yanına da bütün olarak düşürüyor. Yan yana duran butonlar eskisi gibi çiziliyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'button',
        text: t(
          'Clear glass mirrors the page around it on its rim. When a neighbour took another colour, the rim took the new colours whole, on a single frame. It now goes over to them in about half a second, slowly out of the old colours and slowly into the new ones, as a breath (`MIRROR.fade` in `engine.ts`, in milliseconds; 0 is at once, as before). The two small pictures are mixed on the GPU apart from the glass, so the glass itself reads no more than it did, and a picture that shows nothing new starts nothing.',
          'Saydam cam, çevresindeki sayfayı kenarında yansıtır. Bir komşu başka renge geçtiğinde kenar yeni renkleri tek karede, bir anda alıyordu. Artık onlara yaklaşık yarım saniyede geçiyor: eski renklerden yavaşça çıkıp yenilerine yavaşça giriyor, bir nefes gibi (`engine.ts` içinde `MIRROR.fade`, milisaniye; 0 eskisi gibi bir anda). İki küçük resim GPU\'da camdan ayrı karıştırılır; camın kendisi eskisinden fazlasını okumaz, yeni bir şey göstermeyen resim de hiçbir şey başlatmaz.',
        ),
      },
      {
        kind: 'fixed',
        page: 'button',
        text: t(
          'Glass beside a box that scrolls (a button next to a list, or next to a column of slides) went on mirroring what stood there before the scroll, until it was hovered or pressed: of several such buttons one showed the new colours and the others waited. The engine now listens for every glass that mirrors, whatever it is made of (a button, a Select or a menu\'s control, a Search field, a badge, a lens): each takes its picture of the surroundings again once the box has come to rest, none while it scrolls, and they all go over to the new colours together.',
          'Kayan bir kutunun yanındaki cam (bir listenin ya da bir slayt sütununun yanındaki buton), üzerine gelinene ya da basılana kadar kaydırmadan önce orada duranı yansıtmayı sürdürüyordu: böyle birkaç butondan biri yeni renkleri gösterirken diğerleri bekliyordu. Artık motor, neyden yapılmış olursa olsun yansıtan her camı dinliyor (bir buton, bir Select ya da menü kontrolü, bir Search alanı, bir rozet, bir mercek): her biri çevresinin resmini kutu durduğunda yeniden alıyor, kayarken almıyor; hepsi yeni renklere birlikte geçiyor.',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'The picture of the page that glass bends, and that a page leans in with before a Sweep, now rounds each corner of a box as the page does and sees a mask that is one gradient. A shape rounded on one side only (a dome, a bowl) no longer turns into a pill or a square while the page leans, and a progressive blur keeps its bands in place of one blurred box: both showed on a Carousel when the theme was switched. Boxes whose four corners are alike and given in px, and pages without such masks, are pictured pixel for pixel as before.',
          'Camın büktüğü ve bir Sweep öncesinde sayfanın eğilirken kullandığı sayfa resmi artık bir kutunun her köşesini sayfanın yuvarladığı gibi yuvarlıyor ve tek bir gradyandan oluşan maskeyi görüyor. Yalnızca bir yanı yuvarlak bir şekil (bir kubbe, bir kâse) sayfa eğilirken hapa ya da kareye dönmüyor; kademeli bir bulanıklık da tek bir bulanık kutu yerine kendi bantlarını koruyor: ikisi de tema değiştirilirken bir Carousel üzerinde görünüyordu. Dört köşesi aynı olan ve px ile verilmiş kutular ve böyle maskesi olmayan sayfalar önceki gibi, piksel piksel aynı resmediliyor.',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'The site\'s Docs panel: the line above llms.txt bent at both ends, because it was the top border of the rounded link under it. It is a straight line now.',
          'Sitenin Doküman paneli: llms.txt üstündeki çizgi iki ucunda kıvrılıyordu, çünkü altındaki yuvarlak köşeli bağlantının üst kenarıydı. Artık düz bir çizgi.',
        ),
      },
    ],
  },
  {
    version: '3.2.13',
    date: '2026-12-10',
    title: t('Checkbox: no stray pixels inside the box.', 'Checkbox: kutunun içinde başıboş piksel yok.'),
    changes: [
      {
        kind: 'fixed',
        page: 'checkbox',
        text: t(
          'On some screens and graphics cards a Checkbox showed a few dark pixels inside its box, on the diagonal towards its top left corner, checked or not. The shader of Checkbox, Switch and Slider asked for the direction of a slope that is flat exactly there, which has no answer, and some GPUs drew the pixel wrong. Those pixels are now drawn as the flat glass they are; every other pixel is unchanged.',
          'Bazı ekranlarda ve ekran kartlarında Checkbox, işaretli olsun olmasın, kutusunun içinde, sol üst köşesine giden köşegende birkaç koyu piksel gösteriyordu. Checkbox, Switch ve Slider\'ın gölgelendiricisi tam orada düz olan bir eğimin yönünü soruyordu; bunun bir cevabı yok ve bazı GPU\'lar o pikseli yanlış çiziyordu. O pikseller artık oldukları gibi, düz cam olarak çiziliyor; diğer bütün pikseller aynı.',
        ),
      },
    ],
  },
  {
    version: '3.2.12',
    date: '2026-12-10',
    title: t('Glass shows a border one side at a time, as the page draws it.', 'Cam kenarlığı sayfanın çizdiği gibi, kenar kenar gösteriyor.'),
    changes: [
      {
        kind: 'fixed',
        text: t(
          'The picture of the page that glass bends read only the top border of a box and drew it on all four sides. A box with only `border-top` came out as a frame, one with only a bottom, left or right border (a divider, a rail, an accent) had no line at all, and a CSS triangle came out as a square. Each side is now drawn in its own width, style and colour, cut on the mitre where two of them meet. A box whose four sides are alike is drawn exactly as before. Thanks to HEOJUNFO.',
          'Camın büktüğü sayfa resmi bir kutunun yalnızca üst kenarlığını okuyup dört kenara birden çiziyordu. Yalnız `border-top` verilen kutu çerçeve olarak çıkıyor, yalnız alt, sol ya da sağ kenarlığı olan (bir ayırıcı, bir ray, bir vurgu) hiç çizilmiyor, CSS üçgeni de kare oluyordu. Artık her kenar kendi kalınlığı, stili ve rengiyle çiziliyor, iki kenarın buluştuğu köşe çapraz kesiliyor. Dört kenarı aynı olan kutu eskisi gibi çiziliyor. Teşekkürler HEOJUNFO.',
        ),
      },
    ],
  },
  {
    version: '3.2.11',
    date: '2026-12-09',
    title: t('Button Group: an item with `reveal` no longer opens and shuts by itself as the page loads.', 'Button Group: `reveal` verilen öğe sayfa yüklenirken artık kendiliğinden açılıp kapanmıyor.'),
    changes: [
      {
        kind: 'fixed',
        page: 'button-group',
        text: t(
          'On a page that sets `interpolate-size: allow-keywords` (this site does), an item with `reveal` opened to its word and shut again by itself as the page loaded, pushing the groups beside it: once the word was measured its width went from `auto` to a number, and with that setting the change is a transition. The word now keeps `interpolate-size: numeric-only` for itself, so a closed item stays closed from the first paint.',
          '`interpolate-size: allow-keywords` kullanan bir sayfada (bu site kullanıyor) `reveal` verilen bir öğe sayfa yüklenirken kendiliğinden kelimesine açılıp kapanıyor, yanındaki grupları da itiyordu: kelime ölçülünce genişliği `auto`dan bir sayıya geçiyor, o ayarla bu değişim bir geçiş oluyordu. Kelime artık kendi içinde `interpolate-size: numeric-only` tutuyor; kapalı bir öğe ilk çizimden itibaren kapalı kalıyor.',
        ),
      },
    ],
  },
  {
    version: '3.2.10',
    date: '2026-12-09',
    title: t('The header no longer carries a Changelog link.', 'Header\'da artık Sürüm notları bağlantısı yok.'),
    changes: [
      {
        kind: 'removed',
        text: t(
          'Changelog is gone from the row of links in the header. It is still in the Docs panel, the phone menu, the sidebar of the docs and the footer.',
          'Sürüm notları header\'daki bağlantı sırasından kaldırıldı. Doküman panelinde, telefon menüsünde, dokümanın yan menüsünde ve alt bilgide duruyor.',
        ),
      },
    ],
  },
  {
    version: '3.2.9',
    date: '2026-12-09',
    title: t('Slider: lensScale makes the held lens smaller.', 'Slider: lensScale basılı merceği küçültüyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'slider',
        text: t(
          '`RangeSlider` takes `lensScale`: the size of the lens while the thumb is held. 1, the default, is the lens it has always had; lower values, down to 0.57, open a smaller one for a tight toolbar or a sidebar, and its bend, rim and shadow shrink with it. The thumb at rest does not change.',
          '`RangeSlider` artık `lensScale` alıyor: tutamak basılıyken merceğin boyutu. Varsayılan 1, her zamanki mercek; 0,57\'ye kadar inen değerler dar bir araç çubuğu ya da kenar çubuğu için daha küçük bir mercek açar, bükmesi, kenarı ve gölgesi de onunla küçülür. Duran tutamak değişmez.',
        ),
      },
    ],
  },
  {
    version: '3.2.8',
    date: '2026-12-09',
    title: t('Tabs: the vertical example speaks Turkish on the Turkish page.', 'Tabs: dikey örnek Türkçe sayfada Türkçe.'),
    changes: [
      {
        kind: 'fixed',
        page: 'tabs',
        text: t(
          'The vertical example on the Tabs page had its tool names and their descriptions in English on the Turkish page too. They follow the page\'s language now.',
          'Tabs sayfasındaki dikey örnekte araç adları ve açıklamaları Türkçe sayfada da İngilizceydi. Artık sayfanın dilini izliyorlar.',
        ),
      },
    ],
  },
  {
    version: '3.2.7',
    date: '2026-12-09',
    title: t('Tabs: the vertical example is on the page, and the billing switch example is gone.', 'Tabs: dikey örnek sayfada, ödeme seçici örneği kaldırıldı.'),
    changes: [
      {
        kind: 'improved',
        page: 'tabs',
        text: t(
          'The Tabs page shows the vertical example under Examples: a list of tools whose lens is dragged up and down.',
          'Tabs sayfası dikey örneği Örnekler başlığı altında gösteriyor: merceği yukarı aşağı sürüklenen bir araç listesi.',
        ),
      },
      {
        kind: 'removed',
        page: 'tabs',
        text: t(
          'The billing switch example under "Your own markup" is removed from the Tabs page. `GlassLens` itself is unchanged, and the steps for putting it on your own markup stay.',
          '"Kendi işaretlemen" başlığı altındaki ödeme seçici örneği Tabs sayfasından kaldırıldı. `GlassLens` aynı duruyor; onu kendi işaretlemene koymanın adımları yerinde.',
        ),
      },
    ],
  },
  {
    version: '3.2.6',
    date: '2026-12-09',
    title: t('Tabs and GlassLens support dragging in a vertical list.', 'Tabs ve GlassLens dikey listede sürüklemeyi destekliyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'tabs',
        text: t(
          '`GlassLens` now follows vertical tab lists when given `orientation="vertical"`, when its container carries `aria-orientation="vertical"` or `data-orientation="vertical"`, or when its options stack in a column: dragging tracks the vertical axis, `touch-action` switches to `pan-x`, and native link drags on `<a role="tab">` items no longer cancel a drag. `GlassTabs` adds `orientation="vertical"` with stacked concentric corners and `ArrowUp` / `ArrowDown` support.',
          '`GlassLens` artık `orientation="vertical"` verildiğinde, kabı `aria-orientation="vertical"` ya da `data-orientation="vertical"` taşıdığında veya seçenekleri bir sütunda dizildiğinde dikey listeleri izliyor: sürükleme dikey ekseni takip ediyor, `touch-action` `pan-x` oluyor ve `<a role="tab">` öğelerindeki tarayıcı bağlantı sürüklemesi artık sürüklemeyi iptal etmiyor. `GlassTabs`, eş merkezli köşeler ve `ArrowUp` / `ArrowDown` desteğiyle `orientation="vertical"` ekliyor.',
        ),
      },
    ],
  },
  {
    version: '3.2.5',
    date: '2026-12-09',
    title: t('Glass no longer shows what a closed details element hides.', 'Cam, kapalı bir details öğesinin gizlediğini artık göstermiyor.'),
    changes: [
      {
        kind: 'fixed',
        text: t(
          'The picture the glass takes of the page included what a closed `<details>` holds, and anything inside an element with `content-visibility: hidden`: the browser keeps boxes for them, but none of it is on screen. Glass over such a place, and a page that leans or turns, showed content the page did not. Of a closed `<details>` only its summary is drawn now, and an element with `content-visibility: hidden` is drawn without what is inside it.',
          'Camın sayfadan aldığı resim, kapalı bir `<details>`\'in içindekileri ve `content-visibility: hidden` olan bir öğenin içindeki her şeyi de içeriyordu: tarayıcı bunların kutularını tutuyor ama hiçbiri ekranda değil. Böyle bir yerin üzerindeki cam, bir de eğilen ya da dönen sayfa, sayfada olmayan içeriği gösteriyordu. Artık kapalı bir `<details>`\'in yalnızca özeti çiziliyor; `content-visibility: hidden` olan bir öğe de içindekiler olmadan çiziliyor.',
        ),
      },
    ],
  },
  {
    version: '3.2.4',
    date: '2026-12-08',
    title: t('Date Reel: the Monday button of the example is purple.', 'Date Reel: örnekteki Pazartesi butonu mor.'),
    changes: [
      {
        kind: 'improved',
        page: 'date-reel',
        text: t(
          'In Date Reel\'s example, the tinted Monday, 9:00 button is purple instead of green.',
          'Date Reel örneğinde renkli Pazartesi, 09:00 butonu yeşil yerine mor.',
        ),
      },
    ],
  },
  {
    version: '3.2.3',
    date: '2026-12-08',
    title: t('Date Reel: no dark box in the band on iPhone, and it follows a change of language without a reload.', 'Date Reel: iPhone\'da bantta koyu bir kare yok ve dil değişince sayfa yenilenmeden ona uyuyor.'),
    changes: [
      {
        kind: 'fixed',
        page: 'date-reel',
        text: t(
          'Date Reel read the page\'s language once, when it mounted: switched without a reload (the language switch in the footer), it kept the old month names and its AM/PM reel, or the lack of one, until the page was reloaded. It now follows `<html lang>` and hands the language to UI SDK, so the months, the clock and the AM/PM reel change with it, and the value stays.',
          'Date Reel sayfanın dilini bir kez, ilk kurulduğunda okuyordu: dil sayfa yenilenmeden değişince (alt bilgideki dil seçimi) ay adları ve ÖÖ/ÖS makarası (ya da makaranın olmaması) sayfa yenilenene kadar eski dilde kalıyordu. Artık `<html lang>`\'ı izliyor ve dili UI SDK\'ya da veriyor; aylar, saat düzeni ve ÖÖ/ÖS makarası onunla birlikte değişiyor, seçili değer korunuyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'date-reel',
        text: t(
          'On iPhone, a reel turned by the finger showed a dark box in the band, at the start of the reel, for as long as it turned. UI SDK selects the segment\'s text each time its value changes, and iOS draws that selection itself, ignoring the page\'s styles. A reel focused by a press now makes its field fully transparent, which iOS takes as a field with nothing to show; reached by the keyboard, it keeps its focus ring.',
          'iPhone\'da parmakla döndürülen bir makara, döndüğü sürece bantta, makaranın başında koyu bir kare gösteriyordu. UI SDK, segmentin değeri her değiştiğinde metnini seçiyor; iOS da bu seçimi sayfanın stillerine bakmadan kendisi çiziyor. Artık basılarak odaklanan bir makaranın alanı tamamen saydam; iOS bunu gösterilecek bir şeyi olmayan bir alan sayıyor. Klavyeyle gelindiğinde odak halkası yerinde.',
        ),
      },
    ],
  },
  {
    version: '3.2.2',
    date: '2026-12-08',
    title: t('Date Reel\'s page says what its clock is in each language: 24 hours in Turkish, with no AM/PM.', 'Date Reel\'in sayfası saatin her dilde ne olduğunu söylüyor: Türkçede 24 saat, ÖÖ/ÖS yok.'),
    changes: [
      {
        kind: 'fixed',
        page: 'date-reel',
        text: t(
          'Date Reel\'s page spoke of an AM/PM wheel as if every language had one. The wheels follow the page language\'s clock: in Turkish it is 24 hours and there is no AM/PM wheel, as there never was on the Turkish pages; AM/PM is only for a language with a 12 hour clock, such as English. The text of `hourCycle` and `locale` says so too.',
          'Date Reel\'in sayfası ÖÖ/ÖS (AM/PM) makarasından her dilde varmış gibi söz ediyordu. Makaralar sayfanın dilinin saat düzenine uyar: Türkçede saat 24\'lüktür ve ÖÖ/ÖS makarası yoktur, Türkçe sayfalarda da hiç olmadı; AM/PM yalnızca İngilizce gibi 12 saat kullanan bir dilde çıkar. `hourCycle` ve `locale` açıklamaları da bunu söylüyor.',
        ),
      },
    ],
  },
  {
    version: '3.2.1',
    date: '2026-12-08',
    title: t('Components in the header is a link to the docs index, the footer logo goes to onemorethink.dev, and the README and the skill list Input and Date Reel.', 'Header\'daki Bileşenler doküman girişine giden bir bağlantı, alt bilgideki logo onemorethink.dev\'e gidiyor; README ve skill Input ile Date Reel\'i de sayıyor.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'Components in the header no longer opens a panel: the set has outgrown it. It is a link to the docs index, whose grid shows every component live. The list stays in the sidebar and in the phone menu.',
          'Header\'daki Bileşenler artık bir panel açmıyor: set ona sığmaz oldu. Her bileşeni canlı gösteren ızgaranın bulunduğu doküman girişine giden bir bağlantı. Liste yan menüde ve telefon menüsünde duruyor.',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'The OneMoreThink logo in the footer goes to onemorethink.dev, the studio\'s own site, instead of this site\'s home page.',
          'Alt bilgideki OneMoreThink logosu bu sitenin ana sayfası yerine stüdyonun kendi sitesine, onemorethink.dev\'e gidiyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'ai',
        text: t(
          'Input and Date Reel were missing from the table of the set in the README and from the skill\'s tables (which component for which need, and where to import it from). Both are there now.',
          'Input ile Date Reel, README\'deki setin tablosunda ve skill\'in tablolarında (hangi ihtiyaca hangi bileşen, nereden içe aktarılır) yoktu. İkisi de artık orada.',
        ),
      },
    ],
  },
  {
    version: '3.2.0',
    date: '2026-12-08',
    title: t('Date Reel: a date and time picker of wheels that glide on when flicked and land on an entry.', 'Date Reel: savrulunca süzülen ve bir girdiye inen makaralardan bir tarih ve saat seçici.'),
    changes: [
      {
        kind: 'new',
        page: 'date-reel',
        text: t(
          'Date Reel is a date and time picker on UI SDK\'s Date Input: every segment is a wheel, and its input lies over it, so the keyboard, typing and the form are UI SDK\'s. Flick a wheel and it glides on and lands on an entry; drag it past its end and it stretches and comes back; tap an entry to turn it in. The band across the wheels is a flat fill, not glass. Its motion was measured frame by frame on Arc UI\'s Date reel (`DATE_REEL`).',
          'Date Reel, UI SDK\'nın Date Input\'u üzerinde bir tarih ve saat seçici: her segment bir makara ve input\'u onun üstünde duruyor; böylece klavye, yazma ve form UI SDK\'nın. Bir makarayı savur, süzülür ve bir girdiye iner; sonunun ötesine sürükle, esner ve geri gelir; bir girdiye dokun, şeride döner. Makaraların ortasından geçen şerit cam değil, düz bir dolgu. Hareketi Arc UI\'ın Date reel\'inde kare kare ölçüldü (`DATE_REEL`).',
        ),
      },
    ],
  },
  {
    version: '3.1.7',
    date: '2026-12-07',
    title: t('Install commands pin the shadcn CLI, and agents take only how an example calls a component.', 'Kurulum komutları shadcn CLI sürümünü sabitliyor; ajanlar bir örnekten yalnız bileşenin nasıl çağrıldığını alıyor.'),
    changes: [
      {
        kind: 'fixed',
        page: 'ai',
        text: t(
          'Every install command runs `shadcn@4.24.1` instead of `shadcn@latest`, so the CLI an agent runs is one that was checked. The skill, llms.txt and the registry tell agents to copy an example\'s imports, props and composition, and to replace its text, data and links with the user\'s own. Thanks to 2KU77B0N3S, who reported both from a security scan of the skill.',
          'Her kurulum komutu `shadcn@latest` yerine `shadcn@4.24.1` çalıştırıyor; böylece ajanın çalıştırdığı CLI denetlenmiş bir sürüm. Skill, llms.txt ve registry ajanlara bir örneğin içe aktarmalarını, prop\'larını ve yapısını kopyalamasını, metnini, verisini ve bağlantılarını ise kullanıcınınkilerle değiştirmesini söylüyor. İkisini de skill\'in bir güvenlik taramasından bildiren 2KU77B0N3S\'e teşekkürler.',
        ),
      },
      {
        kind: 'fixed',
        page: 'card',
        also: ['button'],
        text: t(
          'The examples no longer link to the project: Card\'s calendar shows two ordinary events, and Button\'s `asChild` example is a link to the docs.',
          'Örnekler artık projeye bağlantı vermiyor: Card\'ın takviminde iki sıradan etkinlik var, Button\'ın `asChild` örneği belgelere giden bir bağlantı.',
        ),
      },
    ],
  },
  {
    version: '3.1.6',
    date: '2026-12-07',
    title: t('A new sponsor: Fatih Kadir Akın.', 'Yeni bir sponsor: Fatih Kadir Akın.'),
    changes: [
      {
        kind: 'new',
        text: t(
          'Fatih Kadir Akın (@f) now sponsors Liquid Glass, shown by GitHub picture and name: under Individual sponsors on the Sponsors page, in the sponsor panel beside every docs page on wide screens, at the end of a docs page where the panel is not shown, and in the README on GitHub. Thank you.',
          'Fatih Kadir Akın (@f) artık Liquid Glass\'ın sponsoru. GitHub profil resmi ve adı Sponsorlar sayfasında Bireysel sponsorlar altında, geniş ekranlarda her doküman sayfasının yanındaki sponsor panelinde, panelin görünmediği yerde doküman sayfasının sonunda ve GitHub\'daki README\'de duruyor. Teşekkürler.',
        ),
      },
    ],
  },
  {
    version: '3.1.5',
    date: '2026-12-06',
    title: t('Input is frosted again, in Search\'s field glass; its example\'s button is blue and its field has no clear button.', 'Input yeniden buzlu, Search\'ün alan camında; örneğinin butonu mavi ve alanında temizle düğmesi yok.'),
    changes: [
      {
        kind: 'fixed',
        page: 'input',
        text: t(
          'The field is made of Search\'s field glass again (`tint` 0.74, 3.5 px of frost, its hairline edge and Card\'s shadow by default): in Button\'s glass it was clear inside, and text read poorly on a busy backdrop.',
          'Alan yeniden Search\'ün alan camından (varsayılan `tint` 0.74, 3.5 px buzlanma, ince kenar çizgisi ve Card\'ın gölgesi): Button\'ın camında içi saydamdı ve hareketli bir arka planda yazı zor okunuyordu.',
        ),
      },
      {
        kind: 'improved',
        page: 'input',
        text: t(
          'The first example\'s Subscribe button is tinted glass in Apple\'s system blue, so the field\'s call to action stands out, and its field has no clear button (`clearable={false}`): Subscribe is the one thing beside it to press.',
          'İlk örnekteki Subscribe butonu artık Apple\'ın sistem mavisinde renkli cam; böylece alanın eylem çağrısı öne çıkıyor. Alanında temizle düğmesi yok (`clearable={false}`): yanında basılacak tek şey Subscribe.',
        ),
      },
    ],
  },
  {
    version: '3.1.4',
    date: '2026-12-06',
    title: t('Input has Button\'s glass; its message tells you when it shows, and on a phone the example\'s button makes room for it.', 'Input, Button\'ın camını aldı; mesajı göründüğünü haber veriyor ve telefonda örneğin butonu ona yer açıyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'input',
        text: t(
          'The field is made of Button\'s glass now, as clear and as full of light as the GlassButton beside it (`tint` 0.6 and no frost by default, where it had Search\'s frosted field glass at 0.74 and 3.5 px), so a field and its button read as one material.',
          'Alan artık Button\'ın camından: yanındaki GlassButton kadar berrak ve ışık dolu (varsayılan `tint` 0.6 ve buzlanma yok; önceden Search\'ün buzlu alan camıydı, 0.74 ve 3.5 px). Böylece bir alan ve butonu tek bir malzeme gibi görünüyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'input',
        text: t(
          'GlassInputError takes `onShownChange`: it is called with `true` as the pill comes in and `false` as it starts to go, on the same frame. The pill floats and takes no room, so this is how what is below it makes room. The first example uses it: on a phone its Subscribe button goes under the field, in the middle, and moves down out of the message\'s way while it shows, its glass going with it.',
          'GlassInputError artık `onShownChange` alıyor: hap gelirken `true`, gitmeye başlarken `false` ile, aynı karede çağrılıyor. Hap süzülür ve yer kaplamaz; altındakinin ona yer açması bununla oluyor. İlk örnek bunu kullanıyor: telefonda Subscribe butonu alanın altına, ortaya iniyor ve mesaj görünürken onun yolundan aşağı kayıyor, camı da onunla birlikte.',
        ),
      },
    ],
  },
  {
    version: '3.1.3',
    date: '2026-12-06',
    title: t('A toast that arrives in one place of the screen clears the toasts standing in another.', 'Ekranın bir yerine gelen toast, başka bir yerde duran toast\'ları kaldırıyor.'),
    changes: [
      {
        kind: 'fixed',
        page: 'toast',
        text: t(
          'With two toasters on the page in different places (one at the top, one at the bottom), a toast arriving in one left the other\'s toasts on the screen, and both stood there at once. Now the newest news wins: as a toast arrives, the toasters standing elsewhere with a queue of their own are cleared, and their toasts leave as they always do. A stack in the same place, the swipe and an update to a toast that is already showing are as they were.',
          'Sayfada farklı yerlerde iki toaster varken (biri üstte, biri altta), birine gelen toast ötekinin toast\'larını ekranda bırakıyordu ve ikisi aynı anda duruyordu. Artık son gelen haber baskın: bir toast gelince başka yerde duran, kendi kuyruğu olan toaster\'lar temizleniyor ve toast\'ları her zamanki gibi gidiyor. Aynı yerdeki yığın, kaydırarak kapatma ve zaten görünen bir toast\'un güncellenmesi olduğu gibi.',
        ),
      },
    ],
  },
  {
    version: '3.1.2',
    date: '2026-12-06',
    title: t('The light on a Tabs lens and a Slide to Confirm thumb peaks sooner and fades faster.', 'Tabs merceğindeki ve Slide to Confirm başparmağındaki ışık daha erken parlayıp daha çabuk sönüyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'tabs',
        also: ['slide-to-confirm'],
        text: t(
          'The light a Tabs lens takes as it lands, and the one a Slide to Confirm thumb takes when the slide ends in success, now peak in about 75 ms and are gone in about 0.7 s, where they took some 200 ms to peak and 1.4 s to fade. They have a timing of their own (`GLOW_BRIEF` in `engine.ts`, asked for with `light(view, { brief: true })`); the light of a press on a button is as it was.',
          'Tabs merceğinin yerine otururken aldığı ışık ve Slide to Confirm başparmağının kaydırma başarıyla bitince aldığı ışık artık yaklaşık 75 ms\'de en parlak hâline geliyor ve 0,7 saniye civarında sönüyor; önceden parlaması 200 ms, sönmesi 1,4 saniye kadar sürüyordu. Kendi zamanlamaları var (`engine.ts` içinde `GLOW_BRIEF`, `light(view, { brief: true })` ile istenir); bir butona basıştaki ışık olduğu gibi kaldı.',
        ),
      },
    ],
  },
  {
    version: '3.1.1',
    date: '2026-12-06',
    title: t('Dialog is laid out as Apple lays out an alert.', 'Dialog, Apple\'ın bir uyarıyı dizdiği gibi diziliyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'dialog',
        text: t(
          'The inside of the pane follows the Alerts page of Apple\'s Human Interface Guidelines, measured on its drawings: the title and the message 22 px in from the edge, the buttons 14 px, as 48 px capsules that share the row in one width with the main action trailing, and corners of 38 px that run with the buttons\' own. Three answers, or two whose words need more than half the row, stack with the main action on top and Cancel at the bottom (`stack` on the footer decides it yourself). The main action is Apple\'s blue, and `destructive` is now Apple\'s red in words on the soft button, for an answer that destroys what the visitor did not set out to destroy. An alert is narrower (20rem), `GlassDialogIcon` puts an icon over the title, and Command-Period closes the pane as Escape does. The trash example now confirms with the main action and offers "Don\'t ask again", and a new example asks with three answers.',
          'Panonun içi, Apple\'ın İnsan Arayüzü Yönergeleri\'ndeki Alerts sayfasını izliyor, çizimleri üzerinden ölçülerek: başlık ve mesaj kenardan 22 px, butonlar 14 px içeride; butonlar satırı eşit genişlikte paylaşan 48 px\'lik kapsüller, ana eylem sonda; 38 px\'lik köşeler de butonların köşeleriyle birlikte akıyor. Üç yanıt ya da sözcükleri satırın yarısından fazlasını isteyen iki yanıt, ana eylem en üstte ve Cancel en altta olacak biçimde alt alta diziliyor (footer\'daki `stack` bunu senin seçmeni sağlıyor). Ana eylem Apple\'ın mavisi; `destructive` artık ziyaretçinin yok etmeye niyetlenmediği bir şeyi yok eden yanıt için yumuşak buton üstünde Apple\'ın kırmızısıyla sözcükler. Uyarı daha dar (20rem), `GlassDialogIcon` başlığın üstüne bir ikon koyuyor ve Command-Nokta panoyu Escape gibi kapatıyor. Çöp örneği artık ana eylemle onaylıyor ve "Bir daha sorma" sunuyor; yeni bir örnek de üç yanıtla soruyor.',
        ),
      },
    ],
  },
  {
    version: '3.1.0',
    date: '2026-12-06',
    title: t('Input: a field whose clear button is a droplet of it.', 'Input: temizle düğmesi kendi damlası olan bir alan.'),
    changes: [
      {
        kind: 'new',
        page: 'input',
        text: t(
          'Input is a text field of frosted glass on UI SDK\'s Input. Type in it and its clear button pinches off its end as a droplet; press it and the text goes, the caret stays, and the droplet melts back in. Submit a value that fails its check and the field shakes while `GlassInputError` rises in under it as a pill, then goes up and out two seconds later: Lué Studio\'s contact form, frame for frame. It takes a Field\'s label, text or an icon around the value (`start`, `end`), three sizes, and every native input prop.',
          'Input, UI SDK\'nın Input\'u üzerinde buzlu camdan bir metin alanı. İçine yazınca temizle düğmesi ucundan bir damla olarak kopar; basınca yazı gider, imleç kalır ve damla geri erir. Kontrolden geçemeyen bir değer gönderilince alan sallanır, `GlassInputError` da altında bir hap olarak belirir ve iki saniye sonra yukarı çıkıp gider: kare kare Lué Studio\'nun iletişim formu. Bir Field\'ın etiketini, değerin etrafında metin ya da ikon (`start`, `end`), üç boyutu ve her yerel input prop\'unu alır.',
        ),
      },
    ],
  },
  {
    version: '3.0.22',
    date: '2026-12-06',
    title: t('Sweep plays the wave alone; on a phone the footer puts Resources beside Docs.', 'Sweep yalnız dalgayı oynatıyor; telefonda alt bilgi Kaynaklar\'ı Doküman\'ın yanına alıyor.'),
    changes: [
      {
        kind: 'removed',
        page: 'sweep',
        text: t(
          'The band is set aside as a look to choose, to come back later, made better: `look` is gone from `sweepPage` and from Action Button\'s `sweep`, and the example on the Sweep page no longer offers Wave and Band. What crosses the screen is the wave. The band still plays by itself where there is no WebGL2, and this site\'s theme switch keeps it.',
          'Bant, seçilecek bir görünüm olarak şimdilik kenara kondu; ileride daha iyi hâliyle dönecek: `look`, `sweepPage`\'den ve Action Button\'ın `sweep`\'inden kalktı; Sweep sayfasındaki örnek de artık Dalga ile Bant arasında seçtirmiyor. Ekrandan geçen şey dalga. Bant, WebGL2 olmayan yerde yine kendiliğinden oynuyor; bu sitenin tema düğmesi de onu koruyor.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'On a phone the footer no longer runs down one side: Resources sits beside Docs, and Components follows under them.',
          'Telefonda alt bilgi artık tek bir kenardan aşağı uzamıyor: Kaynaklar Doküman\'ın yanında duruyor, Bileşenler de onların altında.',
        ),
      },
    ],
  },
  {
    version: '3.0.21',
    date: '2026-12-06',
    title: t('The first sponsor: ThriveOnDev, at Gold.', 'İlk sponsor: ThriveOnDev, Altın kademede.'),
    changes: [
      {
        kind: 'new',
        text: t(
          'ThriveOnDev is Liquid Glass\'s first sponsor, at the Gold tier. Its logo now stands on the Sponsors page, in the sponsor panel beside every docs page on wide screens, at the end of a docs page where the panel is not shown, and in the README on GitHub. Thank you.',
          'ThriveOnDev, Liquid Glass\'ın ilk sponsoru, Altın kademede. Logosu artık Sponsorlar sayfasında, geniş ekranlarda her doküman sayfasının yanındaki sponsor panelinde, panelin görünmediği yerde doküman sayfasının sonunda ve GitHub\'daki README\'de duruyor. Teşekkürler.',
        ),
      },
    ],
  },
  {
    version: '3.0.20',
    date: '2026-12-05',
    title: t('An icon in a Button Group shows its word; the light on a Tabs lens fades all the way out.', 'Button Group\'taki bir ikon yazısını gösteriyor; Tabs merceğindeki ışık sonuna kadar sönüyor.'),
    changes: [
      {
        kind: 'fixed',
        page: 'tabs',
        text: t(
          'The soft light a lens takes as it lands no longer goes out in one step near its end. The lens was handed back to the flat highlight as soon as it had stopped moving, with some of the light still on it; it now stays until the light has faded.',
          'Merceğin yerine otururken aldığı yumuşak ışık artık sonuna doğru bir adımda kesilmiyor. Mercek, hareketi biter bitmez, üzerinde hâlâ ışık varken düz vurguya geri veriliyordu; artık ışık sönene kadar yerinde kalıyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'button-group',
        text: t(
          'An icon item can show its word: give it `reveal="Back"` and, under the pointer or the keyboard\'s focus, the word comes in beside the icon while the body grows to it and the bodies beside it make room. It goes again after. The change is `GlassReveal` of `glass-layer.tsx`, which the header of a Toast list now uses too. In the first example Back and Snooze do it, and Archive and Report do on a phone, where they are icons.',
          'Bir ikon öğesi yazısını gösterebiliyor: `reveal="Back"` ver; imleç altında ya da klavye odağında yazı ikonun yanına gelir, gövde ona göre büyür ve yanındaki gövdeler yer açar. Sonra yine gider. Geçiş, `glass-layer.tsx` içindeki `GlassReveal`\'dır; bir Toast listesinin başlığı da artık onu kullanıyor. İlk örnekte Back ve Snooze bunu yapıyor; Archive ve Report da ikon oldukları telefonda.',
        ),
      },
      {
        kind: 'improved',
        page: 'toast',
        text: t(
          'The two buttons over an open list change between their word and their icon as a notification centre\'s do. The word and the icon lie one over the other at the button\'s leading edge and fade through each other while the button grows or shrinks to the one it shows, in 320 ms that begin as gently as they end. Before, what a button showed was built anew at every change, so it jumped to the other at once and only the padding moved.',
          'Açık listenin üstündeki iki buton, yazısı ile simgesi arasında bir bildirim merkezindeki gibi geçiyor. Yazı ile simge butonun baş kenarında üst üste duruyor ve buton gösterdiğinin genişliğine büyüyüp küçülürken birbirinin içinden solarak değişiyor: yumuşak başlayıp yumuşak biten 320 ms içinde. Önceden butonun gösterdiği her değişimde baştan kuruluyor, bu yüzden bir anda ötekine atlıyor ve yalnızca iç boşluk hareket ediyordu.',
        ),
      },
    ],
  },
  {
    version: '3.0.19',
    date: '2026-12-05',
    title: t('Slider, Switch and Checkbox no longer need three.js.', 'Slider, Switch ve Checkbox artık three.js istemiyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'slider',
        text: t(
          'Slider, Switch and Checkbox are now drawn in plain WebGL2, as the rest of the kit is. Their renderer no longer needs `three`: the install adds only UI SDK, and a project that used `three` for nothing else can remove it. The picture is the same: the shader is the one three.js built out of the old code, kept statement for statement, and the old and the new renderer were compared pixel by pixel.',
          'Slider, Switch ve Checkbox artık kitin geri kalanı gibi düz WebGL2 ile çiziliyor. Çizicileri `three` paketini istemiyor: kurulum yalnızca UI SDK\'yı ekler, `three`\'yi başka bir şey için kullanmayan proje onu kaldırabilir. Görüntü aynı: gölgelendirici, three.js\'in eski koddan ürettiğinin satır satır korunmuş hâli; eski ve yeni çizici piksel piksel karşılaştırıldı.',
        ),
      },
      {
        kind: 'improved',
        page: 'switch',
        text: t(
          'Drawn in plain WebGL2 and without `three`, like Slider; it looks as it did.',
          'Slider gibi `three` olmadan, düz WebGL2 ile çiziliyor; görünüşü aynı.',
        ),
      },
      {
        kind: 'improved',
        page: 'checkbox',
        text: t(
          'Drawn in plain WebGL2 and without `three`, like Slider; it looks as it did.',
          'Slider gibi `three` olmadan, düz WebGL2 ile çiziliyor; görünüşü aynı.',
        ),
      },
    ],
  },
  {
    version: '3.0.18',
    date: '2026-12-05',
    title: t('Search loses its blue ring, the Action Button example is blue, and Toast\'s bottom example sits on the grid.', 'Search mavi halkasını bırakıyor, Action Button örneği mavi, Toast\'ın alttaki örneği ızgaranın üstünde.'),
    changes: [
      {
        kind: 'fixed',
        page: 'search',
        text: t(
          'The field no longer draws a blue ring around itself. The ring 3.0.16 added for the keyboard showed on every press as well, since a text field counts as focused by the keyboard however it was reached; the caret says where focus is, as before.',
          'Alan artık çevresine mavi bir halka çizmiyor. 3.0.16\'nın klavye için eklediği halka her basışta da görünüyordu, çünkü bir metin alanı nasıl gelinirse gelinsin klavyeyle odaklanmış sayılır; odağın nerede olduğunu eskisi gibi imleç söylüyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'action-button',
        text: t(
          'The button of the first example is blue with white text, and what it sends across the page on a success is now the wave, in the same blue (`colors`), in place of the band.',
          'İlk örneğin butonu mavi, yazısı beyaz; başarıda sayfadan geçirdiği şey de artık bant değil, aynı mavide dalga (`colors`).',
        ),
      },
      {
        kind: 'improved',
        page: 'action-button',
        text: t(
          'The swell at the end of an action is lit: as the success lands the button takes the light of a press at its middle, which holds a moment and fades as it spreads. It is the engine\'s rule for every button that swells by itself (GlassLayer\'s `pulse`), so nothing is set for it.',
          'Bir eylemin sonundaki şişme artık ışıklı: başarı yerine otururken buton, ortasında bir basışın ışığını alıyor; ışık bir an kalıp yayılarak sönüyor. Kendi kendine şişen her buton için motorun kuralı bu (GlassLayer\'ın `pulse`\'ı), ayarlanacak bir şey yok.',
        ),
      },
      {
        kind: 'improved',
        page: 'slide-to-confirm',
        text: t(
          'The thumb is lit as the slide ends in success: where it swells with the check it takes the light of a press, and on a white thumb, which cannot get brighter, the light spills around it.',
          'Kaydırma başarıyla bittiğinde topuz ışık alıyor: onay işaretiyle şiştiği anda bir basışın ışığını alıyor; daha fazla parlayamayan beyaz topuzda ışık çevresine taşıyor.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'Glass that lands by itself is lit softly as it does, with the light of a choice: the lens of Tabs as it arrives on a tab, and an Accordion item as it opens. Nothing is set for it; menus and lists already light where they were pressed.',
          'Kendi kendine yerine oturan cam, otururken hafifçe ışık alıyor; bir seçimin ışığıyla: bir sekmeye varan Tabs merceği ve açılan Accordion öğesi. Ayarlanacak bir şey yok; menüler ve listeler zaten basıldıkları yerde ışıklanıyor.',
        ),
      },
      {
        kind: 'new',
        page: 'sweep',
        text: t(
          '`SWEEP.sink` (off by default, `tune: { sink: 1 }` for one turn): what was pressed goes in with the page once its sweep has begun, shrinking towards the point as the page beside it does, instead of being left as it is. A slide\'s pull before the sweep is not touched. The landing page\'s slide turns it on: its label, its spinner and its thumb are drawn in with the page. `SWEEP.beat` (ms, 0 by default) makes the blow wait once the work is done: what was pressed shows its success first, and the blow and the wave come as its light fades. The landing page waits 380 ms, and its slide is no longer kept in front of the wave (`under: null`): the wave crosses it as it crosses the page.',
          '`SWEEP.sink` (varsayılan olarak kapalı, tek bir dönüş için `tune: { sink: 1 }`): basılan şey, dönüşü başladıktan sonra olduğu gibi bırakılmak yerine sayfayla birlikte içeri çekilir; yanındaki sayfa gibi noktaya doğru küçülür. Dönüşten önceki kaydırma çekişine dokunulmaz. Ana sayfadaki kaydırma bunu açıyor: yazısı, dönen işareti ve topuzu sayfayla birlikte içeri çekiliyor. `SWEEP.beat` (ms, varsayılan 0) iş bittikten sonra vuruşu bekletir: basılan şey önce başarısını gösterir, vuruş ve dalga onun ışığı sönerken gelir. Ana sayfa 380 ms bekliyor; kaydırması da artık dalganın önünde tutulmuyor (`under: null`): dalga onun üstünden de sayfanın üstünden geçtiği gibi geçiyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'action-button',
        text: t(
          'A clear Action Button with `sweep` and `from: \'center\'` no longer stays a pill of the page\'s colour in the middle of the band: the ring crosses clear glass as it crosses the page, so its colour shows in the button too. A filled button is kept in front of the ring, as before. `sweepPage` takes `under: null` for the same.',
          '`sweep` ve `from: \'center\'` verilmiş berrak bir Action Button artık bandın ortasında sayfa renginde bir hap olarak kalmıyor: halka berrak camın üstünden de sayfanın üstünden geçtiği gibi geçiyor, rengi butonda da görünüyor. Dolu bir buton eskisi gibi halkanın önünde kalıyor. Aynısı için `sweepPage` `under: null` alıyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'toast',
        text: t(
          'The Types and promises example sends its toasts to the bottom of the screen, at its end.',
          'Türler ve promise\'ler örneği bildirimlerini ekranın altına, sonuna gönderiyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'toast',
        text: t(
          'The example with messages at the bottom of the screen no longer has fields of colour behind it: like the other examples on the page, it sits on the fine grid on the page\'s own colour, centred on the button.',
          'Ekranın altında mesajlar örneğinin arkasında artık renk alanları yok: sayfadaki öbür örnekler gibi, sayfanın kendi renginde, düğmeye ortalanmış ince ızgaranın üstünde duruyor.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'Docs: with the Quick switch on, the Code tab of that example shows `tempo="quick"` on its component, which is what to write to get the same speed. Off, the code is the file as it is. The Button page no longer has the switch: nothing in its first example changes.',
          'Dokümanlar: Hızlı anahtarı açıkken o örneğin Kod sekmesi bileşenin üstünde `tempo="quick"` gösteriyor; aynı hızı almak için yazılacak olan bu. Kapalıyken kod, dosyanın kendisi. Button sayfasında anahtar artık yok: ilk örneğinde değişen bir şey yok.',
        ),
      },
    ],
  },
  {
    version: '3.0.17',
    date: '2026-12-04',
    title: t('Glass asks the GPU only for the pixels it shows, and the first sweep is made ready ahead.', 'Cam GPU\'dan yalnızca gösterdiği pikselleri istiyor, ilk dönüş de önceden hazırlanıyor.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'Every glass asks the GPU only for the pixels it shows. A glass was drawn over the whole of its canvas, which is larger than the glass itself (room for its shadow, or the whole track of a thumb). The draw is now cut to the glass and its shadow, and only that part is copied to the screen. On the landing page\'s slide that is about a third of the canvas; on the docs pages, from a fifth of it to most of it by component. Glass that melts into another, droplets and a button\'s halo are drawn whole, as before, and so are Card and Search. Nothing on the screen changes: on every docs page, walked and pressed, each draw cut this way was drawn once more in full, and every pixel outside the cut was empty. This is the GPU\'s work, which slowing the processor does not slow: what it gives on a phone has to be seen on a phone.',
          'Her cam GPU\'dan yalnızca gösterdiği pikselleri istiyor. Cam, kendisinden büyük olan tuvalinin tamamına çiziliyordu (gölgesi için bırakılan pay, ya da bir topuzun bütün rayı). Çizim artık camın kendisiyle gölgesine kadar kesiliyor ve ekrana yalnızca o kısım kopyalanıyor. Ana sayfadaki kaydırmada bu, tuvalin yaklaşık üçte biri; doküman sayfalarında, bileşene göre, beşte birinden çoğuna kadar. Bir başkasına karışan cam, damlalar ve bir düğmenin halesi eskisi gibi bütün çiziliyor; Card ve Search de öyle. Ekranda hiçbir şey değişmiyor: gezilip basılan her doküman sayfasında, bu şekilde kesilen her çizim bir kez de bütün olarak çizildi ve kesimin dışındaki her piksel boş çıktı. Bu GPU\'nun işi; işlemciyi yavaşlatmak onu yavaşlatmıyor: telefonda ne kazandırdığı telefonda görülür.',
        ),
      },
      {
        kind: 'improved',
        page: 'sweep',
        text: t(
          'The page\'s lean (`pullPage`, `sweepPage`, a toast\'s arrival) is drawn only where it shows. While a slide has only just been taken, the lean moves nothing by as much as a fifth of a pixel, and the whole screen was filled with an empty picture on every frame: those frames are no longer drawn, and the others are cut to as far out as the lean reaches. Where it does not show, the shader no longer reads the page\'s picture. What the first sweep needs (the lean\'s shader and its picture of the page, the wave\'s shaders) is made ahead, while the page is idle: `warmSweep()`, which `pullPage` calls by itself `SWEEP.warm` ms after it is called. On a phone slowed six times, the first pull of the landing page\'s slide stopped twice, for 67 to 83 ms, with ten shaders compiled in the middle of it; it now compiles none, and each of the two stops is a single dropped frame. Frame by frame nothing changes: the old shader and the new gave the same pixels on every frame compared, a slide\'s pull, a toast\'s arrival and the theme switch among them.',
          'Sayfanın bükülmesi (`pullPage`, `sweepPage`, bir toast\'ın gelişi) yalnızca göründüğü yere çiziliyor. Kaydırma daha yeni tutulmuşken bükülme hiçbir şeyi pikselin beşte biri kadar bile oynatmaz; buna rağmen her karede bütün ekran boş bir resimle dolduruluyordu: o kareler artık çizilmiyor, öbürleri de bükülmenin vardığı yere kadar kesiliyor. Görünmediği yerde shader artık sayfanın resmini okumuyor. İlk dönüşün ihtiyaç duydukları (bükülmenin shader\'ı ve sayfa resmi, dalganın shader\'ları) sayfa boştayken önceden hazırlanıyor: `warmSweep()`; `pullPage` onu, çağrılmasından `SWEEP.warm` ms sonra kendisi çağırır. Altı kat yavaşlatılmış bir telefonda ana sayfadaki kaydırmanın ilk çekişi iki kez, 67 ile 83 ms arasında duruyordu; ortasında on shader derleniyordu. Artık hiç derlemiyor ve iki duruşun her biri tek bir kaçan kare. Kare kare hiçbir şey değişmiyor: eski shader ile yenisi, karşılaştırılan her karede aynı pikselleri verdi; bir kaydırmanın çekişi, bir toast\'ın gelişi ve tema düğmesi de bunların arasında.',
        ),
      },
    ],
  },
  {
    version: '3.0.16',
    date: '2026-12-04',
    title: t('Action Button says when it failed, Search shows its focus, and text clears its contrast.', 'Action Button başarısızlığı söylüyor, Search odağını gösteriyor, yazılar kontrastını tutturuyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'action-button',
        text: t(
          'New `errorLabel`: after a failed action it takes the label\'s place until the next press, and screen readers hear it too. The failing example uses it, so a failure no longer passes in silence.',
          'Yeni `errorLabel`: başarısız bir eylemden sonra bir sonraki basışa dek etiketin yerini alır, ekran okuyucular da duyar. Başarısız örnek bunu kullanıyor; bir hata artık sessizce geçmiyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'search',
        text: t(
          'The field shows a focus ring when it is reached by the keyboard. Until now only the caret said where focus was.',
          'Alan, klavyeyle gelindiğinde bir odak halkası gösteriyor. Şimdiye dek odağın nerede olduğunu yalnızca imleç söylüyordu.',
        ),
      },
      {
        kind: 'fixed',
        page: 'tabs',
        text: t(
          'On a phone under 360px the first example takes the small size: its four large segments were cut off at both sides.',
          '360px\'ten dar bir telefonda ilk örnek küçük boyu kullanıyor: dört büyük bölümü iki yandan kesiliyordu.',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'Text that fell just short of 4.5:1 clears it: code comments in dark mode, the New, Improved and Fixed pills on a hovered or current row, faint text on the muted surface, and the grey captions of the examples on the light stage. The success label of the Sweep example is dark on its green, and the error toast in the Toast example says how to recover.',
          '4.5:1\'in az altında kalan yazılar artık onu geçiyor: koyu temada kod yorumları, üstüne gelinen ya da açık olan satırdaki Yeni, İyileştirildi ve Düzeltildi etiketleri, soluk yüzeydeki silik yazılar ve açık sahnedeki örneklerin gri açıklamaları. Sweep örneğinin başarı etiketi yeşilin üstünde koyu, Toast örneğindeki hata mesajı da nasıl düzeleceğini söylüyor.',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'Site: the section you are in is marked in the header by weight as well as colour; inline code wraps instead of running out of the changelog on a phone; a long table of contents scrolls inside its column; and on the docs index the name under each example no longer covers the example.',
          'Site: başlıkta bulunduğun bölüm yalnız renkle değil kalınlıkla da belli; satır içi kod telefonda sürüm notlarının dışına taşmak yerine alt satıra geçiyor; uzun bir içindekiler listesi kendi sütununda kayıyor; doküman girişinde de her örneğin altındaki ad artık örneğin üstüne binmiyor.',
        ),
      },
    ],
  },
  {
    version: '3.0.14',
    date: '2026-12-04',
    title: t('The theme switch turns with fewer dropped frames.', 'Tema düğmesi daha az kare kaçırarak dönüyor.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'The theme switch in the header swaps the colours without working out the style of the whole page a second time. It held every transition off with a stylesheet while the theme changed, and taking that stylesheet away again, two frames into the turn, made the browser restyle every element on the page: on the docs index, about 5,700 of them, for about 100 ms on a phone slowed six times. The transitions the swap starts are now finished as soon as they are made, before a frame is drawn. There, the swap drops 2 frames where it dropped 3, on every press (in both languages); on lighter pages, such as the landing page, it drops as many as before, and the frame the colours change in can last a refresh or two longer. Nothing on the screen changes, frame by frame.',
          'Başlıktaki tema düğmesi renkleri, sayfanın tamamının stilini ikinci kez hesaplatmadan değiştiriyor. Tema değişirken bütün geçişleri bir stil sayfasıyla durduruyordu; dönüşün iki karesi sonra o stil sayfasının kaldırılması, tarayıcıya sayfadaki her öğenin stilini yeniden hesaplatıyordu: belgeler ana sayfasında yaklaşık 5.700 öğe, altı kat yavaşlatılmış bir telefonda yaklaşık 100 ms. Değişimin başlattığı geçişler artık başladıkları anda, bir kare çizilmeden bitiriliyor. Orada renk değişimi her basışta 3 yerine 2 kare kaçırıyor (iki dilde de); açılış sayfası gibi daha hafif sayfalarda eskisi kadar kare kaçırıyor, renklerin değiştiği kare ise bir iki yenileme süresi uzayabiliyor. Ekranda, kare kare, hiçbir şey değişmiyor.',
        ),
      },
    ],
  },
  {
    version: '3.0.13',
    date: '2026-12-04',
    title: t('Slide to Confirm: while the thumb moves, only the part of the track the glass reads is sent to the GPU.', 'Slide to Confirm: topuz hareket ederken GPU\'ya rayın yalnızca camın okuduğu kısmı gidiyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'slide-to-confirm',
        text: t(
          'While the thumb moves, the glass sends the GPU only the part of the track\'s picture it can read: what lies under the thumb, as far as it bends and blurs it. Until now the whole picture went up on every frame. On the landing page\'s slide, pulled on a phone slowed six times, the picture sent during a pull went from about 212 MB to about 82 MB, in as many uploads. Nothing on the screen changes, frame by frame, and every other glass is drawn as before: the engine does this only for glass that asks for it, as the slide now does.',
          'Topuz hareket ederken cam, rayın resminden GPU\'ya yalnızca okuyabildiği kısmı gönderiyor: topuzun altında kalanı, büktüğü ve bulanıklaştırdığı yere kadar. Şimdiye dek her karede resmin tamamı gidiyordu. Altı kat yavaşlatılmış bir telefonda ana sayfadaki kaydırma çekilirken gönderilen resim, aynı sayıda yüklemede, yaklaşık 212 MB\'tan 82 MB\'a indi. Ekranda, kare kare, hiçbir şey değişmiyor; öbür camların hepsi eskisi gibi çiziliyor: motor bunu yalnızca isteyen cam için yapıyor, kaydırmanın artık yaptığı gibi.',
        ),
      },
    ],
  },
  {
    version: '3.0.12',
    date: '2026-12-04',
    title: t('Checkbox no longer leaves a white dot behind when it is unchecked.', 'Checkbox işareti kaldırılınca artık arkasında beyaz bir nokta bırakmıyor.'),
    changes: [
      {
        kind: 'fixed',
        page: 'checkbox',
        text: t(
          'Unchecked, the box no longer keeps a small white dot where the check began: the mark is drawn inside the box\'s clip and not at all once it has faded out. Thanks to Axyl1410 for the fix.',
          'İşareti kaldırılan kutu, onay işaretinin başladığı yerde artık küçük beyaz bir nokta tutmuyor: işaret kutunun kırpmasının içinde çiziliyor, söndükten sonra hiç çizilmiyor. Düzeltme için Axyl1410\'a teşekkürler.',
        ),
      },
    ],
  },
  {
    version: '3.0.11',
    date: '2026-12-04',
    title: t('Sweep: what the page does not show is not looked at.', 'Sweep: sayfanın göstermediğine bakılmıyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'sweep',
        text: t(
          'When a sweep looks for the page\'s own view transition names, as the turn starts and once the new page is there, it no longer goes inside an element that is not displayed: nothing in it is in the transition, whatever its name, and the browser had to work out a style for each of its elements, one by one, while the screen stood still. On a phone that is the docs\' sidebar and their table of contents. Turning the landing page to the docs on a phone, 340 of 2,173 style lookups are gone, and the sweep\'s search for names takes a fifth to a half of the time it did (about 15 ms to 3–6 ms on a phone slowed six times, with the profiler on). The whole frozen frame is a few hundred milliseconds, so this is within its noise. Nothing on the screen changes, frame by frame.',
          'Sweep, dönüş başlarken ve yeni sayfa geldiğinde sayfanın kendi view transition adlarını ararken artık görüntülenmeyen bir öğenin içine girmiyor: adı ne olursa olsun, içindeki hiçbir şey geçişte yer almıyor, ama tarayıcı ekran dururken oradaki her öğenin stilini tek tek hesaplamak zorunda kalıyordu. Telefonda bunlar dokümanların kenar çubuğu ve içindekiler tablosu. Telefonda ana sayfadan dokümanlara dönerken 2.173 stil sorgusundan 340\'ı kalktı; Sweep\'in ad araması eskisinin beşte biri ile yarısı arasında bir sürede bitiyor (altı kat yavaşlatılmış bir telefonda, profiler açıkken yaklaşık 15 ms\'den 3–6 ms\'ye). Donmuş karenin tamamı birkaç yüz milisaniye olduğundan bu, onun gürültüsü içinde kalıyor. Ekranda, kare kare, hiçbir şey değişmiyor.',
        ),
      },
    ],
  },
  {
    version: '3.0.10',
    date: '2026-12-04',
    title: t('Slide to Confirm: one picture of the track a frame while the thumb moves.', 'Slide to Confirm: topuz hareket ederken her karede rayın tek resmi.'),
    changes: [
      {
        kind: 'improved',
        page: 'slide-to-confirm',
        text: t(
          'While the clear thumb moves over a shimmering label, the glass takes one picture of the track a frame where it took two. The band of light is painted into that picture by hand, cut from a picture of the lit label, and that picture of the lit label was taken again on every frame, though the lit label never changes: only the band moves over it. It is now taken once and kept, and taken again only when the label\'s size, text, colour or font, the page\'s language or the theme changes, or a font loads. On the landing page\'s slide, pulled on a phone slowed six times, the pictures taken during a pull went from about 185 to about 110. Nothing on the screen changes, frame by frame.',
          'Berrak topuz ışıldayan bir etiketin üstünde hareket ederken cam, her karede rayın iki yerine tek bir resmini alıyor. Işık bandı o resme elle çiziliyor, aydınlık etiketin bir resminden kesilerek; aydınlık etiketin o resmi her karede yeniden alınıyordu, oysa aydınlık etiket hiç değişmiyor, üstünden yalnızca bant geçiyor. Artık bir kez alınıp saklanıyor; yalnızca etiketin boyu, yazısı, rengi ya da yazı tipi, sayfanın dili veya tema değiştiğinde ya da bir yazı tipi yüklendiğinde yeniden alınıyor. Altı kat yavaşlatılmış bir telefonda ana sayfadaki kaydırma çekilirken alınan resimler yaklaşık 185\'ten 110\'a indi. Ekranda, kare kare, hiçbir şey değişmiyor.',
        ),
      },
    ],
  },
  {
    version: '3.0.9',
    date: '2026-12-04',
    title: t('A Quick speed on Emil Kowalski\'s timings, to pick on every page that has it; keys skip the motion and a second finger changes nothing.', 'Emil Kowalski\'nin sürelerinde bir Hızlı seçeneği, olan her sayfada seçilebiliyor; tuşlar hareketi atlıyor, ikinci parmak hiçbir şeyi değiştirmiyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'popover',
        also: ['button', 'button-group', 'select', 'dropdown-menu', 'menu', 'search', 'accordion', 'action-button'],
        text: t(
          'A `tempo` prop: `quick` plays the same motion on Emil Kowalski\'s timings, `default` (left out) the speed each glass was made with. Select, Dropdown Menu, Popover, Menu and Search open in 250 ms and close in 200; Accordion\'s card opens in 300 ms and closes in 250; a changing label in Button and Button Group comes in over 250 ms on a strong ease-out. `setGlassTempo(\'quick\')` sets it for the whole page, and a prop on one component wins over it. Each of these pages has a Default / Quick switch over its preview. Dialog and Action Button have no switch: they keep Emil Kowalski\'s way by default (the dialog\'s ease-out exit; the action button\'s label and check coming in over 250 ms on a strong ease-out, its swell after a success held that much shorter).',
          'Bir `tempo` prop\'u: `quick` aynı hareketi Emil Kowalski\'nin süreleriyle oynuyor, `default` (verilmezse) her camın yapıldığı hızla. Select, Dropdown Menu, Popover, Menu ve Search 250 ms\'de açılıp 200 ms\'de kapanıyor; Accordion\'ın kartı 300 ms\'de açılıp 250 ms\'de kapanıyor; Button ve Button Group\'ta değişen bir etiket güçlü bir ease-out ile 250 ms\'de geliyor. `setGlassTempo(\'quick\')` bunu bütün sayfa için ayarlıyor, tek bir bileşendeki prop onu geçiyor. Bu sayfaların her birinde önizlemenin üstünde Varsayılan / Hızlı seçimi var. Dialog ve Action Button\'da seçim yok: varsayılan olarak Emil Kowalski\'nin yolunda kalıyorlar (dialog\'un ease-out çıkışı; action button\'ın etiketi ve onay işareti güçlü bir ease-out ile 250 ms\'de geliyor, başarıdan sonraki şişkinliği de o kadar kısa sürüyor).',
        ),
      },
      {
        kind: 'improved',
        page: 'action-button',
        text: t(
          '`sweep` takes `tune`, numbers of `SWEEP` for that button\'s turn alone, as `sweepPage` does. The example plays the band from under the button (`look: \'band\'`, `from: \'center\'`) with the kit\'s settings, its palette turned orange.',
          '`sweep` artık `sweepPage` gibi `tune` da alıyor: yalnız o butonun çevirişi için `SWEEP` sayıları. Örnek, bandı butonun altından (`look: \'band\'`, `from: \'center\'`) kitin ayarlarıyla, paleti turuncuya çevrilmiş olarak oynatıyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'menu',
        text: t(
          'By default the glass opens and closes at Popover\'s time: in place about 590 ms after the press and back in 420 ms after the close (`MENU.open` 0.94, `close` 0.56; Glass HQ\'s 0.42 and 0.32 took about 260 and 240, quicker than any other surface).',
          'Cam varsayılan olarak Popover\'ın süresinde açılıp kapanıyor: basıştan yaklaşık 590 ms sonra yerinde, kapatmadan 420 ms sonra içeride (`MENU.open` 0.94, `close` 0.56; Glass HQ\'nin 0.42 ve 0.32\'si yaklaşık 260 ve 240 ms sürüyordu, öbür yüzeylerin hepsinden hızlı).',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'Select, Dropdown Menu, Popover and Menu open and shut at once from the keyboard (Enter, Space, an arrow, Escape, a choice made with Enter): a key is pressed many times a day, and motion would only make it feel slow. A pointer keeps the whole motion. Moving through a list with the arrows, the highlight is where focus is on the same frame, with no fade behind it.',
          'Select, Dropdown Menu, Popover ve Menu klavyeyle (Enter, Space, bir ok, Escape, Enter ile yapılan bir seçim) anında açılıp kapanıyor: bir tuşa günde defalarca basılır ve hareket onu yalnızca yavaş hissettirir. İmleç bütün hareketi koruyor. Oklarla listede gezerken vurgu, arkasında bir geçiş olmadan, odakla aynı karede.',
        ),
      },
      {
        kind: 'improved',
        page: 'tabs',
        text: t(
          'Chosen with an arrow key, the lens is on the new option at once instead of travelling to it. A press or a drag keeps the travel. A second finger on the options no longer moves the lens or chooses for the first.',
          'Ok tuşuyla seçilince mercek, oraya yolculuk etmek yerine anında yeni seçenekte. Basma ve sürükleme yolculuğu koruyor. Seçeneklerin üstündeki ikinci bir parmak artık merceği oynatmıyor, ilkinin yerine seçim yapmıyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'search',
        text: t(
          'Once open, the field takes a new count of results at once: typing no longer makes it glide under every key. The height is written on the engine\'s frame, so the glass is never a frame behind it. The results no longer scroll the page once they reach their end.',
          'Alan açıkken yeni bir sonuç sayısını anında alıyor: yazarken artık her tuşta kaymıyor. Boy motorun karesinde yazılıyor; cam ondan hiç bir kare geride kalmıyor. Sonuçlar sona varınca artık sayfayı kaydırmıyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'slide-to-confirm',
        text: t(
          'A flick confirms: let go past halfway while the thumb still moves forward at 0.6 px per ms or more, and it confirms as if dragged to the end. A second finger no longer grabs the thumb, and lifting it no longer ends the drag.',
          'Fırlatma da onaylıyor: başparmak hâlâ ms başına 0,6 px ya da daha hızlı ileri giderken yolun yarısını geçip bırakınca, sona kadar sürüklenmiş gibi onaylıyor. İkinci bir parmak artık başparmağı yakalamıyor, kalkınca da sürüklemeyi bitirmiyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'switch',
        text: t(
          'A flick toggles it whichever side the knob is on, and a touch the browser takes for a scroll toggles nothing. A second finger no longer restarts the drag.',
          'Fırlatma, topuz hangi taraftaysa onu çeviriyor; tarayıcının kaydırma sandığı bir dokunuş hiçbir şeyi çevirmiyor. İkinci bir parmak artık sürüklemeyi baştan başlatmıyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'switch',
        text: t(
          'On the docs, the Speed choice above the previews is this switch, orange while Quick is on.',
          'Dokümanlarda ön izlemelerin üstündeki Hız seçimi de bu switch: Hızlı açıkken turuncu.',
        ),
      },
      {
        kind: 'improved',
        page: 'slider',
        text: t(
          'A vertical swipe that starts on the slider scrolls the page again, and leaves the value as it found it. A second finger no longer makes the value jump.',
          'Slider\'ın üstünde başlayan dikey bir kaydırma yeniden sayfayı kaydırıyor ve değeri bulduğu gibi bırakıyor. İkinci bir parmak artık değeri zıplatmıyor.',
        ),
      },
      {
        kind: 'improved',
        page: 'button',
        text: t(
          'Under reduced motion a change fades over 150 ms instead of jumping, and a loading spinner breathes instead of standing still.',
          'Azaltılmış harekette değişim zıplamak yerine 150 ms\'de saydamlaşarak geliyor, yükleme simgesi durmak yerine yavaşça yanıp sönüyor.',
        ),
      },
      {
        kind: 'fixed',
        page: 'dialog',
        text: t(
          'The pane leaves on a strong ease-out instead of an ease-in, so it answers the close at once; still 150 ms.',
          'Panel artık ease-in yerine güçlü bir ease-out ile çıkıyor; kapatmaya anında karşılık veriyor. Süre yine 150 ms.',
        ),
      },
      {
        kind: 'improved',
        page: 'menu',
        text: t(
          'A submenu grows out of the item that opened it instead of its own middle, and leaves in 100 ms (150 in).',
          'Alt menü kendi ortasından değil, onu açan öğeden büyüyor ve 100 ms\'de çıkıyor (girişte 150).',
        ),
      },
      {
        kind: 'improved',
        page: 'toast',
        text: t(
          'A toast swiped away carries on at the speed of the finger instead of stopping for a moment and speeding up again (the drawer curve, not an ease-in).',
          'Kaydırılarak atılan bir bildirim, bir an durup yeniden hızlanmak yerine parmağın hızıyla devam ediyor (ease-in değil, çekmece eğrisi).',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'A surface that opens writes its list\'s place, size, cut and focus on the list itself, as properties that are not inherited: a frame of its motion restyles the list alone, not every item and label inside it. The kit\'s glass no longer flashes grey on a tap, and the close buttons of Popover, Dialog and Toast keep still under reduced motion.',
          'Açılan bir yüzey, listesinin yerini, boyunu, kesimini ve netliğini kalıtılmayan özellikler olarak listenin kendisine yazıyor: hareketinin bir karesi yalnızca listeyi yeniden stilliyor, içindeki her öğeyi ve etiketi değil. Kitin camı dokununca artık gri yanıp sönmüyor; Popover, Dialog ve Toast\'ın düğmeleri azaltılmış harekette küçülmüyor.',
        ),
      },
    ],
  },
  {
    version: '3.0.7',
    date: '2026-12-03',
    title: t('Toast: the frost behind the list\'s header has no edge.', 'Toast: listenin başlığının arkasındaki buzun kenarı yok.'),
    changes: [
      {
        kind: 'improved',
        page: 'toast',
        text: t(
          'The row under an open list\'s header no longer frosts the page in a pill with round ends, which stood behind the name like a card. Its frost grows instead: from nothing 40 px past the row on either side (never past the edge of the screen: it is cut there) and 50 px above it, to twice the toasts\' blur (`blur`) 143 px in from the sides and 120 px in from the top, and it ends 40 px under the row, under the first toast. It is four layers of backdrop blur, each more blurred than the one before it, so the page goes soft gradually instead of a blurred page fading in over a sharp one. The name and the buttons stay where they were, and the name takes the tone of the toasts\' glass. The row draws no glass of its own any more: one canvas and its pictures of the page fewer while a list is open.',
          'Açık bir listenin başlığının altındaki satır, sayfayı artık uçları yuvarlak bir hap biçiminde buzlamıyor; o hap adın arkasında bir kart gibi duruyordu. Buz artık kademeli: satırın iki yanında 40 px (ekranın kenarını hiç geçmeden: orada kesiliyor), üstünde 50 px dışarıda hiçten başlıyor; yanlardan 143 px, üstten 120 px içeride bildirimlerin bulanıklığının (`blur`) iki katına varıyor ve satırın 40 px altında, ilk bildirimin altında bitiyor. Bunu, her biri bir öncekinden daha bulanık dört backdrop blur katmanı yapıyor; böylece keskin bir sayfanın üstünde bulanık bir sayfa belirmiyor, sayfa yavaş yavaş yumuşuyor. Ad ve butonlar yerinde kalıyor, ad bildirimlerin camının tonunu alıyor. Satır artık kendi camını çizmiyor: liste açıkken bir tuval ve onun sayfa resimleri eksik.',
        ),
      },
      {
        kind: 'improved',
        page: 'toast',
        text: t(
          'The page leans in for a toast with a wider ring of blur around the place the toast will stand: 40 px of blur where it had 16 (`ARRIVE.haze`, tuned in the lab with the rest of the arrival). It is the toast\'s own: Sweep\'s lean, the landing page\'s slide and the theme switch keep 16.',
          'Sayfa bir bildirim için içe bükülürken, bildirimin duracağı yerin etrafındaki bulanıklık halkası daha geniş: 16 yerine 40 px bulanıklık (`ARRIVE.haze`, gelişin geri kalanıyla birlikte lab\'de ayarlandı). Bu yalnız bildirimin: Sweep\'in bükülmesi, ana sayfadaki kaydırma ve tema düğmesi 16\'da kalıyor.',
        ),
      },
    ],
  },
  {
    version: '3.0.6',
    date: '2026-12-03',
    title: t('Sweep: the turn weighs less on the new page.', 'Sweep: dönüş yeni sayfaya daha az yük bindiriyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'sweep',
        text: t(
          'While a sweep turns the page, the page\'s own view transition names are held off element by element: the elements that carry one are found as the turn starts and once the new page is there, and marked `data-sweep-unnamed`. A rule on every element did it before, and every element\'s style paid for it, the new page\'s too, while the browser held the screen still to put it up. On a phone slowed six times the frame the screen stands still in, between the blow and the wave, is about 80 ms shorter. Nothing on the screen changes, frame by frame.',
          'Sweep sayfayı döndürürken sayfanın kendi view transition adları artık öğe öğe kapatılıyor: ad taşıyan öğeler dönüş başlarken ve yeni sayfa geldiğinde bulunup `data-sweep-unnamed` ile işaretleniyor. Önceden bunu her öğeye yazılan bir kural yapıyordu ve bedelini, tarayıcı yeni sayfayı ekrana koymak için ekranı dondururken yeni sayfanınki de dahil her öğenin stili ödüyordu. Altı kat yavaşlatılmış bir telefonda, vuruşla dalga arasında ekranın durduğu kare yaklaşık 80 ms kısaldı. Ekranda, kare kare, hiçbir şey değişmiyor.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'When the landing page\'s slide opens the docs index, only the tiles on the screen put their demo up while the sweep turns the page; the others come one at a time, from the top, once the wave is over and the browser is idle, or as soon as they come within a screen of the view, never before the tiles above them. Before, every demo was put up inside the view transition, and the wave dropped frames while the new page settled. On a phone slowed six times the screen stands still about 60% shorter between the blow and the wave, and the wave runs without a late frame (16 to 20 before). Opened any other way, the page puts every demo up at once, as before.',
          'Ana sayfadaki kaydırıcı doküman ana sayfasını açtığında, sweep sayfayı döndürürken yalnızca ekrandaki karoların demoları kuruluyor; diğerleri dalga bitip tarayıcı boşa çıkınca yukarıdan aşağı birer birer, ya da görünüme bir ekran yaklaştıkları anda geliyor, hiçbiri üstündeki karolardan önce değil. Önceden bütün demolar view transition\'ın içinde kuruluyordu ve yeni sayfa yerleşirken dalga kare atlıyordu. Altı kat yavaşlatılmış bir telefonda vuruşla dalga arasında ekranın durduğu süre yaklaşık %60 kısaldı ve dalga artık hiç geç kare vermeden akıyor (önceden 16-20). Sayfa başka bir yoldan açıldığında bütün demolar eskisi gibi hemen kuruluyor.',
        ),
      },
    ],
  },
  {
    version: '3.0.5',
    date: '2026-12-03',
    title: t('The landing page: the slide pulls no colour behind it.', 'Ana sayfa: kaydırma arkasında renk sürüklemiyor.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'The slide on the landing page no longer pulls a blue fill behind its thumb: the track stays bare and the glass bends the label as it passes. It is `fill={false}` of Slide to Confirm; the success still takes its colour.',
          'Ana sayfadaki kaydırma artık topuzunun ardında mavi bir dolgu sürüklemiyor: ray çıplak kalıyor, cam üzerinden geçtiği yazıyı büküyor. Bu, Slide to Confirm\'ün `fill={false}` ayarı; başarı anı rengini yine alıyor.',
        ),
      },
    ],
  },
  {
    version: '3.0.4',
    date: '2026-12-03',
    title: t('Sweep: the page turns behind a wave.', 'Sweep: sayfa bir dalganın ardında dönüyor.'),
    changes: [
      {
        kind: 'improved',
        page: 'button',
        text: t(
          'A label or an icon that changes inside a glass button now changes as it does in Action Button: plain text comes in letter by letter, each letter out of a blur and the dark, and an icon rises in as one piece out of a soft blur. Button and Button Group do it by themselves (Save → Saved needs nothing from you); nothing plays for what was there from the start, or under reduced motion. It is `GlassSwap` of `glass-layer.tsx`, exported for a changing label of your own inside glass.',
          'Cam bir butonun içinde değişen yazı ya da ikon artık Action Button\'daki gibi değişiyor: düz yazı harf harf, her harf bulanıklıktan ve karanlıktan çıkarak geliyor; ikon tek parça halinde yumuşak bir bulanıklıktan yükseliyor. Button ve Button Group bunu kendiliğinden yapıyor (Kaydet → Kaydedildi için senin bir şey yapman gerekmiyor); baştan beri orada olan şey için ve hareketi azalt açıkken hiçbir şey oynamıyor. Bu, `glass-layer.tsx` içindeki `GlassSwap`; cam içinde değişen kendi etiketin için dışa açık.',
        ),
      },
      {
        kind: 'improved',
        page: 'sweep',
        text: t(
          'What crosses the screen once the page has been struck is now a wave: it bends and blurs the page along its front, throws particles ahead and leaves its colour on the edges of the screen, and the new page is live right behind it. It is Jakub Antalik\'s Distortion Waves (libraries.dev/waves, MIT), its timeline and shader taken whole into the kit as `glass-wave-model.ts` and `glass-wave-renderer.ts`. Every `sweepPage` call plays it, `from` any side or `center` and in your `colors`, and so do Action Button\'s `sweep` and the slide on this site\'s landing page; the lean and the blow before it are as they were. The wave\'s own numbers go in `SWEEP.wave`. The band that came before is still there, in the kit\'s palette, in Mono or in any colours of yours: `look: \'band\'` on a call (or `SWEEP.look` for the whole app, and on Action Button\'s `sweep`), and the example on the Sweep page plays both. It plays by itself where there is no WebGL2. This site\'s theme switch keeps the band. The example at the top of the Sweep page is now an Action Button with `sweep`: the wave opens from under the button, which swells and turns green as its success lands.',
          'Sayfa vurulduktan sonra ekrandan geçen şey artık bir dalga: cephesi boyunca sayfayı büküyor ve bulandırıyor, önüne parçacıklar saçıyor, rengini ekranın kenarlarında bırakıyor; yeni sayfa hemen ardında canlı duruyor. Bu, Jakub Antalik\'in Distortion Waves\'i (libraries.dev/waves, MIT); zaman çizelgesi ve shader\'ı `glass-wave-model.ts` ve `glass-wave-renderer.ts` olarak olduğu gibi kite alındı. Her `sweepPage` çağrısı onu oynatıyor (`from` hangi kenar ya da `center` olursa olsun, senin `colors` renklerinle); Action Button\'ın `sweep`\'i ve bu sitenin ana sayfasındaki kaydırma da öyle. Ondan önceki bükülme ve vuruş eskisi gibi. Dalganın kendi sayıları `SWEEP.wave` içine yazılır. Önceki bant yerinde duruyor; kitin paletiyle, Mono ile ya da kendi renklerinle: bir çağrıda `look: \'band\'` (bütün uygulama için `SWEEP.look`, Action Button\'ın `sweep`\'inde de var); Sweep sayfasındaki örnek ikisini de oynatıyor. WebGL2 olmayan yerde kendiliğinden oynuyor. Bu sitenin tema düğmesi bandı koruyor. Sweep sayfasının başındaki örnek artık `sweep` verilmiş bir Action Button: dalga butonun altından açılıyor, buton da başarısı gelirken kabarıp yeşile dönüyor.',
        ),
      },
    ],
  },
  {
    version: '3.0.3',
    date: '2026-12-03',
    title: t('Slide to Confirm: the end confirms by itself.', 'Slide to Confirm: son kendiliğinden onaylar.'),
    changes: [
      {
        kind: 'fixed',
        page: 'slide-to-confirm',
        text: t(
          'A thumb carried to the end of the track now confirms there, without waiting for the finger to lift. On some devices a touch that reached the end never sent its release, and the slide, this site\'s landing page among them, stayed at the end unconfirmed. Letting go past `threshold` confirms as before. The track no longer stretches past its end under a finger.',
          'Rayın sonuna kadar götürülen topuz artık orada onaylanıyor; parmağın kalkmasını beklemiyor. Bazı cihazlarda sona varan dokunuş bırakıldığını hiç bildirmiyor, kaydırma da (bu sitenin ana sayfasındaki dahil) onaylanmadan sonda kalıyordu. `threshold` geçildikten sonra bırakmak eskisi gibi onaylar. Ray artık parmağın altında sonunun ötesine uzamıyor.',
        ),
      },
    ],
  },
  {
    version: '3.0.2',
    date: '2026-12-03',
    title: t('The landing page: its turn moves as it did before.', 'Ana sayfa: dönüşü eskisi gibi hareket ediyor.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'The ring that the landing page\'s slide ends in moves as it did in 3.0.0 again: a narrow colour on the edges of the screen that goes sooner, the band and the ripple as the kit has them. It keeps the kit\'s own palette.',
          'Ana sayfadaki kaydırmanın bittiği halka yine 3.0.0\'daki gibi hareket ediyor: ekranın kenarlarında daha dar ve daha çabuk giden bir renk, bant ve dalga kitteki gibi. Kitin kendi paletini koruyor.',
        ),
      },
      {
        kind: 'fixed',
        text: t(
          'Sweep: a ring that opens from a slide no longer leaves the shape of the slide\'s track clear of its colour. The track has drawn in around the thumb by then, so the ring comes out from under the thumb alone.',
          'Sweep: bir kaydırmadan açılan halka artık kaydırmanın rayının şeklini renginin dışında bırakmıyor. Ray o sırada tutamağın çevresine toplanmış olduğu için halka yalnızca tutamağın altından çıkıyor.',
        ),
      },
    ],
  },
  {
    version: '3.0.1',
    date: '2026-12-03',
    title: t('The landing page: its turn in the kit\'s own colours.', 'Ana sayfa: dönüşü kitin kendi renklerinde.'),
    changes: [
      {
        kind: 'improved',
        text: t(
          'The ring that the landing page\'s slide ends in is drawn in the kit\'s own palette now, not in four colours of the page\'s own. Its colour reaches further in from the edges of the screen and stays there longer, its band is tighter and brighter, and the ripple out of the slide runs longer.',
          'Ana sayfadaki kaydırmanın bittiği halka artık sayfanın kendi dört rengiyle değil, kitin kendi paletiyle çiziliyor. Rengi ekranın kenarlarından daha içeri giriyor ve orada daha uzun kalıyor, bandı daha dar ve daha parlak, kaydırmadan yayılan dalga da daha uzun sürüyor.',
        ),
      },
    ],
  },
  {
    version: '3.0.0',
    date: '2026-12-03',
    title: t('Sweep: a page turns behind a band of colour.', 'Sweep: sayfa bir renk bandının ardında dönüyor.'),
    changes: [
      {
        kind: 'new',
        page: 'sweep',
        text: t(
          'Sweep is the turn of this site\'s landing page, now yours: `sweepPage()` in `glass-sweep.ts`. The page leans in while the work runs and is struck further in when it is done; a band of colour crosses the screen, and the next page is there behind it. You choose where the band comes from (`from`: a side of the screen, or `center`, a ring from under the control) and what it is coloured with (`colors`: four of your own, or the kit\'s palette), for one call or for the whole app on `SWEEP`. The page leans in towards the place the band comes from, so the bend and the light are one thing. A band given colours is a front with a wake: a pale line at the front, the brightest colour right behind it, a wake that deepens towards where it came from, and specks of light in it; the four are read from the back of the wake to its front (deep, vivid, light, pale), and `SWEEP.wake = 0` makes it a crest like the palette\'s. The docs page has both to try: choose a side, start from one of six sets of colours or change each of the four, play, and copy the call. `pullPage()` lets the page lean in while a Slide to Confirm is still being pulled. What was pressed takes no second press until the turn is over. It needs no package, brings its own CSS, and plays nothing under reduced motion, without WebGL or without view transitions.',
          'Sweep bu sitenin ana sayfasındaki dönüş; artık senin: `glass-sweep.ts` içindeki `sweepPage()`. İş sürerken sayfa içe bükülür, iş bitince bir vuruşla daha da içe oturur; ekrandan bir renk bandı geçer ve sıradaki sayfa onun ardında durur. Bandın nereden geleceğini (`from`: ekranın bir kenarı ya da `center`, kontrolün altından açılan bir halka) ve renklerini (`colors`: kendi dört rengin ya da kitin paleti) sen seçersin; tek bir çağrı için ya da `SWEEP` üzerinde bütün uygulama için. Sayfa bandın geldiği yere doğru bükülür: bükülme ile ışık aynı yerden gelir. Renk verilen bant, ardında iz bırakan bir cephedir: önde soluk bir çizgi, hemen ardında en parlak renk, geldiği yere doğru koyulaşan bir iz ve içinde ışık noktaları; dört renk izin gerisinden önüne doğru okunur (koyu, canlı, açık, soluk), `SWEEP.wake = 0` ise onu paletinki gibi bir tepe yapar. Doküman sayfasında ikisi de denenebiliyor: bir kenar seç, altı renk takımından biriyle başla ya da dört rengin her birini değiştir, oynat ve çağrıyı kopyala. `pullPage()`, bir Slide to Confirm daha çekilirken sayfanın bükülmeye başlamasını sağlar. Basılan şey, dönüş bitene kadar ikinci bir basış almaz. Paket istemez, kendi CSS\'ini getirir; hareketi azalt açıkken, WebGL ya da görünüm geçişi yokken hiçbir şey oynatmaz.',
        ),
      },
      {
        kind: 'new',
        page: 'sweep',
        text: t(
          'One turn can differ from the rest: `sweepPage` takes `tune`, any of `SWEEP`\'s numbers for that call alone. Two of them are for such a turn and off by default: `soft`, which lets the old page run into the new one under the band instead of being cut along the crest, and `dusk`, which darkens the page a little while it leans in. A lean that goes all the way in while it waits (`hold` no less than `strike`) softens and brings the band up to strength as it goes. However far the lean reaches, it stays under whatever is marked `data-sweep-above` (`above`).',
          'Tek bir dönüş ötekilerden farklı olabilir: `sweepPage` `tune` alır; `SWEEP` sayılarından dilediğin, yalnızca o çağrı için. Bunlardan ikisi böyle bir dönüş içindir ve varsayılan olarak kapalıdır: `soft`, eski sayfanın tepe boyunca kesilmek yerine bandın altında yenisine karışmasını sağlar; `dusk`, sayfa bükülürken onu biraz karartır. Beklerken sonuna kadar içe giren bir bükülme (`hold`, `strike`\'tan küçük değilse) giderken yumuşar ve bandı da gücüne ulaştırır. Bükülme ne kadar uzağa varırsa varsın `data-sweep-above` ile işaretli şeyin altında kalır (`above`).',
        ),
      },
      {
        kind: 'improved',
        page: 'action-button',
        also: ['sweep'],
        text: t(
          'Action Button takes `sweep`, for the one action that changes everything on the screen (Publish, Pay, Sign in). The page leans in towards where the band will come from while the action runs, the button showing its pending label and spinner meanwhile; on the success a band of colour crosses the screen, and behind it the button has landed and the page is the next one. It is Sweep called from the button: `onAction` is the work, `sweep.change` what turns the page, `from` and `colors` as on Sweep. Where no sweep can play the button behaves as before. The page\'s lean now follows the control it leaves alone, so a button whose label grows while the page leans in is never covered.',
          'Action Button artık `sweep` alıyor; ekrandaki her şeyi değiştiren tek eylem için (Yayınla, Öde, Giriş yap). Eylem sürerken sayfa bandın geleceği yere doğru içe bükülür, buton da bu sırada bekleme etiketini ve döner simgesini gösterir; başarıyla birlikte ekrandan bir renk bandı geçer ve onun ardında buton yerine oturmuş, sayfa da sıradaki sayfa olmuştur. Bu, butondan çağrılan Sweep\'tir: `onAction` iştir, `sweep.change` sayfayı çeviren şeydir, `from` ve `colors` Sweep\'teki gibidir. Dönüşün oynayamadığı yerde buton eskisi gibi davranır. Sayfanın bükülmesi artık dışarıda bıraktığı kontrolü izliyor; böylece sayfa bükülürken etiketi uzayan bir butonun üstü hiç örtülmüyor.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'This site\'s landing page turns with it. The slide draws the page in a fifth of the way as it is pulled, not all of it, so that the lean has somewhere left to go; when the slide ends a ring opens from where it ended, in four warm colours, and leaves its colour on the edges of the screen for a moment as it passes. It is Sweep with `from: \'center\'`, `colors` and three numbers of its own (`edge`, `tones`, `linger`) given to that one call. Its styles left the site\'s stylesheet for the kit\'s file.',
          'Bu sitenin ana sayfası da onunla dönüyor. Kaydırma çekilirken sayfayı tümüyle değil beşte bir oranında içe çeker; böylece bükülmenin gidecek yeri kalır. Kaydırma bitince, bittiği yerden dört sıcak renkte bir halka açılır ve geçerken rengini bir an ekranın kenarlarında bırakır. Bu, o tek çağrıya `from: \'center\'`, `colors` ve kendine ait üç sayı (`edge`, `tones`, `linger`) verilmiş Sweep\'tir. Stilleri de sitenin stil dosyasından kitin dosyasına taşındı.',
        ),
      },
      {
        kind: 'improved',
        text: t(
          'This site\'s theme switch turns the theme behind a band: it is glimm\'s "Toggle the theme" demo (glimm.dev, MIT), played by Sweep with that demo\'s numbers and its two palettes, one on the way to dark and one on the way to light. With reduced motion on, the theme changes at once, as before.',
          'Bu sitenin tema düğmesi temayı bir bandın ardında çeviriyor: glimm\'in "Toggle the theme" demosu (glimm.dev, MIT); Sweep onu o demonun sayılarıyla ve iki paletiyle oynatıyor, biri koyuya, biri açığa giderken. Hareketi azalt açıkken tema eskisi gibi hemen değişir.',
        ),
      },
      {
        kind: 'fixed',
        page: 'sweep',
        also: ['toast'],
        text: t(
          'A band centred on a control near a side of a tall screen changed its width along a line; it now runs on evenly. An icon drawn for the first time was missing from the picture of a page that leans in (Sweep, and a toast\'s arrival); the picture is taken again as soon as the icon is there.',
          'Dar ve uzun bir ekranda, kenara yakın bir kontrole göre ortalanan bant bir çizgi boyunca genişlik değiştiriyordu; artık kesintisiz ilerliyor. İlk kez çizilen bir simge, içe bükülen sayfanın resminde eksik kalıyordu (Sweep\'te ve bir bildirimin gelişinde); simge hazır olur olmaz resim yeniden alınıyor.',
        ),
      },
    ],
  },
]
