import { h, t, type DocPage } from '../types.ts'

export const switchPage: DocPage = {
    slug: 'switch',
    group: 'components',
    title: t('Switch', 'Switch'),
    name: 'Switch',
    description: t(
      'An on/off toggle whose knob swells into a clear lens while it crosses the track.',
      'Topuzu rayı geçerken berrak bir merceğe şişen aç/kapa anahtarı.',
    ),
    verb: t('Flip', 'Çevir'),
    signature: t('The knob swells into clear glass as it crosses, then settles white.', 'Topuz geçerken berrak cama şişer, sonra beyaz olarak oturur.'),
    hero: 'switch',
    blocks: [
      {
        type: 'when',
        use: [t('A setting that takes effect at once: Wi-Fi, notifications, dark mode.', 'Hemen etkili olan bir ayar: Wi-Fi, bildirimler, koyu mod.')],
        avoid: [
          t('A choice that is saved later with a form: use Checkbox.', 'Sonradan formla kaydedilen bir seçim: Checkbox kullan.'),
          t('More than two states: use Tabs.', 'İkiden fazla durum: Tabs kullan.'),
        ],
      },
      { type: 'install', item: 'switch' },
      h('Usage', 'Kullanım'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { Switch } from '@/components/liquid-glass/controls/Switch'

const [on, setOn] = useState(false)

<Switch label="Notifications" description="Banners and sounds" checked={on} onChange={setOn} />`,
      },
      {
        type: 'p',
        text: t(
          'Tap to flip, or hold the knob and drag it across. Needs UI SDK, like Slider.',
          'Dokununca çevrilir; ya da topuzu tutup karşıya sürükle. Slider gibi UI SDK gerektirir.',
        ),
      },
      h('Examples', 'Örnekler'),
      { type: 'demo', id: 'switch-colors', title: t('Colours', 'Renkler') },
      {
        type: 'p',
        text: t(
          '`color` is the track while on; without it the switch is the kit\'s blue. The knob stays white. Without `onChange` a switch keeps its own state, starting from `checked`.',
          '`color` açıkken rayın rengidir; verilmezse anahtar kitin mavisidir. Topuz beyaz kalır. `onChange` vermezsen anahtar, `checked` ile başlayıp kendi durumunu tutar.',
        ),
      },
      h('API reference', 'API referansı'),
      {
        type: 'props',
        rows: [
          { name: 'checked', type: 'boolean', default: 'false', description: t('On or off.', 'Açık ya da kapalı.') },
          { name: 'onChange', type: '(checked: boolean) => void', description: t('Called with the new state.', 'Yeni durumla çağrılır.') },
          { name: 'label', type: 'string', default: "'Notifications'", description: t('Text beside the switch; an empty string leaves the switch alone.', 'Anahtarın yanındaki metin; boş dize yalnız anahtarı bırakır.') },
          { name: 'description', type: 'string', description: t('A second, quieter line under the label.', 'Etiketin altında ikinci, daha sessiz bir satır.') },
          { name: 'name', type: 'string', description: t('Submits with the form around it under this name.', 'Çevresindeki formla bu adla gönderilir.') },
          { name: 'labelSide', type: "'left' | 'right'", default: "'right'", description: t('Which side the label sits on.', 'Etiketin hangi yanda durduğu.') },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: t('Track height 22, 28 or 36 px.', 'Ray yüksekliği 22, 28 ya da 36 px.') },
          { name: 'color', type: 'string', default: "'#3291FF'", description: t('The track while on: a hex, `rgb()` or named colour, not a CSS variable.', 'Açıkken rayın rengi: hex, `rgb()` ya da adlandırılmış bir renk; CSS değişkeni olmaz.') },
          { name: 'theme', type: "'light' | 'dark'", description: t('Overrides the page theme for this switch.', 'Bu anahtar için sayfa temasını ezer.') },
          { name: 'disabled', type: 'boolean', default: 'false', description: t('Dimmed and not interactive.', 'Soluk ve etkileşimsiz.') },
          { name: 'lensScale', type: 'number', default: '1.55', description: t('Size of the travelling lens relative to the resting knob.', 'Yolculuk eden merceğin duran topuza göre boyutu.') },
          { name: 'refraction / knobBounce', type: 'number', default: '26 / 0.3', description: t('How far the lens bends the track; how much the knob overshoots.', 'Merceğin rayı ne kadar büktüğü; topuzun ne kadar taştığı.') },
        ],
      },
      h('Accessibility', 'Erişilebilirlik'),
      {
        type: 'list',
        items: [
          t('A `<button role="switch">` with `aria-checked`: Space and Enter flip it.', '`aria-checked` taşıyan bir `<button role="switch">`: Space ve Enter çevirir.'),
          t('The `label` is a real `<label>` tied to the button.', '`label`, butona bağlı gerçek bir `<label>` öğesidir.'),
          t('With reduced motion the knob simply jumps.', 'Hareketi azalt açıksa topuz doğrudan yer değiştirir.'),
        ],
      },
    ],
  }
