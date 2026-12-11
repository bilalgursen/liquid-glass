import { h, t, type DocPage } from '../types.ts'

export const actionButtonPage: DocPage = {
    slug: 'action-button',
    group: 'components',
    title: t('Action Button', 'Action Button'),
    name: 'GlassActionButton',
    description: t(
      'A button for one async action. Its arrow floats apart as a glass droplet; press it and the droplet melts into the body, and stays.',
      'Tek bir asenkron eylem için buton. Oku ayrı bir cam damlası olarak durur; basınca damla gövdeye karışır ve öyle kalır.',
    ),
    verb: t('Merge', 'Birleş'),
    signature: t('The arrow is a droplet: press it and it melts in for good.', 'Ok bir damla: basınca gövdeye karışır ve öyle kalır.'),
    hero: 'glass-action-button-basic',
    blocks: [
      {
        type: 'when',
        use: [
          t('One async commit whose result belongs on the button: Deploy, Publish, Add to cart, Subscribe.', 'Sonucu butonun üstünde görünmesi gereken tek bir asenkron eylem: Yayınla, Gönder, Sepete ekle, Abone ol.'),
          t('Actions that stay done: the merged "Deployed ✓" is the new state of the page.', 'Bir kez yapılınca öyle kalan eylemler: birleşmiş "Deployed ✓" sayfanın yeni durumudur.'),
        ],
        avoid: [
          t('Plain links and instant actions: use GlassButton.', 'Sıradan bağlantılar ve anlık eylemler: GlassButton kullan.'),
          t('Toggling back and forth between two states: use GlassTabs.', 'İki durum arasında gidip gelmek: GlassTabs kullan.'),
          t('More than one per screen: the droplet is the kit\'s one gooey effect, keep it special.', 'Ekran başına birden fazla: damla setin tek yapışkan efekti, özel kalsın.'),
        ],
      },
      { type: 'install', item: 'action-button' },
      h('Usage', 'Kullanım'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassActionButton } from '@/components/liquid-glass'

<GlassActionButton
  material="tinted"
  className="bg-neutral-900 text-white"
  pendingLabel="Deploying"
  successLabel="Deployed"
  onAction={deploy} // return the promise
>
  Deploy
</GlassActionButton>`,
      },
      h('The flow', 'Akış'),
      {
        type: 'list',
        items: [
          t('**Idle.** The arrow floats apart from the body as a separate glass droplet.', '**Boşta.** Ok, gövdeden ayrı bir cam damlası olarak durur.'),
          t('**Press.** The droplet stretches back on a gooey bridge and melts into the body.', '**Bas.** Damla yapışkan bir köprüyle geri uzanır ve gövdeye karışır.'),
          t('**Pending.** One body; the label morphs to `pendingLabel` and a spinner turns where the arrow was, until the promise from `onAction` settles.', '**Bekleme.** Tek gövde; etiket `pendingLabel`\'a dönüşür ve okun yerinde bir döner simge, `onAction`\'ın döndürdüğü söz sonuçlanana dek döner.'),
          t('**Success.** Still one body: `successLabel` and a check that draws itself in. As it lands the glass swells, as if hovered and pressed at the same time, lights up from its middle as a press lights it, and stretches the label and the check with it; it lets go a moment after the label is in. It stays merged, unless you set `resetAfter`.', '**Başarı.** Hâlâ tek gövde: `successLabel` ve kendini çizen bir onay işareti. O anda cam, aynı anda hem üstüne gelinmiş hem basılmış gibi şişer, bir basışın yaktığı gibi ortasından ışır; etiketi ve onay işaretini de kendisiyle birlikte esnetir, etiket yerine geldikten bir an sonra da bırakır. `resetAfter` vermezsen öyle kalır.'),
          t('**Error.** If `onAction` throws, the droplet splits off again, `errorLabel` takes the label\'s place until the next press and `onActionError` gets the error.', '**Hata.** `onAction` hata fırlatırsa damla yeniden ayrılır, bir sonraki basışa dek etiketin yerini `errorLabel` alır ve hata `onActionError`\'a gider.'),
          t('**Start over.** Change `resetKey` and the droplet splits off again from any state. Don\'t remount the button with `key`: that snaps it back.', '**Baştan başla.** `resetKey`\'i değiştirince damla her durumdan yeniden ayrılır. Butonu `key` ile baştan kurma: o zaman birden atlar.'),
        ],
      },
      h('Examples', 'Örnekler'),
      { type: 'demo', id: 'glass-action-button-reset', title: t('Reset after success, and a failing action', 'Başarıdan sonra sıfırlama ve başarısız bir eylem') },
      {
        type: 'p',
        text: t(
          'With `resetAfter={2400}` the droplet splits off again 2.4 seconds after a success, ready for the next press. Any icon element can be the droplet with `icon`; the spinner and the check are built in.',
          '`resetAfter={2400}` ile damla, başarıdan 2,4 saniye sonra yeniden ayrılır ve bir sonraki basışa hazır olur. `icon` ile herhangi bir ikon damla olabilir; döner simge ve onay işareti hazır gelir.',
        ),
      },
      h('An action that turns the page', 'Sayfayı çeviren bir eylem'),
      {
        type: 'p',
        text: t(
          'Some actions change everything on the screen: Publish, Pay, Sign in. Give that one button `sweep`. The page leans in towards where the wave will come from (the top of the screen, unless `from` says otherwise) for as long as the action runs, the button showing its `pendingLabel` and its spinner meanwhile; when the action succeeds the page is struck further in, a wave of colour crosses the screen, and behind it the success has landed and the page is the next one. The button at the top of this page has it, as a ring opening from under the button (`from: \'center\'`) in four blues of its own (`colors`): press Deploy.',
          'Bazı eylemler ekrandaki her şeyi değiştirir: Yayınla, Öde, Giriş yap. O tek butona `sweep` ver. Eylem sürdükçe sayfa dalganın geleceği yere doğru (`from` başka bir şey demedikçe ekranın üstüne doğru) içe bükülür, buton da bu sırada `pendingLabel`\'ını ve döner simgesini gösterir; eylem başarıyla bitince sayfa bir vuruşla daha da içe oturur, ekrandan bir renk dalgası geçer ve onun ardında başarı yerine oturmuş, sayfa da sıradaki sayfa olmuştur. Bu sayfanın başındaki butonda var; butonun altından açılan bir halka olarak (`from: \'center\'`) ve kendi dört mavisiyle (`colors`): Deploy\'a bas.',
        ),
      },
      {
        type: 'code',
        title: 'publish.tsx',
        code: `<GlassActionButton
  pendingLabel="Publishing"
  successLabel="Published"
  onAction={publish}                                   // what the page waits on
  sweep={{
    change: () => router.push('/published'),           // what turns the page
    from: 'top',                                       // or bottom, left, right, center
    colors: ['#cb30e0', '#ff2d55', '#ff8d28', '#ffcc00'],
  }}
>
  Publish
</GlassActionButton>`,
      },
      {
        type: 'p',
        text: t(
          'This is Sweep (`sweepPage` of `glass-sweep.ts`), called from the button: `onAction` is the work the page waits on, and `sweep.change` is what turns the page, a navigation or a state update (flushed for you). `from` and `colors` are Sweep\'s own, and default to `SWEEP`\'s; `sweep` alone, with no `change`, sends the band across the page as it is. The page is given a second and a half to lean in however soon the action is done, so keep `sweep` for an action worth that wait. An action that fails lets the page go without turning it. Where no sweep can play (reduced motion, no WebGL, no view transitions) the button behaves as it does without `sweep`, and `change` is still called. It is the same motion as glimm\'s Publish demo (glimm.dev, MIT), from which Sweep is ported.',
          'Bu, butondan çağrılan Sweep\'tir (`glass-sweep.ts` içindeki `sweepPage`): `onAction` sayfanın beklediği iştir, `sweep.change` de sayfayı çeviren şeydir; bir gezinme ya da bir durum güncellemesi (senin yerine hemen işlenir). `from` ve `colors` Sweep\'in kendi seçenekleridir, varsayılanları `SWEEP`\'ten gelir; `change` vermeden yalnızca `sweep` yazarsan bant sayfanın üstünden olduğu gibi geçer. Eylem ne kadar çabuk biterse bitsin sayfaya bükülmesi için bir buçuk saniye verilir; bu yüzden `sweep`\'i o bekleyişe değen bir eyleme sakla. Başarısız olan bir eylem sayfayı çevirmeden bırakır. Dönüşün oynayamadığı yerde (hareketi azalt açıkken, WebGL ya da görünüm geçişi yokken) buton `sweep` yokmuş gibi davranır ve `change` yine çağrılır. Hareket, Sweep\'in taşındığı glimm\'in Publish demosundaki hareketle aynıdır (glimm.dev, MIT).',
        ),
      },
      h('API reference', 'API referansı'),
      {
        type: 'props',
        rows: [
          { name: 'children', type: 'ReactNode', description: t('The idle label, and the button\'s accessible name.', 'Boştaki etiket; butonun erişilebilir adı da budur.') },
          { name: 'onAction', type: '() => unknown', description: t('Required. Runs on press; return a promise to stay pending until it settles.', 'Zorunlu. Basınca çalışır; sonuçlanana dek beklemede kalmak için bir söz (promise) döndür.') },
          { name: 'onActionError', type: '(error) => void', description: t('Called when `onAction` throws; the button returns to idle.', '`onAction` hata fırlatınca çağrılır; buton boşta durumuna döner.') },
          { name: 'pendingLabel', type: 'ReactNode', default: 'children', description: t('Label while `onAction` runs.', '`onAction` çalışırken etiket.') },
          { name: 'successLabel', type: 'ReactNode', default: 'children', description: t('Label after it succeeds.', 'Başarıdan sonraki etiket.') },
          { name: 'errorLabel', type: 'ReactNode', default: 'children', description: t('Replaces the idle label after a failure, until the next press. Say what went wrong and that a press tries again.', 'Bir hatadan sonra, bir sonraki basışa dek boştaki etiketin yerini alır. Neyin olmadığını ve bir basışın yeniden denediğini söylesin.') },
          { name: 'resetAfter', type: 'number', default: '0', description: t('Milliseconds before splitting off again after a success. `0` stays merged.', 'Başarıdan sonra yeniden ayrılmadan önceki milisaniye. `0` birleşik kalır.') },
          { name: 'resetKey', type: 'unknown', description: t('Change it to return to idle: the droplet splits off again. A running action\'s result is dropped.', 'Değiştirince buton boşta durumuna döner: damla yeniden ayrılır. Süren eylemin sonucu yok sayılır.') },
          { name: 'icon', type: 'ReactNode', default: 'arrow', description: t('The droplet\'s idle icon.', 'Damlanın boştaki ikonu.') },
          {
            name: 'sweep',
            type: 'boolean | { change?: () => unknown; from?: SweepFrom; colors?: string[] | null; tune?: Partial<typeof SWEEP> }',
            default: 'false',
            description: t(
              'Turns the page on a success: the page leans in towards where the wave will come from while the action runs, then a wave of colour crosses the screen with the success, and what `change` did, behind it. `from`, `colors` and `tune` (numbers of `SWEEP` for this turn alone) as on Sweep.',
              'Başarıyla birlikte sayfayı çevirir: eylem sürerken sayfa dalganın geleceği yere doğru içe bükülür, sonra ekrandan bir renk dalgası geçer; başarı ve `change`\'in yaptığı onun ardındadır. `from`, `colors` ve `tune` (yalnız bu çeviriş için `SWEEP` sayıları) Sweep\'teki gibidir.',
            ),
          },
          { name: 'material', type: "'clear' | 'tinted'", default: "'clear'", description: t('As on GlassButton.', 'GlassButton\'daki gibi.') },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: t('Height 32, 40 or 48 px.', 'Yükseklik 32, 40 ya da 48 px.') },
          { name: '…rest', type: 'button attributes', description: t('Passed to the `<button>` (not `onClick`: use `onAction`).', '`<button>`\'a aktarılır (`onClick` değil: `onAction` kullan).') },
        ],
      },
      h('Accessibility', 'Erişilebilirlik'),
      {
        type: 'list',
        items: [
          t('A real `<button>`; Enter and Space run the action.', 'Gerçek bir `<button>`; Enter ve Space eylemi çalıştırır.'),
          t('Pending sets `aria-busy`, and pending or done sets `aria-disabled` instead of `disabled`, so focus stays on the button.', 'Bekleme `aria-busy` koyar; bekleme ya da bitmiş durum `disabled` yerine `aria-disabled` koyar, böylece odak butonda kalır.'),
          t('A `role="status"` region announces the pending and success labels.', 'Bir `role="status"` bölgesi bekleme ve başarı etiketlerini duyurur.'),
          t('With reduced motion the droplet and labels switch without animation, and `sweep` plays nothing: the page just turns.', 'Hareketi azalt açıksa damla ve etiketler animasyonsuz değişir, `sweep` de hiçbir şey oynatmaz: sayfa yalnızca döner.'),
        ],
      },
    ],
  }
