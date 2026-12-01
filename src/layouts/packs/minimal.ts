import type { CoverLayout } from '../types';
import { LeftAligned } from '../minimal/LeftAligned';

/** Minimal pack. Add layouts here (and their components under src/layouts/minimal/). */
export const minimalLayouts: CoverLayout[] = [
  {
    id: 'minimal-left',
    name: 'Minimal Left',
    category: 'Minimal',
    description: 'Undecorated left-aligned cover with a single hairline divider.',
    tags: ['left-aligned', 'plain', 'simple', 'hairline'],
    defaultPaletteId: 'monochrome',
    defaultFontPairId: 'garamond-inter',
    Component: LeftAligned,
  },
];
