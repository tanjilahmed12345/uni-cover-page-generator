import type { FontPair } from '../types';

/** Heritage pack font pairs (ids prefixed 'heritage-'). */
const serif = (name: string) => `'${name}', Georgia, 'Times New Roman', serif`;
const sans = (name: string) => `'${name}', 'Helvetica Neue', Arial, sans-serif`;

export const heritagePairs: FontPair[] = [
  { id: 'heritage-vollkorn-lato', name: 'Vollkorn + Lato', heading: serif('Vollkorn'), body: sans('Lato') },
  { id: 'heritage-marcellus-alegreya', name: 'Marcellus + Alegreya Sans', heading: serif('Marcellus'), body: sans('Alegreya Sans') },
  { id: 'heritage-rozha-karla', name: 'Rozha One + Karla', heading: serif('Rozha One'), body: sans('Karla') },
  { id: 'heritage-yatra-source', name: 'Yatra One + Source Sans 3', heading: serif('Yatra One'), body: sans('Source Sans 3') },
];

/** Google Fonts families these pairs need. Lato, Alegreya Sans, Karla and Source Sans 3 are shared with other packs and merged. */
export const googleFamilies: string[] = [
  'Vollkorn:ital,wght@0,400;0,600;0,700;1,400',
  'Marcellus:wght@400',
  'Rozha One:wght@400',
  'Yatra One:wght@400',
  'Lato:wght@400;700',
  'Alegreya Sans:wght@400;600;700',
  'Karla:wght@400;600;700',
  'Source Sans 3:wght@400;600',
];
