import type { FontPair } from '../types';

/**
 * Modern pack font pairings. Ids MUST start with "modern-".
 * Headings are only ever used at 700/800 and body text at 400-700, so only those weights are requested.
 */
const sans = (name: string) => `'${name}', 'Helvetica Neue', Arial, sans-serif`;

export const modernPairs: FontPair[] = [
  { id: 'modern-sora-manrope', name: 'Sora + Manrope', heading: sans('Sora'), body: sans('Manrope') },
  { id: 'modern-jakarta', name: 'Plus Jakarta Sans', heading: sans('Plus Jakarta Sans'), body: sans('Plus Jakarta Sans') },
  { id: 'modern-archivo-manrope', name: 'Archivo + Manrope', heading: sans('Archivo'), body: sans('Manrope') },
  { id: 'modern-urbanist-jakarta', name: 'Urbanist + Plus Jakarta Sans', heading: sans('Urbanist'), body: sans('Plus Jakarta Sans') },
];

export const googleFamilies: string[] = [
  'Sora:wght@700;800',
  'Manrope:wght@400;500;600;700',
  'Plus Jakarta Sans:wght@400;500;600;700;800',
  'Archivo:wght@700;800',
  'Urbanist:wght@700;800',
];
