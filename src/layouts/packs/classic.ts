import type { CoverLayout } from '../types';
import { Centered } from '../classic/Centered';
import { DoubleFrame } from '../classic/DoubleFrame';
import { CrestSeal } from '../classic/CrestSeal';
import { Oxford } from '../classic/Oxford';
import { Diploma } from '../classic/Diploma';
import { Thesis } from '../classic/Thesis';
import { Manuscript } from '../classic/Manuscript';
import { Laurel } from '../classic/Laurel';
import { Letterhead } from '../classic/Letterhead';
import { GothicHall } from '../classic/GothicHall';
import { RoyalBand } from '../classic/RoyalBand';

/** Classic pack. Add layouts here (and their components under src/layouts/classic/). */
export const classicLayouts: CoverLayout[] = [
  {
    id: 'classic-centered',
    name: 'Classic Centered',
    category: 'Classic',
    description: 'Ruled university header, centred title and a boxed submission block.',
    tags: ['centered', 'formal', 'serif', 'ruled', 'traditional'],
    defaultPaletteId: 'academic-navy-gold',
    defaultFontPairId: 'playfair-source',
    Component: Centered,
  },
  {
    id: 'classic-double-frame',
    name: 'Double-Rule Frame',
    category: 'Classic',
    description: 'Notched double border with corner flourishes, a small-caps university name and a centred title.',
    tags: ['frame', 'border', 'double-rule', 'small-caps', 'centered', 'formal', 'ornament'],
    defaultPaletteId: 'classic-burgundy-gold',
    defaultFontPairId: 'classic-cormorant-sc',
    Component: DoubleFrame,
  },
  {
    id: 'classic-crest-seal',
    name: 'Crest Seal',
    category: 'Classic',
    description: 'A large medallion seal around the logo with the project title on a ribbon banner.',
    tags: ['seal', 'medallion', 'ribbon', 'banner', 'centered', 'crest', 'formal'],
    defaultPaletteId: 'classic-royal-silver',
    defaultFontPairId: 'playfair-source',
    Component: CrestSeal,
  },
  {
    id: 'classic-oxford',
    name: 'Oxford',
    category: 'Classic',
    description: 'Left-aligned serif beside a tall vertical rule, logo top right and a ruled submission table.',
    tags: ['left-aligned', 'serif', 'table', 'rule', 'oxford', 'traditional'],
    defaultPaletteId: 'oxford-blue',
    defaultFontPairId: 'classic-cormorant-sc',
    Component: Oxford,
  },
  {
    id: 'classic-diploma',
    name: 'Diploma',
    category: 'Classic',
    description: 'Certificate-style lattice border, a script document type and a rosette between the signatures.',
    tags: ['diploma', 'certificate', 'border', 'script', 'ornate', 'centered', 'formal'],
    defaultPaletteId: 'classic-burgundy-gold',
    defaultFontPairId: 'classic-cormorant-sc',
    Component: Diploma,
  },
  {
    id: 'classic-thesis',
    name: 'Thesis Title Page',
    category: 'Classic',
    description: 'Strict thesis format: title in the upper third, a fulfilment statement, logo mid-page, names at the foot.',
    tags: ['thesis', 'dissertation', 'strict', 'formal', 'centered', 'statement'],
    defaultPaletteId: 'classic-ivory-ink',
    defaultFontPairId: 'classic-garamond',
    Component: Thesis,
  },
  {
    id: 'classic-manuscript',
    name: 'Manuscript',
    category: 'Classic',
    description: 'Cream paper feel with a drop cap on the title, a ruled running header and footer, old-style numerals.',
    tags: ['manuscript', 'drop-cap', 'cream', 'vintage', 'old-style', 'book'],
    defaultPaletteId: 'classic-ivory-ink',
    defaultFontPairId: 'classic-fell-english',
    Component: Manuscript,
  },
  {
    id: 'classic-laurel',
    name: 'Laurel',
    category: 'Classic',
    description: 'Laurel branches flank the logo, with an ornament divider and a symmetric submitted by / to block.',
    tags: ['laurel', 'wreath', 'symmetric', 'centered', 'ornament', 'formal', 'divider'],
    defaultPaletteId: 'classic-hunter-cream',
    defaultFontPairId: 'playfair-source',
    Component: Laurel,
  },
  {
    id: 'classic-letterhead',
    name: 'Letterhead',
    category: 'Classic',
    description: 'University letterhead strip, a letter-style body and signature lines for the submission block.',
    tags: ['letterhead', 'letter', 'signature', 'left-aligned', 'official', 'memo'],
    defaultPaletteId: 'classic-royal-silver',
    defaultFontPairId: 'classic-garamond',
    Component: Letterhead,
  },
  {
    id: 'classic-gothic-hall',
    name: 'Gothic Hall',
    category: 'Classic',
    description: 'A pointed-arch window frames the logo and university name, in blackletter display type.',
    tags: ['gothic', 'arch', 'blackletter', 'medieval', 'cathedral', 'centered', 'ornate'],
    defaultPaletteId: 'classic-midnight-gilt',
    defaultFontPairId: 'classic-unifraktur',
    supportsDark: true,
    Component: GothicHall,
  },
  {
    id: 'classic-royal-band',
    name: 'Royal Band',
    category: 'Classic',
    description: 'A broad full-width colour band across the middle carries the title, with the logo above and details below.',
    tags: ['band', 'bold', 'colour-block', 'centered', 'title-band', 'formal'],
    defaultPaletteId: 'classic-burgundy-gold',
    defaultFontPairId: 'playfair-source',
    Component: RoyalBand,
  },
];
