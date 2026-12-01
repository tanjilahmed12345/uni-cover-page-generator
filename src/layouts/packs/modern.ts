import type { CoverLayout } from '../types';
import { ModernGrid } from '../modern/ModernGrid';
import { ModernSidebar } from '../modern/ModernSidebar';
import { ModernHero } from '../modern/ModernHero';
import { ModernDiagonal } from '../modern/ModernDiagonal';
import { ModernCards } from '../modern/ModernCards';
import { ModernBigNumber } from '../modern/ModernBigNumber';
import { ModernSwiss } from '../modern/ModernSwiss';
import { ModernBand } from '../modern/ModernBand';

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
  {
    id: 'modern-card-stack',
    name: 'Card Stack',
    category: 'Modern',
    description: 'Soft rounded cards for project, course and each party on a tinted background, with the logo in the header.',
    tags: ['cards', 'soft', 'shadow', 'dashboard', 'rounded'],
    defaultPaletteId: 'modern-purple-mint',
    defaultFontPairId: 'modern-jakarta',
    Component: ModernCards,
  },
  {
    id: 'modern-big-number',
    name: 'Big Number',
    category: 'Modern',
    description: 'An oversized faint course code as a typographic hero behind the title, with crisp three-column details.',
    tags: ['typographic', 'course-code', 'oversized', 'bold', 'editorial'],
    defaultPaletteId: 'modern-indigo-amber',
    defaultFontPairId: 'modern-urbanist-jakarta',
    Component: ModernBigNumber,
  },
  {
    id: 'modern-swiss-grid',
    name: 'Swiss Grid',
    category: 'Modern',
    description: 'Strict 12-column grid with thin rules, small uppercase labels and an asymmetric, whitespace-rich layout.',
    tags: ['swiss', 'grid', 'rules', 'minimal', 'asymmetric', 'editorial'],
    defaultPaletteId: 'modern-teal-coral',
    defaultFontPairId: 'modern-archivo-manrope',
    Component: ModernSwiss,
  },
  {
    id: 'modern-bottom-band',
    name: 'Bottom Band',
    category: 'Modern',
    description: 'Title and course up top; a solid footer band holds submitted by, submitted to and the date.',
    tags: ['band', 'footer', 'bold', 'two-tone', 'corporate'],
    defaultPaletteId: 'modern-electric-graphite',
    defaultFontPairId: 'modern-jakarta',
    Component: ModernBand,
  },
];
