import type { CoverLayout } from '../types';
import { ModernGrid } from '../modern/ModernGrid';
import { ModernSidebar } from '../modern/ModernSidebar';
import { ModernHero } from '../modern/ModernHero';
import { ModernDiagonal } from '../modern/ModernDiagonal';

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
  {
    id: 'modern-sidebar-panel',
    name: 'Sidebar Panel',
    category: 'Modern',
    description: 'Full-height colour sidebar holding the logo, university name and date, with a bold title and ruled details beside it.',
    tags: ['sidebar', 'panel', 'bold', 'corporate', 'left-aligned'],
    defaultPaletteId: 'modern-electric-graphite',
    defaultFontPairId: 'modern-jakarta',
    Component: ModernSidebar,
  },
  {
    id: 'modern-hero-block',
    name: 'Hero Block',
    category: 'Modern',
    description: 'Solid colour hero with a huge title, a logo tile on its edge and a clean two-column details grid.',
    tags: ['hero', 'bold', 'big-title', 'corporate', 'two-column'],
    defaultPaletteId: 'modern-electric-graphite',
    defaultFontPairId: 'modern-sora-manrope',
    Component: ModernHero,
  },
  {
    id: 'modern-split-diagonal',
    name: 'Split Diagonal',
    category: 'Modern',
    description: 'A diagonal cut divides a coloured title area from the paper area that holds the details.',
    tags: ['diagonal', 'split', 'dynamic', 'bold'],
    defaultPaletteId: 'modern-teal-coral',
    defaultFontPairId: 'modern-archivo-manrope',
    Component: ModernDiagonal,
  },
];
