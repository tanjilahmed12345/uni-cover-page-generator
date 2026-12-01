import type { FontPair } from '../types';

/**
 * Classic pack font pairings. Ids MUST start with "classic-". Every family used here is listed in
 * `googleFamilies` (families shared with other packs, such as EB Garamond and Great Vibes, are merged).
 */
const serif = (name: string) => `'${name}', Georgia, 'Times New Roman', serif`;

export const classicPairs: FontPair[] = [
  {
    id: 'classic-cormorant-sc',
    name: 'Cormorant SC + EB Garamond + Great Vibes',
    heading: serif('Cormorant SC'),
    body: serif('EB Garamond'),
    accent: "'Great Vibes', cursive",
  },
  {
    id: 'classic-garamond',
    name: 'EB Garamond (all serif)',
    heading: serif('EB Garamond'),
    body: serif('EB Garamond'),
  },
  {
    id: 'classic-fell-english',
    name: 'IM Fell English (old-style)',
    heading: serif('IM Fell English'),
    body: serif('IM Fell English'),
  },
  {
    id: 'classic-unifraktur',
    name: 'UnifrakturCook + EB Garamond',
    heading: serif('UnifrakturCook'),
    body: serif('EB Garamond'),
  },
];

// Only the weights the classic layouts use.
export const googleFamilies: string[] = [
  'Cormorant SC:wght@500;700',
  'IM Fell English:ital,wght@0,400;1,400',
  'UnifrakturCook:wght@700',
  'EB Garamond:ital,wght@0,400;0,500;0,700;1,400',
  'Great Vibes',
];
