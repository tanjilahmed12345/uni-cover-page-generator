import type { FontPair } from '../types';

/** Retro pack font pairs (ids prefixed 'retro-'). */
const serif = (name: string) => `'${name}', Georgia, 'Times New Roman', serif`;
const sans = (name: string) => `'${name}', 'Helvetica Neue', Arial, sans-serif`;
const mono = (name: string) => `'${name}', 'Courier New', Courier, monospace`;

export const retroPairs: FontPair[] = [
  { id: 'retro-shrikhand-karla', name: 'Shrikhand + Karla', heading: serif('Shrikhand'), body: sans('Karla') },
  { id: 'retro-courier', name: 'Courier Prime', heading: mono('Courier Prime'), body: mono('Courier Prime') },
  { id: 'retro-typewriter', name: 'Special Elite + Courier Prime', heading: mono('Special Elite'), body: mono('Courier Prime') },
  { id: 'retro-fraunces-karla', name: 'Fraunces + Karla', heading: serif('Fraunces'), body: sans('Karla') },
  { id: 'retro-barlow-courier', name: 'Barlow Condensed + Courier Prime', heading: sans('Barlow Condensed'), body: mono('Courier Prime') },
  { id: 'retro-swiss', name: 'Archivo + Inter', heading: sans('Archivo'), body: sans('Inter') },
];

/** Google Fonts families these pairs need. Fraunces, Karla, Archivo and Inter are shared with other packs and merge. */
export const googleFamilies: string[] = [
  'Shrikhand:wght@400',
  'Special Elite:wght@400',
  'Courier Prime:ital,wght@0,400;0,700;1,400',
  'Barlow Condensed:wght@500;600;700',
  'Fraunces:ital,wght@0,400;0,600;0,700;1,400',
  'Karla:wght@400;600;700',
  'Archivo:wght@400;600;700;800',
  'Inter:wght@400;600;700',
];
