import { h, t, type DocPage } from '../types.ts'

export const sliderPage: DocPage = {
    slug: 'slider',
    group: 'components',
    title: t('Slider', 'Slider'),
    name: 'RangeSlider',
    description: t(
      'A range slider with a glass thumb: a small pill at rest that opens into a wide lens while you hold it.',
      'Cam tutamaklı aralık kaydırıcısı: dururken küçük bir hap, basılı tutunca geniş bir merceğe açılır.',
    ),
    verb: t('Slide', 'Kaydır'),
    signature: t('The thumb opens into a wide lens that bends the track and stretches as it moves.', 'Tutamak, rayı büken ve hareket ederken esneyen geniş bir merceğe açılır.'),
    hero: 'range-slider',
    blocks: [
      {
        type: 'when',
        use: [
          t('Picking a value on a continuous range: volume, brightness, opacity.', 'Sürekli bir aralıkta değer seçmek: ses, parlaklık, opaklık.'),
        ],
        avoid: [
          t('Exact numbers the user must type: use a number input.', 'Kullanıcının yazması gereken kesin sayılar: sayı girişi kullan.'),
          t('Confirming one action: that is Slide to Confirm.', 'Tek bir eylemi onaylamak: o iş Slide to Confirm\'in.'),
        ],
      },
      { type: 'install', item: 'slider' },
      {
        type: 'note',
        text: t(
          'Slider, Switch and Checkbox are drawn by their own renderer, in plain WebGL2 with no graphics library, and take their behaviour (keyboard, the label, the input a form reads) from UI SDK: `@ui-sdk/core` and `@ui-sdk/react`. The install command adds both; UI SDK is in beta, so it is added at the exact version this was built on.',
          'Slider, Switch ve Checkbox kendi çizicileriyle, grafik kütüphanesi olmadan düz WebGL2 ile çizilir; davranışlarını (klavye, etiket, formun okuduğu girdi) UI SDK\'dan alır: `@ui-sdk/core` ve `@ui-sdk/react`. Kurulum komutu ikisini de ekler; UI SDK beta aşamasında olduğu için bileşenin yazıldığı tam sürümle eklenir.',
        ),
      },
      h('Usage', 'Kullanım'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

const [volume, setVolume] = useState(60)

<RangeSlider label="Volume" value={volume} onChange={setVolume} />`,
      },
      {
        type: 'p',
        text: t(
          'Drag the glass, or press the track to bring it there. While held, the pill swells into a clear lens that bends the track and the fill beneath it, and squashes and stretches with its speed; released, it springs back to the small pill.',
          'Camı sürükle ya da raya basıp oraya getir. Basılı tutulduğunda hap, altındaki rayı ve dolguyu büken berrak bir merceğe şişer, hızına göre basılıp esner; bırakınca yay gibi küçük hapa döner.',
        ),
      },
      h('Examples', 'Örnekler'),
      { type: 'demo', id: 'range-slider-colors', title: t('Colours', 'Renkler') },
      {
        type: 'p',
        text: t(
          '`color` is the filled part of the track; without it the slider is the kit\'s blue. The thumb stays white at rest and clear glass while held.',
          '`color` rayın dolu kısmıdır; verilmezse kaydırıcı kitin mavisidir. Tutamak dururken beyaz, basılıyken berrak cam kalır.',
        ),
      },
      h('API reference', 'API referansı'),
      {
        type: 'props',
        rows: [
          { name: 'value', type: 'number', default: '50', description: t('Current value.', 'Geçerli değer.') },
          { name: 'onChange', type: '(value: number) => void', description: t('Called with the new value.', 'Yeni değerle çağrılır.') },
          { name: 'min / max / step', type: 'number', default: '0 / 100 / 1', description: t('The range and its step.', 'Aralık ve adımı.') },
          { name: 'label', type: 'string', default: "'Volume'", description: t('Label above the track; an empty string hides it.', 'Rayın üstündeki etiket; boş dize gizler.') },
          { name: 'name', type: 'string', description: t('Submits the value under this name with the form around it.', 'Değeri, çevresindeki formla bu adla gönderir.') },
          { name: 'showValue', type: 'boolean', default: 'true', description: t('Shows the value next to the label. Its digits roll to the new value on drums (GlassCounter, in `glass-counter.tsx`), the way the value went.', 'Değeri etiketin yanında gösterir. Basamakları yeni değere tambur üzerinde, değerin gittiği yöne dönerek geçer (GlassCounter, `glass-counter.tsx`).') },
          { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: t('Track height 8, 12, 18 or 26 px; the glass scales with it.', 'Ray yüksekliği 8, 12, 18 ya da 26 px; cam onunla ölçeklenir.') },
          { name: 'startIcon / endIcon', type: "IconName | 'none'", default: "'none'", description: t('Icons at either end of the track.', 'Rayın iki ucundaki ikonlar.') },
          { name: 'color', type: 'string', default: "'#3291FF'", description: t('The filled part of the track: a hex, `rgb()` or named colour, not a CSS variable.', 'Rayın dolu kısmı: hex, `rgb()` ya da adlandırılmış bir renk; CSS değişkeni olmaz.') },
          { name: 'theme', type: "'light' | 'dark'", description: t('Overrides the page theme for this slider.', 'Bu kaydırıcı için sayfa temasını ezer.') },
          { name: 'restFrost', type: 'number', default: '1', description: t('The thumb at rest: 1 = a white pill, 0 = clear glass. Held, it is always clear glass.', 'Dururken tutamak: 1 = beyaz hap, 0 = berrak cam. Basılıyken hep berrak cam.') },
          { name: 'lensScale', type: 'number', default: '1', description: t('Size of the lens while held: 1 is the full lens, down to 0.57, where it is no taller than the thumb at rest. Its optics shrink with it.', 'Basılıyken merceğin boyutu: 1 tam mercek; 0,57\'ye kadar iner, orada duran tutamaktan daha yüksek olmaz. Optikleri de onunla küçülür.') },
          { name: 'refraction', type: 'number', default: '37', description: t('How far the lens bends what lies beneath.', 'Merceğin altındakini ne kadar büktüğü.') },
          { name: 'dispersion / rimIntensity / magnification', type: 'number', default: '0.12 / 0.55 / 0', description: t('Colour fringing, rim light and zoom of the lens.', 'Merceğin renk saçılması, kenar ışığı ve büyütmesi.') },
          { name: 'motionStretch / motionSmoothing', type: 'number', default: '3 / 30', description: t('Squash and stretch with speed; how tightly the glass follows.', 'Hıza göre basılıp esneme; camın ne kadar sıkı izlediği.') },
          { name: 'pressSpeed / pressBounce', type: 'number', default: '16 / 0.4', description: t('The spring that opens and closes the lens.', 'Merceği açıp kapatan yay.') },
        ],
      },
      h('Accessibility', 'Erişilebilirlik'),
      {
        type: 'list',
        items: [
          t('A native range input does the work: arrow keys, Home, End and Page Up / Down, and screen readers announce the value.', 'İşi yerel bir range girişi yapar: ok tuşları, Home, End ve Page Up / Down; ekran okuyucular değeri okur.'),
          t('The `label` names the input.', '`label` girişi adlandırır.'),
          t('With reduced motion the glass follows without springs.', 'Hareketi azalt açıksa cam yaysız izler.'),
        ],
      },
    ],
  }
