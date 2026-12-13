import { h, t, type DocPage } from '../types.ts'

export const tabsPage: DocPage = {
    slug: 'tabs',
    group: 'components',
    title: t('Tabs', 'Tabs'),
    name: 'GlassTabs',
    description: t('A segmented control whose selection travels as a glass lens.', 'Seçimi bir cam mercek olarak yolculuk eden bölümlü seçici.'),
    verb: t('Travel', 'Kay'),
    signature: t('The selection travels as a lens that magnifies what it passes.', 'Seçim, geçtiğini büyüten bir mercek olarak yolculuk eder.'),
    hero: 'glass-tabs-basic',
    blocks: [
      {
        type: 'when',
        use: [
          t('Switching a view or a range in place: Day / Week / Month, List / Grid.', 'Yerinde görünüm ya da aralık değiştirmek: Gün / Hafta / Ay, Liste / Izgara.'),
          t('Two to five short options.', 'İki ile beş arası kısa seçenek.'),
        ],
        avoid: [
          t('Navigating between pages: use links.', 'Sayfalar arası gezinme: bağlantı kullan.'),
          t('Long lists of options: use a select.', 'Uzun seçenek listeleri: select kullan.'),
        ],
      },
      { type: 'install', item: 'tabs' },
      {
        type: 'note',
        text: t(
          'The behaviour (one tab stop, arrow keys, a hidden radio per option for forms) comes from UI SDK\'s segmented control, so Tabs needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
          'Davranış (tek sekme durağı, ok tuşları, formlar için her seçeneğe gizli bir radio) UI SDK\'nın segmented control\'ünden gelir; bu yüzden Tabs `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API\'si hâlâ değişebilir.',
        ),
      },
      h('Usage', 'Kullanım'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassTabs } from '@/components/liquid-glass'

const [view, setView] = useState('week')

<GlassTabs
  aria-label="Range"
  value={view}
  onValueChange={setView}
  options={[
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
  ]}
/>`,
      },
      h('Examples', 'Örnekler'),
      { type: 'demo', id: 'glass-tabs-icons', title: t('With icons', 'İkonlarla') },
      { type: 'demo', id: 'glass-tabs-vertical', title: t('Vertical', 'Dikey') },
      {
        type: 'p',
        text: t(
          '`orientation="vertical"` stacks the segments and turns the lens to drag up and down (`ArrowUp` / `ArrowDown` move between them). `GlassLens` also follows `aria-orientation="vertical"` or a vertical column of options on its own.',
          '`orientation="vertical"` bölümleri üst üste dizer ve merceği yukarı aşağı sürüklenecek biçimde döndürür (`ArrowUp` / `ArrowDown` aralarında gezer). `GlassLens` kendi başına `aria-orientation="vertical"` ya da dikey dizilmiş seçenekleri de izler.',
        ),
      },
      {
        type: 'p',
        text: t(
          'When the selection changes, the highlight leaves its option, becomes clear glass that bends the labels it passes, and settles as a flat pill again. Press and hold, and the glass opens where the press lands: on the selected option the lens opens in place; on another, glass grows out of the press while the highlight fades, and settles there when you let go. Drag it and release to choose.',
          'Seçim değişince vurgu seçeneğinden ayrılır, geçtiği etiketleri büken berrak bir cama dönüşür ve yine düz bir hap olarak oturur. Basılı tutunca cam bastığın yerde açılır: seçili seçenekte mercek yerinde açılır; başka bir seçenekte cam bastığın noktadan büyürken vurgu solar, bırakınca cam oraya oturur. Sürükleyip bırakarak da seçersin.',
        ),
      },
      h('Your own markup', 'Kendi işaretlemen'),
      {
        type: 'p',
        text: t(
          'Already have tabs (Radix Tabs, your own radio group)? Put the lens on them with `GlassLens`, which ships with GlassTabs:',
          'Zaten sekmelerin mi var (Radix Tabs, kendi radyo grubun)? Merceği GlassTabs ile birlikte gelen `GlassLens` ile onlara koy:',
        ),
      },
      {
        type: 'list',
        items: [
          t('The container is `relative isolate` and `<GlassLens value={value} />` is its first child.', 'Kap `relative isolate` olur ve `<GlassLens value={value} />` ilk çocuğudur.'),
          t('Options carry `role="radio"` or `role="tab"` (Radix Tabs works as is)', 'Seçenekler `role="radio"` ya da `role="tab"` taşır (Radix Tabs olduğu gibi çalışır)'),
          t(
            'The selected option contains the resting highlight, marked `data-glass-highlight`. Its background colour is the lens colour and its corners are the lens corners: `rounded-full` travels as a pill, `rounded-lg` as a rounded rectangle.',
            'Seçili seçenek, `data-glass-highlight` ile işaretli duran vurguyu içerir. Arka plan rengi merceğin rengi, köşeleri merceğin köşeleridir: `rounded-full` hap olarak, `rounded-lg` köşeleri yuvarlatılmış dikdörtgen olarak kayar.',
          ),
          t('Hide the highlight while the lens moves: `[[data-glass-moving]_&]:opacity-0`.', 'Mercek hareket ederken vurguyu gizle: `[[data-glass-moving]_&]:opacity-0`.'),
          t(
            'Under the lens a label reads in the selected colour, cut to the shape of the glass; give the selected label its unselected colour while the lens is away from it with `[[data-glass-traveling]_&]:…`, and leave colour transitions off the labels.',
            'Merceğin altındaki etiket, camın biçimine kesilmiş olarak seçili renkte okunur; mercek ondan uzaktayken seçili etikete `[[data-glass-traveling]_&]:…` ile seçili olmayan rengini ver, etiketlere renk geçişi koyma.',
          ),
        ],
      },
      h('API reference', 'API referansı'),
      {
        type: 'props',
        rows: [
          { name: 'options', type: '{ value, label, icon?, aria-label? }[]', description: t('The segments.', 'Bölümler.') },
          { name: 'value', type: 'string | null', description: t('Selected value (controlled).', 'Seçili değer (kontrollü).') },
          { name: 'onValueChange', type: '(value) => void', description: t('Called with the new value.', 'Yeni değerle çağrılır.') },
          { name: 'aria-label', type: 'string', description: t('Required: names the group for screen readers.', 'Zorunlu: grubu ekran okuyuculara adlandırır.') },
          { name: 'name', type: 'string', description: t('Submits the selected value under this name with the form around it.', 'Seçili değeri, çevresindeki formla bu adla gönderir.') },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: t('Segment height 28, 32 or 40 px.', 'Bölüm yüksekliği 28, 32 ya da 40 px.') },
          { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: t('Side by side or stacked.', 'Yan yana ya da üst üste.') },
          { name: 'highlightClassName', type: 'string', default: "'bg-white dark:bg-neutral-700'", description: t('Classes of the resting pill; its background is the lens colour.', 'Duran hapın sınıfları; arka planı merceğin rengidir.') },
          { name: 'GlassLens value', type: 'string | number | null', description: t('Your own markup: the selected value; any change moves the lens.', 'Kendi işaretlemen: seçili değer; her değişiklik merceği taşır.') },
          { name: 'GlassLens orientation', type: "'horizontal' | 'vertical'", description: t("Drag axis. Omit to follow `aria-orientation` or the options' layout.", 'Sürükleme ekseni. Verilmezse `aria-orientation` ya da seçeneklerin düzenini izler.') },
          { name: 'GlassLens disabled', type: 'boolean', default: 'false', description: t('No lens; the highlight simply jumps.', 'Mercek yok; vurgu doğrudan yer değiştirir.') },
        ],
      },
      h('Accessibility', 'Erişilebilirlik'),
      {
        type: 'list',
        items: [
          t('Radiogroup pattern: one tab stop, arrow keys move the selection.', 'Radiogroup kalıbı: tek sekme durağı, ok tuşları seçimi taşır.'),
          t('Icon-only options take an `aria-label` each.', 'Yalnız ikonlu seçenekler kendi `aria-label`\'ını alır.'),
          t('With reduced motion the pill simply jumps.', 'Hareketi azalt açıksa hap doğrudan yer değiştirir.'),
        ],
      },
    ],
  }
