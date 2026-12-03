import type { CoverLayout } from '../types';
import { Kantha } from '../heritage/Kantha';
import { Alpana } from '../heritage/Alpana';
import { Rickshaw } from '../heritage/Rickshaw';
import { Jamdani } from '../heritage/Jamdani';
import { Terracotta } from '../heritage/Terracotta';
import { ShaplaPond } from '../heritage/Shapla';
import { Nouka } from '../heritage/Nouka';
import { Boishakh } from '../heritage/Boishakh';
import { Arch } from '../heritage/Arch';
import { PalmLeaf } from '../heritage/PalmLeaf';

/** Heritage pack: Bangladesh-inspired folk-art motifs drawn as original geometric SVG (no flags, emblems, religious symbols or figures). */
export const heritageLayouts: CoverLayout[] = [
  {
    id: 'heritage-kantha-stitch',
    name: 'Kantha Stitch',
    category: 'Heritage',
    description: 'Three nested running-stitch borders with stitched corner flowers and a stitched divider, in the spirit of nakshi kantha cloth.',
    tags: ['kantha', 'stitch', 'embroidery', 'border', 'centered', 'folk'],
    defaultPaletteId: 'heritage-river',
    defaultFontPairId: 'heritage-vollkorn-lato',
    Component: Kantha,
  },
  {
    id: 'heritage-alpana-corner',
    name: 'Alpana Corner',
    category: 'Heritage',
    description: 'A rice-paste alpana medallion rising from the bottom-right corner beside a left-aligned text column with stacked party blocks.',
    tags: ['alpana', 'circle', 'medallion', 'left-aligned', 'corner', 'folk'],
    defaultPaletteId: 'heritage-terracotta',
    defaultFontPairId: 'heritage-marcellus-alegreya',
    Component: Alpana,
  },
  {
    id: 'heritage-rickshaw-panel',
    name: 'Rickshaw Panel',
    category: 'Heritage',
    description: 'A painted rickshaw-art panel: beaded border band, a banner for the university, a flower chain and party cards.',
    tags: ['rickshaw', 'painted', 'banner', 'cards', 'bold', 'centered'],
    defaultPaletteId: 'heritage-boishakh',
    defaultFontPairId: 'heritage-yatra-source',
    Component: Rickshaw,
  },
  {
    id: 'heritage-jamdani-band',
    name: 'Jamdani Band',
    category: 'Heritage',
    description: 'A woven lozenge band down the left edge with the logo on a plate, left-aligned text and a ruled party table.',
    tags: ['jamdani', 'weave', 'lozenge', 'sidebar', 'table', 'left-aligned'],
    defaultPaletteId: 'heritage-indigo',
    defaultFontPairId: 'heritage-vollkorn-lato',
    Component: Jamdani,
  },
  {
    id: 'heritage-terracotta-frieze',
    name: 'Terracotta Frieze',
    category: 'Heritage',
    description: 'Rows of terracotta relief tiles top and bottom, centred text between them and the parties on a banded footer.',
    tags: ['terracotta', 'tiles', 'frieze', 'relief', 'centered', 'footer-band'],
    defaultPaletteId: 'heritage-terracotta',
    defaultFontPairId: 'heritage-rozha-karla',
    Component: Terracotta,
  },
  {
    id: 'heritage-shapla-pond',
    name: 'Shapla Pond',
    category: 'Heritage',
    description: 'A pond strip of shapla water lilies and lily pads across the top, with the logo on a round plate and right-aligned text below.',
    tags: ['shapla', 'water lily', 'pond', 'right-aligned', 'floral', 'blue'],
    defaultPaletteId: 'heritage-indigo',
    defaultFontPairId: 'heritage-vollkorn-lato',
    Component: ShaplaPond,
  },
  {
    id: 'heritage-nouka-river',
    name: 'Nouka River',
    category: 'Heritage',
    description: 'A country boat under sail on a river at sunset across the foot of the page, with a split header and left-aligned title.',
    tags: ['nouka', 'boat', 'river', 'sunset', 'scene', 'left-aligned'],
    defaultPaletteId: 'heritage-river',
    defaultFontPairId: 'heritage-marcellus-alegreya',
    Component: Nouka,
  },
  {
    id: 'heritage-boishakh-band',
    name: 'Boishakh Band',
    category: 'Heritage',
    description: 'A tilted festive band of suns and lozenges across the middle, a centred title and a colour-block footer with a zigzag edge.',
    tags: ['boishakh', 'festive', 'band', 'diagonal', 'color-block', 'bold'],
    defaultPaletteId: 'heritage-boishakh',
    defaultFontPairId: 'heritage-rozha-karla',
    Component: Boishakh,
  },
  {
    id: 'heritage-mughal-arch',
    name: 'Mughal Arch',
    category: 'Heritage',
    description: 'A pointed arch window with nested outlines set in a jali lattice wall; every block of text sits inside the arch.',
    tags: ['arch', 'mughal', 'window', 'jali', 'lattice', 'centered', 'dark'],
    defaultPaletteId: 'heritage-lamp-night',
    defaultFontPairId: 'heritage-marcellus-alegreya',
    Component: Arch,
  },
  {
    id: 'heritage-palm-leaf',
    name: 'Palm-leaf Strips',
    category: 'Heritage',
    description: 'A bound stack of ribbed palm-leaf manuscript strips on two cords: one leaf each for the header, title, parties and date.',
    tags: ['palm leaf', 'manuscript', 'strips', 'stacked', 'left-aligned', 'cord'],
    defaultPaletteId: 'heritage-terracotta',
    defaultFontPairId: 'heritage-vollkorn-lato',
    Component: PalmLeaf,
  },
];
