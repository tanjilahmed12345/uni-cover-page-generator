import type { FontPair } from '../types';

/**
 * Creative pack font pairings. Ids MUST start with "creative-". Families shared with other packs
 * (Bebas Neue, Inter, IBM Plex Sans) are merged automatically.
 */
const serif = (name: string) => `'${name}', Georgia, 'Times New Roman', serif`;
const sans = (name: string) => `'${name}', 'Helvetica Neue', Arial, sans-serif`;
const mono = (name: string) => `'${name}', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace`;

export const creativePairs: FontPair[] = [
  { id: 'creative-bebas-karla', name: 'Bebas Neue + Karla', heading: sans('Bebas Neue'), body: sans('Karla') },
  { id: 'creative-syne-inter', name: 'Syne + Inter', heading: sans('Syne'), body: sans('Inter') },
  {
    id: 'creative-mono-plex',
    name: 'JetBrains Mono + IBM Plex Sans',
    heading: mono('JetBrains Mono'),
    body: sans('IBM Plex Sans'),
    accent: mono('JetBrains Mono'),
  },
  { id: 'creative-fraunces-karla', name: 'Fraunces + Karla', heading: serif('Fraunces'), body: sans('Karla') },
];

// Only the weights used by the creative layouts (headings 700/800, labels 600, body 400/600/700).
export const googleFamilies = [
  'Bebas Neue',
  'Karla:wght@400;700',
  'Syne:wght@600;700;800',
  'Inter:wght@400;600;700',
  'JetBrains Mono:wght@400;700',
  'IBM Plex Sans:wght@400;600',
  'Fraunces:ital,wght@0,400;0,600;0,700;1,400',
];
