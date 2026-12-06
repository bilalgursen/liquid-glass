// Re-export the page sweep from the upstream engine file, used byte-for-byte.
// GlassActionButton already calls sweepPage; this makes the same API available to Vue apps.
export {
  SWEEP,
  SWEEP_CSS,
  pullPage,
  sweepFrom,
  sweepPage,
  warmSweep,
  type SweepFrom,
  type SweepLook,
  type SweepOptions,
  type SweepWave,
} from '../../../src/components/liquid-glass/glass-sweep'
