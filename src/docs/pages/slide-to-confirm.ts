import { h, t, type DocPage } from '../types.ts'

export const slideToConfirmPage: DocPage = {
    slug: 'slide-to-confirm',
    group: 'components',
    title: t('Slide to Confirm', 'Slide to Confirm'),
    name: 'GlassSlideToConfirm',
    description: t(
      'A slide-to-confirm track. Drag its glass thumb to the end to run one deliberate action; let go early and it springs back.',
      'Kaydırarak onaylama rayı. Cam topuzu sona kadar sürükleyince tek bir bilinçli eylem çalışır; erken bırakırsan geri yaylanır.',
    ),
    verb: t('Drag', 'Sürükle'),
    signature: t('Drag the glass thumb to the end to confirm.', 'Cam topuzu sona kadar sürükle, onaylansın.'),
    hero: 'glass-slide-to-confirm-mirror',
    blocks: [
      {
        type: 'when',
        use: [
          t('A routine action a stray tap must not trigger: send money, pay, unlock, start a shift.', 'Yanlışlıkla dokunuşun tetiklememesi gereken sıradan bir eylem: para gönder, öde, kilidi aç, vardiyayı başlat.'),
          t('Phone-first surfaces, where a deliberate horizontal gesture replaces a confirm dialog.', 'Bilinçli bir yatay hareketin onay penceresinin yerini aldığı, önce telefon için tasarlanan yüzeyler.'),
        ],
        avoid: [
          t('Easily undone actions: use GlassButton.', 'Kolayca geri alınan eylemler: GlassButton kullan.'),
          t('An async action a single press may start: use GlassActionButton.', 'Tek basışla başlayabilecek asenkron bir eylem: GlassActionButton kullan.'),
          t('Consequences people must read first: use a dialog.', 'Önce okunması gereken sonuçlar: bir onay penceresi kullan.'),
        ],
      },
      { type: 'install', item: 'slide-to-confirm' },
      h('Usage', 'Kullanım'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassSlideToConfirm } from '@/components/liquid-glass'

<GlassSlideToConfirm
  pendingLabel="Sending"
  successLabel="Sent"
  errorLabel="Not sent, slide to retry"
  onConfirm={send} // return the promise
>
  Slide to send $240
</GlassSlideToConfirm>`,
      },
      h('The flow', 'Akış'),
      {
        type: 'list',
        items: [
          t('**Idle.** The thumb rests at the start as frosted white glass; the instruction is written in the track, dim, and a band of light keeps crossing it (`shimmer`).', '**Boşta.** Topuz başta buzlu beyaz cam olarak durur; yönerge rayın içinde soluk yazar ve üzerinden sürekli bir ışık bandı geçer (`shimmer`).'),
          t('**Drag.** The thumb turns to clear glass and bends the fill and the label it passes; its chevron stays in place, in the fill\'s text colour. It stays round while held, and speed stretches it along its travel. The fill trails a moment behind, joined to the thumb by a bridge that thins as they pull apart, and the track and the fill swell around the thumb like a membrane. Pushed against the start the wall gives a little, and the thumb stays round there.', '**Sürükle.** Topuz berrak cama dönüşür, geçtiği dolguyu ve etiketi büker; oku yerinde kalır ve dolgunun yazı rengini alır. Tutulurken yuvarlak kalır, hız onu gittiği yönde uzatır. Dolgu bir an geriden gelir; topuza, aralarındaki mesafe açıldıkça incelen bir köprüyle bağlıdır. Ray ve dolgu da topuzun çevresinde bir zar gibi şişer. Başa doğru itilince duvar biraz esner; topuz orada da yuvarlak kalır.'),
          t('**Let go early.** Below `threshold` the thumb springs back; the fill\'s tail follows and is absorbed after it.', '**Erken bırak.** `threshold` altında topuz geri yaylanır; dolgunun kuyruğu arkasından gelir ve emilir.'),
          t('**The end.** A thumb carried to the end confirms there, without waiting for the finger to lift.', '**Son.** Sona kadar götürülen topuz orada onaylanır; parmağın kalkmasını beklemez.'),
          t('**Pending.** Past the threshold the thumb lands at the end, the track draws in to a ring around it and `pendingLabel` appears beside it while a spinner takes the chevron\'s place, until the promise from `onConfirm` settles.', '**Bekleme.** Eşiği geçince topuz sona oturur, ray onun çevresinde bir halkaya çekilir ve `pendingLabel` yanında belirir, okun yerini bir döner simge alır; `onConfirm`\'in döndürdüğü söz sonuçlanana dek.'),
          t('**Success.** The white glass takes the fill\'s colour and the chevron\'s stroke bends into a check, beside `successLabel`; the thumb swells and settles as the check appears. It stays confirmed, unless you set `resetAfter`: then the track opens first, `successLabel` leaving with its edge, and the thumb flies home after it, squashing a little as it lands against the start.', '**Başarı.** Beyaz cam dolgunun rengine bürünür, okun çizgisi `successLabel`\'ın yanında bir onay işaretine bükülür; işaret belirirken topuz büyüyüp yerine oturur. `resetAfter` vermezsen onaylı kalır; verirsen önce ray açılır ve `successLabel` onun kenarıyla birlikte çekilir, topuz ardından hızla başa döner ve başa çarparken hafifçe ezilir.'),
          t('**Error.** If `onConfirm` throws, the track opens again, the thumb returns and `errorLabel` replaces the instruction until the next slide.', '**Hata.** `onConfirm` hata fırlatırsa ray yeniden açılır, topuz geri döner ve `errorLabel` bir sonraki sürüklemeye dek yönergenin yerini alır.'),
        ],
      },
      h('Examples', 'Örnekler'),
      { type: 'demo', id: 'glass-slide-to-confirm-compact', title: t('A fill, and an action that takes a moment', 'Dolgulu ray ve biraz süren bir eylem') },
      {
        type: 'p',
        text: t(
          '`fill={false}` leaves the track bare: the thumb pulls no fill behind it and bends the label alone, its icon dark on a light page and white on a dark one; `fillClassName` then colours only the success. `mirror` lets the held thumb\'s rim mirror the page around the track, so a colourful neighbour (the orange button in the preview at the top of this page) lights the rim that faces it, and the icon inside glows. Both are off unless you ask: the thumb mirrors only while it is clear, never at rest.',
          '`fill={false}` rayı dolgusuz bırakır: topuz arkasından dolgu çekmez, yalnızca etiketi büker; ikonu açık sayfada koyu, koyu sayfada beyazdır. `fillClassName` o zaman yalnızca başarı rengini belirler. `mirror`, tutulan topuzun kenarının rayın çevresindeki sayfayı yansıtmasını sağlar; renkli bir komşu (sayfanın başındaki önizlemede turuncu buton) kendisine bakan kenarı aydınlatır, içindeki ikon da ışıldar. İkisi de sen istemedikçe kapalıdır: topuz yalnızca berrakken yansıtır, dururken asla.',
        ),
      },
      {
        type: 'p',
        text: t(
          'Colour the fill with `fillClassName`: its `bg-*` is the fill, its `text-*` is the label written on it, and the thumb\'s icon while the glass is clear. At rest the thumb is always frosted white glass with a dark icon (a flat white disc without WebGL2). The control fills its container, so set the width on a parent or with `className`.',
          'Dolguyu `fillClassName` ile renklendir: `bg-*` dolgunun rengi, `text-*` ise üstüne yazılan etiketin ve cam berrakken topuzdaki ikonun rengidir. Topuz dururken her zaman koyu ikonlu buzlu beyaz camdır (WebGL2 yoksa düz beyaz bir disk). Bileşen kabını doldurur; genişliği bir üst öğede ya da `className` ile ver.',
        ),
      },
      h('API reference', 'API referansı'),
      {
        type: 'props',
        rows: [
          { name: 'children', type: 'string', description: t('The instruction in the track, and the slider\'s accessible name.', 'Raydaki yönerge; kaydırıcının erişilebilir adı da budur.') },
          { name: 'onConfirm', type: '() => unknown', description: t('Required. Runs once the thumb reaches the end; return a promise to stay pending until it settles.', 'Zorunlu. Topuz sona varınca bir kez çalışır; sonuçlanana dek beklemede kalmak için bir söz (promise) döndür.') },
          { name: 'onConfirmError', type: '(error) => void', description: t('Called when `onConfirm` throws; the thumb springs back.', '`onConfirm` hata fırlatınca çağrılır; topuz geri yaylanır.') },
          { name: 'pendingLabel', type: 'string', description: t('Written beside the spinner while `onConfirm` runs.', '`onConfirm` çalışırken döner simgenin yanında yazar.') },
          { name: 'successLabel', type: 'string', description: t('Written beside the check after it succeeds.', 'Başarıdan sonra onay işaretinin yanında yazar.') },
          { name: 'errorLabel', type: 'string', description: t('Replaces the instruction after a failure, until the next slide.', 'Hatadan sonra, bir sonraki sürüklemeye dek yönergenin yerini alır.') },
          { name: 'threshold', type: 'number', default: '0.9', description: t('Share of the track the thumb must pass before letting go confirms. The end itself confirms without letting go.', 'Bırakınca onaylanması için topuzun geçmesi gereken ray payı. Sonun kendisi, bırakmayı beklemeden onaylar.') },
          { name: 'resetAfter', type: 'number', default: '0', description: t('Milliseconds after a success before the track opens again. `0` stays confirmed.', 'Başarıdan sonra rayın yeniden açılmasından önceki milisaniye. `0` onaylı kalır.') },
          { name: 'hint', type: 'boolean', default: 'true', description: t('Nudges the thumb every few seconds until it has been touched. Off with reduced motion.', 'Dokunulana dek topuzu birkaç saniyede bir hafifçe iter. Hareketi azalt açıksa kapalıdır.') },
          { name: 'shimmer', type: 'boolean', default: 'true', description: t('The label is dim and a band of light crosses it, at rest and while the thumb is dragged. `false` leaves the label plain. Off with reduced motion.', 'Etiket soluk durur ve üzerinden bir ışık bandı geçer; dururken de, topuz sürüklenirken de. `false` etiketi düz bırakır. Hareketi azalt açıksa kapalıdır.') },
          { name: 'icon', type: 'ReactNode', default: 'chevron', description: t('The thumb\'s idle icon.', 'Topuzun boştaki ikonu.') },
          { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: t('Track height 40, 48, 56 or 96 px.', 'Ray yüksekliği 40, 48, 56 ya da 96 px.') },
          { name: 'fillClassName', type: 'string', default: "'bg-[#3291FF] text-white'", description: t('Classes of the fill: its colour and the colour of the text on it.', 'Dolgunun sınıfları: rengi ve üstündeki yazının rengi.') },
          { name: 'fill', type: 'boolean', default: 'true', description: t('`false` leaves the track bare: no fill behind the thumb; `fillClassName` colours the success alone.', '`false` rayı dolgusuz bırakır: topuzun arkasında dolgu olmaz; `fillClassName` yalnızca başarıyı renklendirir.') },
          { name: 'mirror', type: 'boolean', default: 'false', description: t('The held thumb\'s rim mirrors the page around the track: a colourful neighbour lights the rim that faces it, and the icon glows.', 'Tutulan topuzun kenarı rayın çevresindeki sayfayı yansıtır: renkli bir komşu kendisine bakan kenarı aydınlatır, ikon da ışıldar.') },
          { name: 'disabled', type: 'boolean', default: 'false', description: t('Dims the control and ignores pointer and keyboard.', 'Bileşeni soluklaştırır; imleç ve klavyeyi yok sayar.') },
          { name: 'className', type: 'string', description: t('Width and position of the track.', 'Rayın genişliği ve konumu.') },
        ],
      },
      h('Accessibility', 'Erişilebilirlik'),
      {
        type: 'list',
        items: [
          t('A real `role="slider"` named by its label, with `aria-valuenow` kept in step with the thumb.', 'Etiketiyle adlandırılan gerçek bir `role="slider"`; `aria-valuenow` topuzla birlikte güncellenir.'),
          t('Arrow keys move the thumb in tenths, Page Up and Page Down in quarters, Home returns it and End confirms. Holding Space or Enter glides it to the end; letting go early springs it back.', 'Ok tuşları topuzu onda bir, Page Up ve Page Down dörtte bir oynatır; Home geri döndürür, End onaylar. Space ya da Enter basılı tutulunca topuz sona süzülür; erken bırakılırsa geri yaylanır.'),
          t('A `role="status"` region announces the pending, success and error labels. While pending or confirmed the slider is `aria-disabled`.', 'Bir `role="status"` bölgesi bekleme, başarı ve hata etiketlerini duyurur. Beklemede ya da onaylıyken kaydırıcı `aria-disabled` olur.'),
          t('Success is never colour alone: the chevron becomes a check and the label is written beside it.', 'Başarı yalnız renkle anlatılmaz: ok onay işaretine dönüşür ve etiket yanına yazılır.'),
          t('Vertical page scroll still works over the control on touch. With reduced motion each state shows at once.', 'Dokunmatik ekranda bileşenin üstünde dikey kaydırma çalışmaya devam eder. Hareketi azalt açıksa her durum anında gösterilir.'),
        ],
      },
    ],
  }
