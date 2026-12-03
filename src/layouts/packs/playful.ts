import type { CoverLayout } from '../types';
import { Notebook } from '../playful/Notebook';
import { StickyNotes } from '../playful/StickyNotes';
import { Chalkboard } from '../playful/Chalkboard';
import { ComicPanels } from '../playful/ComicPanels';
import { PaperCraft } from '../playful/PaperCraft';
import { CrayonFrame } from '../playful/CrayonFrame';
import { Puzzle } from '../playful/Puzzle';
import { Jelly } from '../playful/Jelly';
import { Sketchbook } from '../playful/Sketchbook';

/** Playful pack: handwriting headings, original doodles, clean body text that still prints tidily. */
export const playfulLayouts: CoverLayout[] = [
  {
    id: 'playful-notebook-page',
    name: 'Notebook Page',
    category: 'Playful',
    description: 'A ruled notebook page with punched holes and a doodle-filled red-pen margin, left-aligned text and a pencil in the corner.',
    tags: ['notebook', 'ruled', 'doodles', 'left-aligned', 'handwriting'],
    defaultPaletteId: 'playful-notebook-blue',
    defaultFontPairId: 'playful-patrick-nunito',
    Component: Notebook,
  },
  {
    id: 'playful-sticky-notes',
    name: 'Sticky Notes',
    category: 'Playful',
    description: 'Every field on its own tilted, pinned or taped sticky note over a dotted board, with a tape strip for the document type.',
    tags: ['sticky', 'notes', 'cards', 'pinned', 'handwriting'],
    defaultPaletteId: 'playful-sunny-coral',
    defaultFontPairId: 'playful-kalam-quicksand',
    Component: StickyNotes,
  },
  {
    id: 'playful-chalkboard',
    name: 'Chalkboard',
    category: 'Playful',
    description: 'A wood-framed classroom board with chalk doodles, a chalk tray and centred chalk-style text on a dark board.',
    tags: ['chalkboard', 'classroom', 'dark', 'centered', 'chalk'],
    defaultPaletteId: 'playful-chalk-night',
    defaultFontPairId: 'playful-patrick-nunito',
    supportsDark: true,
    Component: Chalkboard,
  },
  {
    id: 'playful-comic-panels',
    name: 'Comic Panels',
    category: 'Playful',
    description: 'An inked comic page grid with a speech-bubble title answered by a doodle creature, caption boxes and a footer strip for the date.',
    tags: ['comic', 'panels', 'speech-bubble', 'grid', 'bold'],
    defaultPaletteId: 'playful-grape-lemon',
    defaultFontPairId: 'playful-fredoka-nunito',
    Component: ComicPanels,
  },
  {
    id: 'playful-paper-craft',
    name: 'Paper Craft',
    category: 'Playful',
    description: 'Layered cut-paper shapes with hard shadows down the left edge and right-aligned text on stacked paper cards and a date tag.',
    tags: ['paper', 'collage', 'cut-out', 'right-aligned', 'cards'],
    defaultPaletteId: 'playful-mint-berry',
    defaultFontPairId: 'playful-fredoka-nunito',
    Component: PaperCraft,
  },
  {
    id: 'playful-crayon-frame',
    name: 'Crayon Frame',
    category: 'Playful',
    description: 'A three-pass crayon scribble frame with a sun, clouds and flowers in the corners and a centred, scribble-underlined title.',
    tags: ['crayon', 'scribble', 'frame', 'centered', 'kids'],
    defaultPaletteId: 'playful-bubblegum-sky',
    defaultFontPairId: 'playful-caveat-nunito',
    Component: CrayonFrame,
  },
  {
    id: 'playful-puzzle-pieces',
    name: 'Puzzle Pieces',
    category: 'Playful',
    description: 'Interlocking jigsaw pieces in a grid, each piece holding one group of fields, with a decorative star piece completing the board.',
    tags: ['puzzle', 'jigsaw', 'grid', 'pieces', 'blocks'],
    defaultPaletteId: 'playful-sunny-coral',
    defaultFontPairId: 'playful-fredoka-nunito',
    Component: Puzzle,
  },
  {
    id: 'playful-jelly-bubbles',
    name: 'Jelly Bubbles',
    category: 'Playful',
    description: 'Soft organic jelly blobs hold the university, title and parties, with glossy floating bubbles in the gaps.',
    tags: ['jelly', 'blob', 'bubbles', 'organic', 'soft'],
    defaultPaletteId: 'playful-bubblegum-sky',
    defaultFontPairId: 'playful-fredoka-nunito',
    Component: Jelly,
  },
  {
    id: 'playful-sketchbook-spiral',
    name: 'Sketchbook Spiral',
    category: 'Playful',
    description: 'A kraft sketchbook cover with a coil binding along the top, a stitched label plate for the title and a labelled party table.',
    tags: ['sketchbook', 'spiral', 'kraft', 'label', 'table'],
    defaultPaletteId: 'playful-mint-berry',
    defaultFontPairId: 'playful-kalam-quicksand',
    Component: Sketchbook,
  },
];
