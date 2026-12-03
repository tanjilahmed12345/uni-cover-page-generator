import type { CoverLayout } from '../types';
import { Isometric } from '../geometric/Isometric';
import { TriangleCorner } from '../geometric/TriangleCorner';
import { Concentric } from '../geometric/Concentric';
import { Honeycomb } from '../geometric/Honeycomb';
import { Bauhaus } from '../geometric/Bauhaus';
import { Sash } from '../geometric/Sash';
import { DotMatrix } from '../geometric/DotMatrix';
import { Venn } from '../geometric/Venn';
import { Chevron } from '../geometric/Chevron';
import { Tangram } from '../geometric/Tangram';

/** Geometric pack: pure-shape covers drawn as inline SVG. */
export const geometricLayouts: CoverLayout[] = [
  {
    id: 'geometric-isometric-cubes',
    name: 'Isometric Cubes',
    category: 'Geometric',
    description: 'A band of three-tone isometric cubes that dissolves at its lower edge, over a left-aligned column with a ruled footer.',
    tags: ['isometric', 'cubes', 'pattern', 'band', 'left-aligned'],
    defaultPaletteId: 'geometric-indigo-mint',
    defaultFontPairId: 'geometric-lexend-inter',
    Component: Isometric,
  },
  {
    id: 'geometric-triangle-corner',
    name: 'Triangle Mosaic',
    category: 'Geometric',
    description: 'A triangle mosaic fading out of the top-right corner, with the title block and two tinted party cards.',
    tags: ['triangles', 'mosaic', 'corner', 'cards', 'left-aligned'],
    defaultPaletteId: 'geometric-teal-coral',
    defaultFontPairId: 'geometric-jost-karla',
    Component: TriangleCorner,
  },
  {
    id: 'geometric-concentric-squares',
    name: 'Concentric Squares',
    category: 'Geometric',
    description: 'The title and course sit on a plate framed by stepped, nested squares, in a centred column.',
    tags: ['squares', 'concentric', 'frame', 'centered', 'title'],
    defaultPaletteId: 'geometric-graphite-amber',
    defaultFontPairId: 'geometric-fraunces-karla',
    Component: Concentric,
  },
  {
    id: 'geometric-honeycomb',
    name: 'Honeycomb',
    category: 'Geometric',
    description: 'A honeycomb strip down the left edge thinning to the right, with the logo in a hero hexagon beside the text column.',
    tags: ['hexagon', 'honeycomb', 'logo', 'strip', 'left-aligned'],
    defaultPaletteId: 'geometric-teal-coral',
    defaultFontPairId: 'outfit-inter',
    Component: Honeycomb,
  },
  {
    id: 'geometric-bauhaus',
    name: 'Bauhaus',
    category: 'Geometric',
    description: 'Circle, triangle and square tiles in primary colours, thick ink rules, a bold title bar and a flat date plate.',
    tags: ['bauhaus', 'primary', 'circle', 'triangle', 'bold'],
    defaultPaletteId: 'geometric-primary',
    defaultFontPairId: 'geometric-jost-karla',
    Component: Bauhaus,
  },
  {
    id: 'geometric-diagonal-sash',
    name: 'Diagonal Sash',
    category: 'Geometric',
    description: 'A diagonal sash of slanted stripes crosses the page, with a centred title above and a mirrored party pair below.',
    tags: ['stripes', 'diagonal', 'sash', 'centered', 'bold'],
    defaultPaletteId: 'geometric-graphite-amber',
    defaultFontPairId: 'josefin-franklin',
    Component: Sash,
  },
  {
    id: 'geometric-dot-matrix',
    name: 'Dot Matrix',
    category: 'Geometric',
    description: 'A square dot matrix fading out upwards from the bottom edge, under a right-aligned column.',
    tags: ['dots', 'matrix', 'grid', 'fade', 'right-aligned', 'dark'],
    defaultPaletteId: 'geometric-night-grid',
    defaultFontPairId: 'spacegrotesk-plex',
    Component: DotMatrix,
  },
  {
    id: 'geometric-venn-circles',
    name: 'Venn Circles',
    category: 'Geometric',
    description: 'Three translucent overlapping circles bleed off the bottom-left corner; the party blocks stack at bottom-right.',
    tags: ['circles', 'venn', 'overlap', 'translucent', 'corner'],
    defaultPaletteId: 'geometric-teal-coral',
    defaultFontPairId: 'geometric-lexend-inter',
    Component: Venn,
  },
  {
    id: 'geometric-chevron-arrow',
    name: 'Chevron Arrow',
    category: 'Geometric',
    description: 'Three stacked chevrons point at the title, with arrow-shaped tags for the document type and party labels.',
    tags: ['chevron', 'arrow', 'direction', 'tags', 'left-aligned'],
    defaultPaletteId: 'geometric-primary',
    defaultFontPairId: 'geometric-jost-karla',
    Component: Chevron,
  },
  {
    id: 'geometric-tangram',
    name: 'Tangram',
    category: 'Geometric',
    description: 'A narrow metadata column and a hairline beside an exploded seven-piece tangram square above the title and parties.',
    tags: ['tangram', 'puzzle', 'split', 'shapes', 'playful'],
    defaultPaletteId: 'geometric-indigo-mint',
    defaultFontPairId: 'dmserif-dmsans',
    Component: Tangram,
  },
];
