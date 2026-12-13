// Barrel entry point for documentation data (pages, registry, releases).
// Plain data, no React: the site renders it (EN + TR), and the build turns it into
// llms.txt, llms-full.txt, per-page Markdown, the shadcn registry and the agent skill
// reference (scripts/ai-files.ts). Live examples are files in ./demos.
export { CHANGE_KINDS, FRAMEWORKS, GROUPS, type Block, type Change, type ChangeKind, type DocGroup, type DocPage, type PropRow, type RegistryItem, type Release } from './types.ts'
export { REGISTRY } from './registry.ts'
export { CATALOG, PAGES, SOON, pageBySlug } from './pages/index.ts'
export { FEATURED, LATEST, RELEASES, VERSION, badgeOf, minorOf, newsOf } from './releases/index.ts'
