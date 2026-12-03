import type { FontPair } from '../types';

/** Elegant pack font pairs (ids prefixed 'elegant-'). */
const serif = (name: string) => `'${name}', Georgia, 'Times New Roman', serif`;
const sans = (name: string) => `'${name}', 'Helvetica Neue', Arial, sans-serif`;
const script = "'Great Vibes', cursive";

export const elegantPairs: FontPair[] = [
  { id: 'elegant-bodoni-lato', name: 'Bodoni Moda + Lato', heading: serif('Bodoni Moda'), body: sans('Lato'), accent: script },
  { id: 'elegant-italiana-lora', name: 'Italiana + Lora', heading: serif('Italiana'), body: serif('Lora'), accent: script },
  { id: 'elegant-marcellus-garamond', name: 'Marcellus + EB Garamond', heading: serif('Marcellus'), body: serif('EB Garamond'), accent: script },
];

/**
 * Google Fonts families these pairs need. Lato, Lora, EB Garamond and Great Vibes are shared with
 * other packs and merged; Bodoni Moda, Italiana and Marcellus are new.
 */
export const googleFamilies: string[] = [
  'Bodoni Moda:ital,wght@0,400;0,500;0,600;0,700;1,400',
  'Italiana:wght@400',
  'Marcellus:wght@400',
  'Lato:wght@400;700',
  'Lora:ital,wght@0,400;0,600;1,400',
  'EB Garamond:ital,wght@0,400;0,500;0,700;1,400',
  'Great Vibes',
];
