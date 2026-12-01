import type { FontPair } from '../types';

/**
 * Minimal pack font pairings. Ids MUST start with "minimal-".
 * Families are requested with only the weights the minimal layouts use; families shared with other
 * packs are merged automatically. Bengali families (requested by the core pairs) follow the Latin
 * ones so Bangla typed into any field still renders in a matching face.
 */
export const minimalPairs: FontPair[] = [
  {
    id: 'minimal-inter-tight',
    name: 'Inter Tight (Swiss sans)',
    heading: "'Inter Tight', 'Hind Siliguri', 'Helvetica Neue', Arial, sans-serif",
    body: "'Inter Tight', 'Hind Siliguri', 'Helvetica Neue', Arial, sans-serif",
  },
  {
    id: 'minimal-newsreader-inter',
    name: 'Newsreader + Inter',
    heading: "'Newsreader', 'Noto Serif Bengali', Georgia, 'Times New Roman', serif",
    body: "'Inter', 'Hind Siliguri', 'Helvetica Neue', Arial, sans-serif",
  },
];

export const googleFamilies: string[] = ['Inter Tight:wght@400;500;600;700', 'Newsreader:ital,wght@0,300;0,400;1,400'];
