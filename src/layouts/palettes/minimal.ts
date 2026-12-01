import type { Palette } from '../types';

/**
 * Minimal pack palettes. Ids MUST start with "minimal-" (e.g. "minimal-sunrise").
 * Every palette needs ink/paper, muted/paper, primary/paper and onPrimary/primary >= 4.5:1.
 */
export const minimalPalettes: Palette[] = [
  {
    id: 'minimal-paper-graphite',
    name: 'Paper White & Graphite',
    primary: '#22262b',
    secondary: '#4b5159',
    accent: '#a7acb2',
    ink: '#1b1e22',
    muted: '#5a6068',
    paper: '#fdfdfc',
    paperAlt: '#eeeeec',
    onPrimary: '#fdfdfc',
    isDark: false,
  },
  {
    id: 'minimal-warm-rust',
    name: 'Warm Grey & Rust',
    primary: '#8a3a1c',
    secondary: '#5e554d',
    accent: '#b8572e',
    ink: '#2a2521',
    muted: '#675e55',
    paper: '#f5f1eb',
    paperAlt: '#e7e0d6',
    onPrimary: '#fbf8f3',
    isDark: false,
  },
];
