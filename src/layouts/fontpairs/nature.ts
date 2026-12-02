import type { FontPair } from '../types';

/** Nature pack font pairs (ids prefixed 'nature-'). */
const serif = (name: string) => `'${name}', Georgia, 'Times New Roman', serif`;
const sans = (name: string) => `'${name}', 'Helvetica Neue', Arial, sans-serif`;

export const naturePairs: FontPair[] = [
  { id: 'nature-alegreya', name: 'Alegreya + Alegreya Sans', heading: serif('Alegreya'), body: sans('Alegreya Sans') },
  { id: 'nature-quicksand-lora', name: 'Quicksand + Lora', heading: sans('Quicksand'), body: serif('Lora') },
  { id: 'nature-fraunces-nunito', name: 'Fraunces + Nunito', heading: serif('Fraunces'), body: sans('Nunito') },
];

/** Google Fonts families these pairs need. Families shared with other packs (Fraunces, Lora, Nunito) are merged. */
export const googleFamilies: string[] = [
  'Alegreya:ital,wght@0,400;0,700;0,800;1,400',
  'Alegreya Sans:wght@400;600;700',
  'Quicksand:wght@500;700',
  'Fraunces:ital,wght@0,400;0,600;0,700;1,400',
  'Lora:ital,wght@0,400;0,600;0,700;1,400',
  'Nunito:wght@400;600;700',
];
