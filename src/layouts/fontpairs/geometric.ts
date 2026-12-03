import type { FontPair } from '../types';

/** Geometric pack font pairs (ids prefixed 'geometric-'). */
const serif = (name: string) => `'${name}', Georgia, 'Times New Roman', serif`;
const sans = (name: string) => `'${name}', 'Helvetica Neue', Arial, sans-serif`;

export const geometricPairs: FontPair[] = [
  { id: 'geometric-jost-karla', name: 'Jost + Karla', heading: sans('Jost'), body: sans('Karla') },
  { id: 'geometric-lexend-inter', name: 'Lexend + Inter', heading: sans('Lexend'), body: sans('Inter') },
  { id: 'geometric-fraunces-karla', name: 'Fraunces + Karla', heading: serif('Fraunces'), body: sans('Karla') },
];

/** Google Fonts families these pairs need. Jost and Lexend are new; Fraunces, Karla and Inter merge with other packs. */
export const googleFamilies: string[] = [
  'Jost:wght@400;500;600;700;800',
  'Lexend:wght@400;500;600;700',
  'Fraunces:ital,wght@0,400;0,600;0,700;1,400',
  'Karla:wght@400;600;700',
  'Inter:wght@400;500;600;700',
];
