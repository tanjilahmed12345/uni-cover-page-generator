import type { FontPair } from '../types';

/** Corporate pack font pairs (ids prefixed 'corporate-'). */
const serif = (name: string) => `'${name}', Georgia, 'Times New Roman', serif`;
const sans = (name: string) => `'${name}', 'Helvetica Neue', Arial, sans-serif`;

export const corporatePairs: FontPair[] = [
  { id: 'corporate-archivo-source', name: 'Archivo + Source Sans 3', heading: sans('Archivo'), body: sans('Source Sans 3') },
  { id: 'corporate-plex-serif', name: 'IBM Plex Serif + IBM Plex Sans', heading: serif('IBM Plex Serif'), body: sans('IBM Plex Sans') },
  { id: 'corporate-manrope-inter', name: 'Manrope + Inter', heading: sans('Manrope'), body: sans('Inter') },
];

/** Google Fonts families these pairs need. All are shared with other packs and merged automatically. */
export const googleFamilies: string[] = [
  'Archivo:wght@400;600;700;800',
  'Source Sans 3:wght@400;600;700',
  'IBM Plex Serif:ital,wght@0,400;0,600;0,700;1,400',
  'IBM Plex Sans:wght@400;500;600;700',
  'Manrope:wght@500;700;800',
  'Inter:wght@400;600;700',
];
