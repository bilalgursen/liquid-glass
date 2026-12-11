import { h, t, type DocPage } from '../types.ts'

export const checkboxPage: DocPage = {
    slug: 'checkbox',
    group: 'components',
    title: t('Checkbox', 'Checkbox'),
    name: 'Checkbox',
    description: t(
      'A checkbox under a cap of clear glass: the box and its mark are always seen through the lens.',
      'Berrak bir cam kapağın altındaki onay kutusu: kutu ve işareti hep merceğin içinden görünür.',
    ),
    verb: t('Tick', 'İşaretle'),
    signature: t('Always glass: the mark draws itself beneath a clear cap that swells when pressed.', 'Hep cam: işaret, basınca şişen berrak bir kapağın altında kendini çizer.'),
    hero: 'checkbox',
    blocks: [
      {
        type: 'when',
        use: [
          t('Choosing any number of items in a list or a form.', 'Bir listede ya da formda istediğin kadar öğe seçmek.'),
          t('Agreeing to something that is submitted later.', 'Sonradan gönderilecek bir şeyi onaylamak.'),
        ],
        avoid: [
          t('A setting that takes effect at once: use Switch.', 'Hemen etkili olan bir ayar: Switch kullan.'),
          t('One choice out of several: use Tabs.', 'Birkaç seçenekten biri: Tabs kullan.'),
        ],
      },
      { type: 'install', item: 'checkbox' },
      h('Usage', 'Kullanım'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'

const [remember, setRemember] = useState(true)

<Checkbox label="Remember this device" checked={remember} onChange={setRemember} />`,
      },
      {
        type: 'p',
        text: t(
          'The glass cap is there at rest, not only while pressed. Needs UI SDK, like Slider.',
          'Cam kapak yalnız basılıyken değil, dururken de oradadır. Slider gibi UI SDK gerektirir.',
        ),
      },
      h('Examples', 'Örnekler'),
      { type: 'demo', id: 'checkbox-colors', title: t('Colours', 'Renkler') },
      {
        type: 'p',
        text: t(
          '`color` is the box while checked; without it the checkbox is the kit\'s blue. The mark stays white.',
          '`color` işaretliyken kutunun rengidir; verilmezse onay kutusu kitin mavisidir. İşaret beyaz kalır.',
        ),
      },
      h('API reference', 'API referansı'),
      {
        type: 'props',
        rows: [
          { name: 'checked', type: 'boolean', default: 'true', description: t('Checked or not.', 'İşaretli ya da değil.') },
          { name: 'onChange', type: '(checked: boolean) => void', description: t('Called with the new state.', 'Yeni durumla çağrılır.') },
          { name: 'label', type: 'string', default: "'Remember this device'", description: t('Text beside the box; an empty string leaves the box alone.', 'Kutunun yanındaki metin; boş dize yalnız kutuyu bırakır.') },
          { name: 'description', type: 'string', description: t('A second, quieter line under the label.', 'Etiketin altında ikinci, daha sessiz bir satır.') },
          { name: 'name', type: 'string', description: t('Submits with the form around it under this name.', 'Çevresindeki formla bu adla gönderilir.') },
          { name: 'shape', type: "'rounded' | 'circle'", default: "'rounded'", description: t('A rounded square or a circle.', 'Köşeleri yuvarlak kare ya da daire.') },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: t('Box size 18, 22 or 28 px.', 'Kutu boyutu 18, 22 ya da 28 px.') },
          { name: 'color', type: 'string', default: "'#3291FF'", description: t('The box while checked: a hex, `rgb()` or named colour, not a CSS variable.', 'İşaretliyken kutunun rengi: hex, `rgb()` ya da adlandırılmış bir renk; CSS değişkeni olmaz.') },
          { name: 'theme', type: "'light' | 'dark'", description: t('Overrides the page theme for this checkbox.', 'Bu onay kutusu için sayfa temasını ezer.') },
          { name: 'disabled', type: 'boolean', default: 'false', description: t('Dimmed and not interactive.', 'Soluk ve etkileşimsiz.') },
          { name: 'swell', type: 'number', default: '1.18', description: t('How much the cap grows while pressed.', 'Kapağın basılıyken ne kadar büyüdüğü.') },
        ],
      },
      h('Accessibility', 'Erişilebilirlik'),
      {
        type: 'list',
        items: [
          t('A `<button role="checkbox">` with `aria-checked`: Space toggles it.', '`aria-checked` taşıyan bir `<button role="checkbox">`: Space ile işaretlenir.'),
          t('The `label` is a real `<label>` tied to the button.', '`label`, butona bağlı gerçek bir `<label>` öğesidir.'),
          t('With reduced motion the mark and the cap change without springs.', 'Hareketi azalt açıksa işaret ve kapak yaysız değişir.'),
        ],
      },
    ],
  }
