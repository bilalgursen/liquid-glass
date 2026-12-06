// After `vite build` and `vue-tsc`: writes dist/style.css (the components' utilities + upstream
// GLASS_CSS, so SSR pages are styled before any script runs) and the dist/index.d.ts entry.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const tmp = resolve(dist, 'utilities.css')
const cli = resolve(root, 'node_modules/.bin/tailwindcss')
const bin = existsSync(cli) ? cli : resolve(root, '../node_modules/.bin/tailwindcss')
execFileSync(bin, ['-i', resolve(root, 'src/styles/tailwind.css'), '-o', tmp, '--minify'], { stdio: 'inherit' })

const core = readFileSync(resolve(root, 'src/core/glass-layer-core.generated.ts'), 'utf8')
const tempo = readFileSync(resolve(root, '../../src/components/liquid-glass/engine.ts'), 'utf8')
// GLASS_CSS starts with ${TEMPO_CSS}: read both from source rather than importing browser code in Node.
const pick = (src, name) => {
  const m = new RegExp(`export const ${name} = \`([\\s\\S]*?)\``).exec(src)
  if (!m) throw new Error(`${name} not found`)
  return m[1]
}
const glass = pick(core, 'GLASS_CSS').replace('${TEMPO_CSS}', pick(tempo, 'TEMPO_CSS'))
if (glass.includes('${')) throw new Error('GLASS_CSS has an unresolved interpolation')
const popupSrc = readFileSync(resolve(root, 'src/core/glass-popup-core.generated.ts'), 'utf8')
const ride = ["--glass-ride-x", "--glass-ride-y", "--glass-zoom", "--glass-clip", "--glass-soft", "--glass-list-lit"]
  .map((name) => `@property ${name}{syntax:'*';inherits:false}`)
  .join('\n')
const popupLit = /const CSS = `([\s\S]*?)`\n/.exec(popupSrc)
if (!popupLit) throw new Error('POPUP CSS not found')
const letter = { duration: 0.4, gap: 0.01, blur: 10 }
let popup = popupLit[1].replace('${TEMPO_CSS}', pick(tempo, 'TEMPO_CSS'))
popup = popup.replace(/\$\{\[\.\.\.RIDE[\s\S]*?join\('(?:\\n|\n)'\)\}/, ride)
popup = popup.replaceAll('${LETTER.duration}', String(letter.duration))
popup = popup.replaceAll('${LETTER.gap}', String(letter.gap))
popup = popup.replaceAll('${LETTER.blur}', String(letter.blur))
if (popup.includes('${')) throw new Error(`POPUP_CSS has an unresolved interpolation: ${popup.slice(popup.indexOf('${'), popup.indexOf('${') + 80)}`)
const css = `/* @unkn0wn1/liquid-glass-vue — Liquid Glass UI by Bilal Abdullah Gürşen, MIT. */\n:root{--liquid-glass-css:1}\n${glass}\n${popup}\n${readFileSync(tmp, 'utf8')}`
writeFileSync(resolve(dist, 'style.css'), css)
execFileSync('rm', ['-f', tmp])
writeFileSync(resolve(dist, 'index.d.ts'), "export * from './types/packages/vue/src/index'\nexport { default } from './types/packages/vue/src/index'\n")
console.log(`dist/style.css ${(css.length / 1024).toFixed(1)} kB`)
