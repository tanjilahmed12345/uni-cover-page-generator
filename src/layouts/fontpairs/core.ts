import type { FontPair } from '../types';

/**
 * Core font pairings (orchestrator-owned; ids are persisted, do not rename). Every family used
 * here must be listed in `googleFamilies` below.
 */
const serif = (name: string) => `'${name}', Georgia, 'Times New Roman', serif`;
const sans = (name: string) => `'${name}', 'Helvetica Neue', Arial, sans-serif`;

export const corePairs: FontPair[] = [
  {
    id: 'playfair-source',
    name: 'Playfair Display + Source Sans 3',
    heading: serif('Playfair Display'),
    body: sans('Source Sans 3'),
  },
  {
    id: 'cormorant-lato',
    name: 'Cormorant Garamond + Lato',
    heading: serif('Cormorant Garamond'),
    body: sans('Lato'),
    accent: "'Great Vibes', cursive",
  },
  {
    id: 'baskerville-opensans',
    name: 'Libre Baskerville + Open Sans',
    heading: serif('Libre Baskerville'),
    body: sans('Open Sans'),
  },
  {
    id: 'garamond-inter',
    name: 'EB Garamond + Inter',
    heading: serif('EB Garamond'),
    body: sans('Inter'),
  },
  {
    id: 'merriweather-roboto',
    name: 'Merriweather + Roboto',
    heading: serif('Merriweather'),
    body: sans('Roboto'),
  },
  {
    id: 'dmserif-dmsans',
    name: 'DM Serif Display + DM Sans',
    heading: serif('DM Serif Display'),
    body: sans('DM Sans'),
  },
  {
    id: 'montserrat-lora',
    name: 'Montserrat + Lora',
    heading: sans('Montserrat'),
    body: serif('Lora'),
  },
  {
    id: 'poppins-nunito',
    name: 'Poppins + Nunito',
    heading: sans('Poppins'),
    body: sans('Nunito'),
  },
  {
    id: 'raleway-merriweather-sans',
    name: 'Raleway + Merriweather Sans',
    heading: sans('Raleway'),
    body: sans('Merriweather Sans'),
  },
  {
    id: 'cinzel-crimson',
    name: 'Cinzel + Crimson Pro',
    heading: serif('Cinzel'),
    body: serif('Crimson Pro'),
  },
  {
    id: 'spacegrotesk-plex',
    name: 'Space Grotesk + IBM Plex Sans',
    heading: sans('Space Grotesk'),
    body: sans('IBM Plex Sans'),
  },
  {
    id: 'bebas-work',
    name: 'Bebas Neue + Work Sans',
    heading: sans('Bebas Neue'),
    body: sans('Work Sans'),
  },
  {
    id: 'josefin-franklin',
    name: 'Josefin Sans + Libre Franklin',
    heading: sans('Josefin Sans'),
    body: sans('Libre Franklin'),
  },
  {
    id: 'outfit-inter',
    name: 'Outfit + Inter',
    heading: sans('Outfit'),
    body: sans('Inter'),
  },
  {
    id: 'playfair-lora-script',
    name: 'Playfair Display + Lora + Great Vibes',
    heading: serif('Playfair Display'),
    body: serif('Lora'),
    accent: "'Great Vibes', cursive",
  },
  {
    id: 'bangla-serif',
    name: 'Noto Serif Bengali + Hind Siliguri (Bangla)',
    heading: "'Noto Serif Bengali', Georgia, serif",
    body: "'Hind Siliguri', 'Noto Serif Bengali', sans-serif",
  },
  {
    id: 'bangla-sans',
    name: 'Hind Siliguri (Bangla sans)',
    heading: "'Hind Siliguri', 'Noto Serif Bengali', sans-serif",
    body: "'Hind Siliguri', 'Noto Serif Bengali', sans-serif",
  },
];

/** Google Fonts families for the core pairs (name:axes@values). Merged and deduped in ../fonts.ts. */
export const googleFamilies: string[] = [
  'Playfair Display:ital,wght@0,400;0,700;0,900;1,400',
  'Source Sans 3:wght@400;600',
  'Cormorant Garamond:ital,wght@0,500;0,600;0,700;1,500',
  'Lato:wght@400;700',
  'Libre Baskerville:ital,wght@0,400;0,700;1,400',
  'Open Sans:wght@400;600',
  'EB Garamond:ital,wght@0,400;0,500;0,700;1,400',
  'Inter:wght@400;600;700',
  'Merriweather:ital,wght@0,400;0,700;1,400',
  'Roboto:wght@400;500',
  'DM Serif Display',
  'DM Sans:wght@400;500;700',
  'Montserrat:wght@500;700;800',
  'Lora:ital,wght@0,400;0,600;1,400',
  'Poppins:wght@500;600;700',
  'Nunito:wght@400;600',
  'Raleway:wght@500;700',
  'Merriweather Sans:wght@400;600',
  'Cinzel:wght@500;700',
  'Crimson Pro:ital,wght@0,400;0,600;1,400',
  'Space Grotesk:wght@500;700',
  'IBM Plex Sans:wght@400;600',
  'Bebas Neue',
  'Work Sans:wght@400;600',
  'Josefin Sans:wght@400;600;700',
  'Libre Franklin:wght@400;600',
  'Outfit:wght@500;700',
  'Great Vibes',
  'Noto Serif Bengali:wght@400;700',
  'Hind Siliguri:wght@400;500;600;700',
];
