// Guards the rule this port lives by: the upstream engine and shader files are used byte-for-byte.
// engine-files.json records each file's sha256 at the last upstream sync. CI fails if any differs,
// i.e. if someone edited an engine file in this fork. The upstream-sync workflow refreshes the
// hashes (`--update`) in the same PR that brings in upstream's new engine code.
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const repo = resolve(here, '../../..')
const manifestPath = resolve(here, '../engine-files.json')
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
const hash = (p) => createHash('sha256').update(readFileSync(resolve(repo, p))).digest('hex')

if (process.argv.includes('--update')) {
  for (const f of manifest.files) f.sha256 = hash(f.path)
  manifest.upstreamCommit = process.argv[process.argv.indexOf('--update') + 1] || manifest.upstreamCommit
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
  console.log(`engine-files.json updated (${manifest.files.length} files)`)
} else {
  const bad = manifest.files.filter((f) => hash(f.path) !== f.sha256)
  if (bad.length) {
    console.error('Upstream engine files differ from engine-files.json:\n' + bad.map((f) => `  ${f.path}`).join('\n'))
    console.error('Engine files must stay byte-for-byte upstream. Revert the edit, or (in an upstream sync PR) run `node vue/scripts/check-engine.mjs --update <upstream-sha>`.')
    process.exit(1)
  }
  console.log(`engine files byte-for-byte upstream (${manifest.files.length} files, upstream ${manifest.upstreamCommit.slice(0, 7)})`)
}
