import type { CoverLayout } from '../types';
import { Mountain } from '../nature/Mountain';
import { Sprigs } from '../nature/Sprigs';
import { Ocean } from '../nature/Ocean';
import { Sunrise } from '../nature/Sunrise';
import { Forest } from '../nature/Forest';
import { Wreath } from '../nature/Wreath';
import { Topo } from '../nature/Topo';
import { River } from '../nature/River';
import { PaperCut } from '../nature/PaperCut';
import { Bamboo } from '../nature/Bamboo';

/** Nature pack: landscape and botanical covers drawn as inline SVG. */
export const natureLayouts: CoverLayout[] = [
  {
    id: 'nature-mountain-range',
    name: 'Mountain Range',
    category: 'Nature',
    description: 'Layered snow-capped mountain ridges and a pine line rising along the bottom, with a low sun behind them.',
    tags: ['mountain', 'landscape', 'centered', 'sun', 'pine'],
    defaultPaletteId: 'nature-pine-mist',
    defaultFontPairId: 'nature-alegreya',
    Component: Mountain,
  },
  {
    id: 'nature-leaf-sprigs',
    name: 'Leaf Sprigs',
    category: 'Nature',
    description: 'Bold solid-leaf sprigs spilling into the two right-hand corners beside a left-aligned text column.',
    tags: ['leaves', 'botanical', 'left-aligned', 'corners', 'green'],
    defaultPaletteId: 'nature-pine-mist',
    defaultFontPairId: 'nature-fraunces-nunito',
    Component: Sprigs,
  },
  {
    id: 'nature-ocean-header',
    name: 'Ocean Header',
    category: 'Nature',
    description: 'A deep-water header of Japanese wave scales with a foam edge, over a left-aligned body with a depth ruler.',
    tags: ['ocean', 'waves', 'header', 'seigaiha', 'blue'],
    defaultPaletteId: 'nature-ocean-sand',
    defaultFontPairId: 'nature-quicksand-lora',
    Component: Ocean,
  },
  {
    id: 'nature-sunrise-bands',
    name: 'Sunrise Bands',
    category: 'Nature',
    description: 'Stacked horizontal sky bands melting from dusk to gold around a rising sun, with a banded footer panel.',
    tags: ['sunrise', 'bands', 'sun', 'warm', 'centered'],
    defaultPaletteId: 'nature-sunrise',
    defaultFontPairId: 'nature-alegreya',
    Component: Sunrise,
  },
  {
    id: 'nature-forest-border',
    name: 'Forest Border',
    category: 'Nature',
    description: 'A pine tree line along the bottom, a leafy canopy across the top and tiny trees down both sides.',
    tags: ['forest', 'trees', 'pine', 'border', 'centered'],
    defaultPaletteId: 'nature-bamboo',
    defaultFontPairId: 'nature-fraunces-nunito',
    Component: Forest,
  },
  {
    id: 'nature-flower-wreath',
    name: 'Flower Wreath',
    category: 'Nature',
    description: 'A wreath of leaves, berries and blossoms drawn around the logo, with a soft centred text column.',
    tags: ['flowers', 'wreath', 'floral', 'logo', 'centered'],
    defaultPaletteId: 'nature-blossom',
    defaultFontPairId: 'nature-alegreya',
    Component: Wreath,
  },
  {
    id: 'nature-topographic',
    name: 'Topographic',
    category: 'Nature',
    description: 'Survey-map contour lines around two summits inside a ticked neatline, with a boxed legend and scale bar.',
    tags: ['topographic', 'contour', 'map', 'survey', 'left-aligned'],
    defaultPaletteId: 'nature-clay-earth',
    defaultFontPairId: 'nature-alegreya',
    Component: Topo,
  },
  {
    id: 'nature-river-curve',
    name: 'River Curve',
    category: 'Nature',
    description: 'A winding river cuts the page in two: the header on the upper bank, the title and details on the lower.',
    tags: ['river', 'water', 'curve', 'split', 'centered'],
    defaultPaletteId: 'nature-ocean-sand',
    defaultFontPairId: 'nature-fraunces-nunito',
    Component: River,
  },
  {
    id: 'nature-paper-cut',
    name: 'Paper Cut',
    category: 'Nature',
    description: 'A paper sheet in front of a paper sun and cloud, with shadowed layered hills cut across its foot.',
    tags: ['paper-cut', 'hills', 'layered', 'shadow', 'soft'],
    defaultPaletteId: 'nature-pine-mist',
    defaultFontPairId: 'nature-quicksand-lora',
    Component: PaperCut,
  },
  {
    id: 'nature-bamboo-grove',
    name: 'Bamboo Grove',
    category: 'Nature',
    description: 'Bamboo stalks with nodes and leafy branches down the left edge, beside a left-aligned text column.',
    tags: ['bamboo', 'stalks', 'side', 'left-aligned', 'green'],
    defaultPaletteId: 'nature-bamboo',
    defaultFontPairId: 'nature-alegreya',
    Component: Bamboo,
  },
];
