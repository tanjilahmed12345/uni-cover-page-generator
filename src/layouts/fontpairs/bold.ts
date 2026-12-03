import type { FontPair } from '../types';

/** Bold pack font pairs (ids prefixed 'bold-'). */
const sans = (name: string) => `'${name}', 'Helvetica Neue', Arial, sans-serif`;

export const boldPairs: FontPair[] = [
  { id: 'bold-anton-barlow', name: 'Anton + Barlow', heading: sans('Anton'), body: sans('Barlow') },
  { id: 'bold-archivo-black-barlow', name: 'Archivo Black + Barlow', heading: sans('Archivo Black'), body: sans('Barlow') },
  { id: 'bold-barlow-condensed', name: 'Barlow Condensed + Barlow', heading: sans('Barlow Condensed'), body: sans('Barlow') },
];

/** Google Fonts families these pairs need (4 new families). */
export const googleFamilies: string[] = [
  'Anton:wght@400',
  'Archivo Black:wght@400',
  'Barlow:wght@400;500;600;700',
  'Barlow Condensed:wght@500;600;700;800',
];
