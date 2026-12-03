import type { CoverLayout } from '../types';
import { GiantInitials } from '../bold/GiantInitials';
import { Quadrants } from '../bold/Quadrants';
import { ReversedCard } from '../bold/ReversedCard';
import { StackedWords } from '../bold/StackedWords';
import { Slabs } from '../bold/Slabs';
import { VerticalTitle } from '../bold/VerticalTitle';
import { CircleSticker } from '../bold/CircleSticker';
import { SplitSeventy } from '../bold/SplitSeventy';
import { Highlighter } from '../bold/Highlighter';
import { NumberedTiles } from '../bold/NumberedTiles';

/** Bold pack: heavy type, flat colour blocks and poster-style compositions. */
export const boldLayouts: CoverLayout[] = [
  {
    id: 'bold-giant-initials',
    name: 'Giant Initials',
    category: 'Bold',
    description: 'Huge outlined university initials sit behind a left-aligned title stack, with a heavy-ruled party footer.',
    tags: ['initials', 'outline', 'left-aligned', 'poster', 'condensed'],
    defaultPaletteId: 'bold-cobalt-yellow',
    defaultFontPairId: 'bold-anton-barlow',
    Component: GiantInitials,
  },
  {
    id: 'bold-colour-quadrants',
    name: 'Colour Quadrants',
    category: 'Bold',
    description: 'Two flat colour blocks on top, a wide title band, and two party blocks below make a four-quadrant page.',
    tags: ['blocks', 'quadrants', 'colour', 'grid', 'full-bleed'],
    defaultPaletteId: 'bold-signal-red',
    defaultFontPairId: 'bold-archivo-black-barlow',
    Component: Quadrants,
  },
  {
    id: 'bold-reversed-card',
    name: 'Reversed Card',
    category: 'Bold',
    description: 'A full-bleed colour page with a paper card, hard offset shadow and the title set inside it.',
    tags: ['card', 'full-bleed', 'reversed', 'shadow', 'left-aligned'],
    defaultPaletteId: 'bold-forest-lime',
    defaultFontPairId: 'bold-barlow-condensed',
    Component: ReversedCard,
  },
  {
    id: 'bold-stacked-words',
    name: 'Stacked Words',
    category: 'Bold',
    description: 'The document type is set as huge stacked words, one phrase per line, above a shaded party footer.',
    tags: ['typographic', 'stacked', 'huge', 'left-aligned', 'condensed'],
    defaultPaletteId: 'bold-ink-orange',
    defaultFontPairId: 'bold-anton-barlow',
    Component: StackedWords,
  },
  {
    id: 'bold-top-bottom-slabs',
    name: 'Top & Bottom Slabs',
    category: 'Bold',
    description: 'Thick colour slabs top and bottom with condensed uppercase type and a centred title between them.',
    tags: ['slabs', 'bands', 'centered', 'condensed', 'uppercase'],
    defaultPaletteId: 'bold-cobalt-yellow',
    defaultFontPairId: 'bold-barlow-condensed',
    Component: Slabs,
  },
  {
    id: 'bold-vertical-title',
    name: 'Vertical Title',
    category: 'Bold',
    description: 'The project title runs up the left edge inside a colour band; details stack in a right column.',
    tags: ['vertical', 'rotated', 'sidebar', 'left-band', 'title'],
    defaultPaletteId: 'bold-signal-red',
    defaultFontPairId: 'bold-archivo-black-barlow',
    Component: VerticalTitle,
  },
  {
    id: 'bold-circle-sticker',
    name: 'Circle Sticker',
    category: 'Bold',
    description: 'A poster with a headline panel and a big rotated circle sticker holding the course code.',
    tags: ['poster', 'circle', 'sticker', 'course-code', 'panel'],
    defaultPaletteId: 'bold-ink-orange',
    defaultFontPairId: 'bold-anton-barlow',
    Component: CircleSticker,
  },
  {
    id: 'bold-split-seventy',
    name: 'Split 70/30',
    category: 'Bold',
    description: 'A 70/30 vertical split: the title on paper, course, parties and date in a contrasting colour strip.',
    tags: ['split', 'strip', 'sidebar', 'two-column', 'left-aligned'],
    defaultPaletteId: 'bold-forest-lime',
    defaultFontPairId: 'bold-barlow-condensed',
    Component: SplitSeventy,
  },
  {
    id: 'bold-highlighter',
    name: 'Highlighter',
    category: 'Bold',
    description: 'Heavy marker-stroke highlights sit behind the document type and the title, under a ruled header.',
    tags: ['highlighter', 'marker', 'underline', 'left-aligned', 'sans'],
    defaultPaletteId: 'bold-cobalt-yellow',
    defaultFontPairId: 'bold-archivo-black-barlow',
    Component: Highlighter,
  },
  {
    id: 'bold-numbered-tiles',
    name: 'Numbered Tiles',
    category: 'Bold',
    description: 'A title header above a stacked grid of numbered 01, 02, 03 tiles for course and both parties.',
    tags: ['numbered', 'tiles', 'grid', 'table', 'left-aligned'],
    defaultPaletteId: 'bold-signal-red',
    defaultFontPairId: 'bold-barlow-condensed',
    Component: NumberedTiles,
  },
];
