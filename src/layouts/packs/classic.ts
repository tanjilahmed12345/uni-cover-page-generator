import type { CoverLayout } from '../types';
import { Centered } from '../classic/Centered';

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
];
