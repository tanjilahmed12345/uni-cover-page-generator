import type { FontPair } from '../types';

/** Playful pack font pairs (ids prefixed 'playful-'). Handwriting for headings and labels only; clean body faces. */
const hand = (name: string) => `'${name}', 'Comic Sans MS', 'Segoe Print', cursive`;
const sans = (name: string) => `'${name}', 'Helvetica Neue', Arial, sans-serif`;

export const playfulPairs: FontPair[] = [
  { id: 'playful-patrick-nunito', name: 'Patrick Hand + Nunito', heading: hand('Patrick Hand'), body: sans('Nunito') },
  { id: 'playful-caveat-nunito', name: 'Caveat + Nunito', heading: hand('Caveat'), body: sans('Nunito') },
  { id: 'playful-kalam-quicksand', name: 'Kalam + Quicksand', heading: hand('Kalam'), body: sans('Quicksand') },
  { id: 'playful-fredoka-nunito', name: 'Fredoka + Nunito', heading: sans('Fredoka'), body: sans('Nunito') },
];

/** Google Fonts families these pairs need (Nunito and Quicksand are shared with other packs and merged). */
export const googleFamilies: string[] = [
  'Patrick Hand:wght@400',
  'Caveat:wght@500;700',
  'Kalam:wght@400;700',
  'Fredoka:wght@500;600;700',
  'Nunito:wght@400;600;700',
  'Quicksand:wght@500;700',
];
