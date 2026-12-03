import type { FontPair } from '../types';

/** Science pack font pairs (ids prefixed 'science-'). */
const serif = (name: string) => `'${name}', 'Noto Serif Bengali', Georgia, 'Times New Roman', serif`;
const sans = (name: string) => `'${name}', 'Hind Siliguri', 'Helvetica Neue', Arial, sans-serif`;

export const sciencePairs: FontPair[] = [
  { id: 'science-barlow-plex', name: 'Barlow + IBM Plex Sans', heading: sans('Barlow'), body: sans('IBM Plex Sans') },
  { id: 'science-spectral-barlow', name: 'Spectral + Barlow', heading: serif('Spectral'), body: sans('Barlow') },
  { id: 'science-plexserif-grotesk', name: 'IBM Plex Serif + Space Grotesk', heading: serif('IBM Plex Serif'), body: sans('Space Grotesk') },
];

/** Google Fonts families these pairs need. Families shared with other packs (IBM Plex, Space Grotesk) are merged. */
export const googleFamilies: string[] = [
  'Barlow:wght@400;500;600;700',
  'Spectral:ital,wght@0,400;0,600;0,700;1,400',
  'IBM Plex Sans:wght@400;600',
  'IBM Plex Serif:ital,wght@0,400;0,600;0,700;1,400',
  'Space Grotesk:wght@500;700',
];
