import type { FontPair } from '../types';

/** Tech pack font pairs (ids prefixed 'tech-'). */
const sans = (name: string) => `'${name}', 'Helvetica Neue', Arial, sans-serif`;
const mono = (name: string) => `'${name}', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace`;

export const techPairs: FontPair[] = [
  { id: 'tech-jetbrains-plex', name: 'JetBrains Mono + IBM Plex Sans', heading: mono('JetBrains Mono'), body: sans('IBM Plex Sans') },
  { id: 'tech-chakra-plex', name: 'Chakra Petch + IBM Plex Sans', heading: sans('Chakra Petch'), body: sans('IBM Plex Sans') },
  { id: 'tech-spacemono', name: 'Space Mono', heading: mono('Space Mono'), body: mono('Space Mono') },
  { id: 'tech-chakra-inter', name: 'Chakra Petch + Inter', heading: sans('Chakra Petch'), body: sans('Inter') },
  { id: 'tech-silkscreen-mono', name: 'Silkscreen + Space Mono', heading: mono('Silkscreen'), body: mono('Space Mono') },
];

/** Google Fonts families these pairs need. JetBrains Mono, IBM Plex Sans and Inter are merged with other packs. */
export const googleFamilies: string[] = [
  'JetBrains Mono:wght@400;700',
  'IBM Plex Sans:wght@400;600',
  'Inter:wght@400;600;700',
  'Chakra Petch:wght@500;600;700',
  'Space Mono:wght@400;700',
  'Silkscreen:wght@400;700',
];
