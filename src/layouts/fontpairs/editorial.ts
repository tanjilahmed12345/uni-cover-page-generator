import type { FontPair } from '../types';

/** Editorial pack font pairs (ids prefixed 'editorial-'). */
const serif = (name: string) => `'${name}', Georgia, 'Times New Roman', serif`;
const sans = (name: string) => `'${name}', 'Helvetica Neue', Arial, sans-serif`;

export const editorialPairs: FontPair[] = [
  { id: 'editorial-bodoni-archivo', name: 'Bodoni Moda + Archivo', heading: serif('Bodoni Moda'), body: sans('Archivo') },
  { id: 'editorial-newsreader-archivo', name: 'Newsreader + Archivo', heading: serif('Newsreader'), body: sans('Archivo') },
  { id: 'editorial-archivo-newsreader', name: 'Archivo + Newsreader', heading: sans('Archivo'), body: serif('Newsreader') },
  {
    id: 'editorial-typewriter',
    name: 'Special Elite + Archivo',
    heading: "'Special Elite', 'Courier New', Courier, monospace",
    body: sans('Archivo'),
  },
];

/** Google Fonts families these pairs need (4 new families: Bodoni Moda, Newsreader, Archivo, Special Elite). */
export const googleFamilies: string[] = [
  'Bodoni Moda:ital,wght@0,400;0,600;0,700;0,800;1,400',
  'Newsreader:ital,wght@0,400;0,600;0,700;0,800;1,400',
  'Archivo:wght@400;500;600;700;800',
  'Special Elite',
];
