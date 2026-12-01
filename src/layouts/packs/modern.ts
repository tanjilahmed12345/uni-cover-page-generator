import type { CoverLayout } from '../types';
import { ModernGrid } from '../modern/ModernGrid';

/** Modern pack. Add layouts here (and their components under src/layouts/modern/). */
export const modernLayouts: CoverLayout[] = [
  {
    id: 'modern-grid',
    name: 'Modern Grid',
    category: 'Modern',
    description: 'Accent sidebar with left-ruled header and title.',
    tags: ['sidebar', 'left-aligned', 'clean', 'accent'],
    defaultPaletteId: 'teal',
    defaultFontPairId: 'outfit-inter',
    Component: ModernGrid,
  },
];
