import type { FontPair } from './types';

/**
 * Font pairings. Every family named here must be loaded by the single Google Fonts <link> in
 * index.html (fonts.test.ts checks this). If you add a family, add it to that URL with only the
 * weights you use.
 */
const serif = (name: string) => `'${name}', Georgia, 'Times New Roman', serif`;
const sans = (name: string) => `'${name}', 'Helvetica Neue', Arial, sans-serif`;

export const fontPairs: FontPair[] = [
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

export const DEFAULT_FONT_PAIR_ID = 'playfair-source';

export function getFontPair(id: string | null | undefined): FontPair | undefined {
  return fontPairs.find((f) => f.id === id);
}

/** First family name in a CSS font-family string, unquoted. */
export function primaryFamily(cssFamily: string): string {
  return cssFamily.split(',')[0].trim().replace(/^['"]|['"]$/g, '');
}
