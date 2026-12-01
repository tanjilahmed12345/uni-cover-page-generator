import type { FontPair } from '../types';

/**
 * Academic pack font pairings. Ids MUST start with "academic-".
 * Families are requested with only the weights the academic layouts use; families shared with other
 * packs are merged automatically.
 *
 * Both pairs are Bangla-safe: the Latin family comes first and the Bengali families follow, so
 * English text uses the Latin face while any Bangla the user types falls back to Noto Serif Bengali /
 * Hind Siliguri (both requested by the core pairs). `accent` of `academic-plex` is Bangla-first, for
 * university names.
 */
export const academicPairs: FontPair[] = [
  {
    id: 'academic-plex',
    name: 'IBM Plex Serif + IBM Plex Sans',
    heading: "'IBM Plex Serif', 'Noto Serif Bengali', Georgia, 'Times New Roman', serif",
    body: "'IBM Plex Sans', 'Hind Siliguri', 'Helvetica Neue', Arial, sans-serif",
    accent: "'Noto Serif Bengali', 'IBM Plex Serif', Georgia, serif",
  },
  {
    id: 'academic-literata-source',
    name: 'Literata + Source Sans 3',
    heading: "'Literata', 'Noto Serif Bengali', Georgia, 'Times New Roman', serif",
    body: "'Source Sans 3', 'Hind Siliguri', 'Helvetica Neue', Arial, sans-serif",
  },
];

export const googleFamilies: string[] = [
  'IBM Plex Serif:ital,wght@0,400;0,600;1,400',
  'Literata:ital,wght@0,400;0,600;0,700;1,400',
];
