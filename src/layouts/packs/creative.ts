import type { CoverLayout } from '../types';
import { Waves } from '../creative/Waves';
import { Circles } from '../creative/Circles';
import { Polygon } from '../creative/Polygon';
import { Blueprint } from '../creative/Blueprint';
import { Circuit } from '../creative/Circuit';
import { Ribbon } from '../creative/Ribbon';
import { Halftone } from '../creative/Halftone';
import { ArchSun } from '../creative/ArchSun';
import { Botanical } from '../creative/Botanical';
import { Brutalist } from '../creative/Brutalist';

/** Creative pack: geometric and illustrative covers built from inline SVG. */
export const creativeLayouts: CoverLayout[] = [
  {
    id: 'creative-waves',
    name: 'Waves',
    category: 'Creative',
    description: 'Layered waves at the top and bottom with a calm centred column between them.',
    tags: ['waves', 'centered', 'colourful', 'soft'],
    defaultPaletteId: 'creative-retro-mustard-teal',
    defaultFontPairId: 'creative-syne-inter',
    Component: Waves,
  },
  {
    id: 'creative-circles',
    name: 'Circles',
    category: 'Creative',
    description: 'Bauhaus-style overlapping circles in the corner with the title set beside them.',
    tags: ['circles', 'bauhaus', 'geometric', 'bold'],
    defaultPaletteId: 'creative-sunset-plum',
    defaultFontPairId: 'creative-syne-inter',
    Component: Circles,
  },
  {
    id: 'creative-polygon',
    name: 'Low-Poly',
    category: 'Creative',
    description: 'Triangulated low-poly header over a clean left-aligned body.',
    tags: ['polygon', 'low-poly', 'triangles', 'header'],
    defaultPaletteId: 'creative-black-yellow',
    defaultFontPairId: 'creative-syne-inter',
    Component: Polygon,
  },
  {
    id: 'creative-blueprint',
    name: 'Blueprint',
    category: 'Creative',
    description: 'Engineering drawing sheet with a grid, drawing frame and a title block for the details.',
    tags: ['blueprint', 'engineering', 'grid', 'monospace', 'dark'],
    defaultPaletteId: 'creative-blueprint-blue',
    defaultFontPairId: 'creative-mono-plex',
    supportsDark: true,
    Component: Blueprint,
  },
  {
    id: 'creative-circuit',
    name: 'Circuit',
    category: 'Creative',
    description: 'Circuit-board traces along the edges and a terminal-style course code, for CS and EEE.',
    tags: ['circuit', 'cse', 'tech', 'terminal', 'monospace'],
    defaultPaletteId: 'creative-forest-sage',
    defaultFontPairId: 'creative-mono-plex',
    Component: Circuit,
  },
  {
    id: 'creative-ribbon',
    name: 'Ribbon',
    category: 'Creative',
    description: 'A folded ribbon banner crosses the page diagonally and carries the project title.',
    tags: ['ribbon', 'banner', 'diagonal', 'origami'],
    defaultPaletteId: 'creative-sunset-plum',
    defaultFontPairId: 'creative-syne-inter',
    Component: Ribbon,
  },
  {
    id: 'creative-halftone',
    name: 'Halftone',
    category: 'Creative',
    description: 'Halftone dots fading from the corner under a bold condensed display title.',
    tags: ['halftone', 'dots', 'condensed', 'poster', 'bold'],
    defaultPaletteId: 'creative-retro-mustard-teal',
    defaultFontPairId: 'creative-bebas-karla',
    Component: Halftone,
  },
  {
    id: 'creative-arch-sun',
    name: 'Arch & Sun',
    category: 'Creative',
    description: 'Retro-modern concentric arch behind the logo with a warm palette.',
    tags: ['arch', 'sun', 'retro', 'warm', 'centered'],
    defaultPaletteId: 'creative-retro-mustard-teal',
    defaultFontPairId: 'creative-fraunces-karla',
    Component: ArchSun,
  },
  {
    id: 'creative-botanical',
    name: 'Botanical',
    category: 'Creative',
    description: 'Line-art leaf branches frame the corners around an elegant serif layout, for life sciences.',
    tags: ['botanical', 'leaves', 'nature', 'serif', 'elegant'],
    defaultPaletteId: 'creative-forest-sage',
    defaultFontPairId: 'creative-fraunces-karla',
    Component: Botanical,
  },
  {
    id: 'creative-brutalist',
    name: 'Brutalist',
    category: 'Creative',
    description: 'Thick rules, oversized and outlined type and asymmetric blocks with one loud accent.',
    tags: ['brutalist', 'bold', 'outlined', 'blocks', 'black'],
    defaultPaletteId: 'creative-black-yellow',
    defaultFontPairId: 'creative-bebas-karla',
    Component: Brutalist,
  },
];
