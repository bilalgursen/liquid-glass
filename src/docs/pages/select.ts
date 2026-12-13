import { h, t, type DocPage } from '../types.ts'

export const selectPage: DocPage = {
    slug: 'select',
    tempo: true,
    group: 'components',
    title: t('Select', 'Select'),
    name: 'GlassSelect',
    description: t(
      'A select whose list swells out of its button as one body of glass, holds on by a neck that stretches and snaps, and closes by the same motion played backwards.',
      'Listesi butonundan tek bir cam gövde olarak şişen, esneyip kopan bir boyunla ona tutunan ve aynı hareketin tersiyle kapanan seçim kutusu.',
    ),
    verb: t('Stretch', 'Esne'),
    signature: t('The list and its button are one liquid: a neck stretches between them, thins and snaps.', 'Liste ile butonu tek bir sıvıdır: aralarında bir boyun esner, incelir ve kopar.'),
    hero: 'glass-select-basic',
    blocks: [
      {
        type: 'when',
        use: [
          t('Picking one option from a short list that should stay out of the way until asked for.', 'İstenene kadar gözden uzak durması gereken kısa bir listeden tek seçenek seçmek.'),
          t('A form field: the value is submitted under `name`.', 'Bir form alanı: değer `name` ile gönderilir.'),
        ],
        avoid: [
          t('Two to five options that fit on one line: use Tabs.', 'Tek satıra sığan iki ila beş seçenek: Tabs kullan.'),
          t('An on/off setting: use Switch.', 'Aç/kapa bir ayar: Switch kullan.'),
          t('Several of these on one screen: one stretching list is a moment, a form full of them is noise.', 'Aynı ekranda birkaç tane: esneyen tek bir liste bir andır, onlarla dolu bir form gürültüdür.'),
        ],
      },
      { type: 'install', item: 'select' },
      {
        type: 'note',
        text: t(
          'The behaviour (keyboard, typeahead, focus, positioning, ARIA) comes from UI SDK, so Select needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
          'Davranış (klavye, harfle arama, odak, konumlandırma, ARIA) UI SDK\'dan gelir; bu yüzden Select `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API\'si hâlâ değişebilir.',
        ),
      },
      h('Usage', 'Kullanım'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassSelect } from '@/components/liquid-glass/glass-select'

const [speed, setSpeed] = useState<string | null>(null)

<GlassSelect
  label="Delivery"
  placeholder="Choose a speed"
  value={speed}
  onValueChange={setSpeed}
  options={[
    { value: 'standard', label: 'Standard' },
    { value: 'express', label: 'Express' },
    { value: 'pickup', label: 'Pickup', disabled: true },
  ]}
/>`,
      },
      {
        type: 'p',
        text: t(
          'Opening, the list swells out of the whole button, the neck between them stretches and snaps, both halves take the jolt and the options arrive one after another. Closing is the opening played backwards, frame for frame; reopen it on the way and it carries on from there. The button wears Button\'s glass, with its light and shadow. Once the neck lets go, the list settles into Card\'s frost with no light of its own: a thin line draws its edge and a soft shadow lifts it off the page. The glass is clear, so it needs something behind it to bend.',
          'Açılırken liste butonun tamamından şişer, aralarındaki boyun esneyip kopar, iki parça da sarsılır ve seçenekler birer birer gelir. Kapanış, açılışın kare kare tersidir; yoldayken yeniden açarsan kaldığı yerden devam eder. Buton, ışığı ve gölgesiyle Button\'ın camını taşır. Boyun koptuğunda liste kendi ışığı olmayan, Card\'ın buzlu camına geçer: kenarını ince bir çizgi çizer, yumuşak bir gölge onu sayfadan ayırır. Cam berraktır, bu yüzden bükecek bir arka plana ihtiyaç duyar.',
        ),
      },
      h('Your own popup', 'Kendi açılır yüzeyin'),
      {
        type: 'p',
        text: t(
          'The stretch is not tied to a select. `GlassPopup`, which ships with it, puts the same motion on any control and the surface it opens (a menu, a popover):',
          'Esneme yalnızca seçim kutusuna bağlı değil. Onunla birlikte gelen `GlassPopup`, aynı hareketi herhangi bir kontrole ve açtığı yüzeye (menü, popover) koyar:',
        ),
      },
      {
        type: 'code',
        title: 'menu.tsx',
        code: `import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from '@/components/liquid-glass'

const popup = useGlassPopup()

<MenuTrigger data-glass-host className="rounded-full px-5 h-12 bg-white/60 dark:bg-white/10">
  <GlassPopupAnchor popup={popup} />
  Options
</MenuTrigger>
<MenuContent data-glass-popup data-glass-skip sideOffset={12} className="rounded-3xl p-1.5">
  <GlassPopupSurface popup={popup} />
  <div role="menu">
    <MenuItem style={{ '--glass-i': 0 }}>Rename</MenuItem>
    <MenuItem style={{ '--glass-i': 1 }}>Duplicate</MenuItem>
  </div>
</MenuContent>`,
      },
      {
        type: 'list',
        items: [
          t('`GlassPopupAnchor` is the first child of the control (marked `data-glass-host`); `GlassPopupSurface` is the first child of the content (marked `data-glass-popup`).', '`GlassPopupAnchor` kontrolün (`data-glass-host` ile işaretli) ilk çocuğudur; `GlassPopupSurface` içeriğin (`data-glass-popup` ile işaretli) ilk çocuğudur.'),
          t('The content carries `data-open` while open and `data-ending-style` while it closes, and stays mounted until its animations finish: UI SDK\'s popups do this.', 'İçerik açıkken `data-open`, kapanırken `data-ending-style` taşır ve animasyonları bitene kadar DOM\'da kalır: UI SDK\'nın açılır yüzeyleri böyle çalışır.'),
          t('Items are `role="option"`, `role="menuitem"` or `data-glass-item`; `--glass-i` is each one\'s place in the queue.', 'Öğeler `role="option"`, `role="menuitem"` ya da `data-glass-item` taşır; `--glass-i` her birinin sıradaki yeridir.'),
          t('The surface takes its corners from the content\'s own `rounded-*` class; leave about 12 px between it and the control for the neck.', 'Yüzey köşelerini içeriğin kendi `rounded-*` sınıfından alır; boyun için kontrolle arasında yaklaşık 12 px bırak.'),
        ],
      },
            { type: 'note', text: t('Speed: the preview above has a Default / Quick switch. Quick plays Emil Kowalski\'s timings; the default is the speed the glass was made with. Set it on one component with `tempo`, or for the whole page once with `setGlassTempo(\'quick\')`; the prop wins over the page. Nothing extra to install.', 'Hız: yukarıdaki önizlemede Varsayılan / Hızlı seçimi var. Hızlı, Emil Kowalski\'nin sürelerini oynar; varsayılan, camın yapıldığı hızdır. Tek bir bileşende `tempo` ile ya da bütün sayfa için bir kez `setGlassTempo(\'quick\')` ile ayarla; prop sayfadakini geçer. Ek bir kurulum gerekmez.') },
      h('API reference', 'API referansı'),
      {
        type: 'props',
        rows: [
          { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: t('On `GlassSelect`: `quick`: it opens in 250 ms and closes in 200 (Emil Kowalski\'s timings), the same motion played faster. Left out: the page\'s tempo (`setGlassTempo`), else `default`, the speed it was made with.', '`GlassSelect` üzerinde: `quick`: 250 ms\'de açılır, 200 ms\'de kapanır (Emil Kowalski\'nin süreleri); aynı hareket, daha hızlı oynar. Verilmezse sayfanın hızı (`setGlassTempo`), o da yoksa `default`, yapıldığı hız.') },
          { name: 'label', type: 'ReactNode', description: t('The field\'s label, tied to the button.', 'Alanın butona bağlı etiketi.') },
          { name: 'options', type: '{ value: string; label: ReactNode; disabled?: boolean }[]', description: t('The choices, in order.', 'Seçenekler, sırasıyla.') },
          { name: 'value', type: 'string | null', description: t('The selected value (controlled). `null` = nothing selected.', 'Seçili değer (kontrollü). `null` = seçim yok.') },
          { name: 'defaultValue', type: 'string | null', description: t('The starting value when the select keeps its own state.', 'Seçim kutusu kendi durumunu tutarken başlangıç değeri.') },
          { name: 'onValueChange', type: '(value: string | null) => void', description: t('Called with the new value.', 'Yeni değerle çağrılır.') },
          { name: 'placeholder', type: 'string', description: t('Shown on the button while nothing is selected.', 'Hiçbir şey seçili değilken butonda görünür.') },
          { name: 'name', type: 'string', description: t('Submits the value with a form under this name.', 'Değeri formla bu adla gönderir.') },
          { name: 'disabled', type: 'boolean', default: 'false', description: t('Dimmed and not interactive.', 'Soluk ve etkileşimsiz.') },
          { name: 'className', type: 'string', description: t('Classes for the field (label and button); it is 16rem wide by default.', 'Alan (etiket ve buton) için sınıflar; varsayılan genişlik 16rem.') },
          { name: 'useGlassPopup({ matchWidth })', type: 'boolean', default: 'false', description: t('Your own popup: keep the surface exactly as wide as its control.', 'Kendi açılır yüzeyin: yüzeyi kontrolüyle tam aynı genişlikte tutar.') },
        ],
      },
      h('Accessibility', 'Erişilebilirlik'),
      {
        type: 'list',
        items: [
          t('A `combobox` button that opens a `listbox` (the WAI-ARIA select pattern), labelled by `label`.', '`listbox` açan bir `combobox` butonu (WAI-ARIA seçim kalıbı); adını `label`dan alır.'),
          t('Arrow keys, Home and End move through the options, typing a letter jumps to a match, Enter selects, Escape closes and returns focus to the button. Disabled options are skipped.', 'Ok tuşları, Home ve End seçenekler arasında gezer; bir harf yazmak eşleşene atlar, Enter seçer, Escape kapatıp odağı butona döndürür. Devre dışı seçenekler atlanır.'),
          t('With reduced motion the list opens and closes at once, with no stretch or jolt.', 'Hareketi azalt açıksa liste esneme ve sarsıntı olmadan anında açılıp kapanır.'),
          t('Without WebGL2 it is a plain frosted list.', 'WebGL2 yoksa düz, buzlu bir listedir.'),
        ],
      },
    ],
  }
