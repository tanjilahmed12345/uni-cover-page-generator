import type { CoverLayout } from '../types';
import { SunsetStripes } from '../retro/SunsetStripes';
import { TypewriterStamp } from '../retro/TypewriterStamp';
import { Polaroid } from '../retro/Polaroid';
import { TicketStub } from '../retro/TicketStub';
import { IndexCard } from '../retro/IndexCard';
import { TvScreen } from '../retro/TvScreen';
import { CassetteLabel } from '../retro/CassetteLabel';
import { PostageStamp } from '../retro/PostageStamp';
import { TimetableBoard } from '../retro/TimetableBoard';

/** Retro pack: nostalgic objects (ticket, cassette, TV, stamp, timetable) drawn as original inline SVG and CSS. */
export const retroLayouts: CoverLayout[] = [
  {
    id: 'retro-sunset-stripes',
    name: 'Sunset Stripes',
    category: 'Retro',
    description: 'Seventies concentric stripe arches sweeping out of the bottom-left corner, with the parties tucked into the lower right.',
    tags: ['70s', 'stripes', 'left-aligned', 'arches', 'sunset'],
    defaultPaletteId: 'retro-sunset',
    defaultFontPairId: 'retro-shrikhand-karla',
    Component: SunsetStripes,
  },
  {
    id: 'retro-typewriter-memo',
    name: 'Typewriter Memo',
    category: 'Retro',
    description: 'A typed memo page with ribbon rules, a rotated rubber stamp for the document type and RE, FROM, TO and DATE rows.',
    tags: ['typewriter', 'memo', 'stamp', 'monospace', 'left-aligned'],
    defaultPaletteId: 'retro-denim',
    defaultFontPairId: 'retro-courier',
    Component: TypewriterStamp,
  },
  {
    id: 'retro-polaroid',
    name: 'Polaroid',
    category: 'Retro',
    description: 'A tilted instant photo with taped corners: the title sits in the sky of the picture, course and logo in the caption strip.',
    tags: ['polaroid', 'photo', 'centered', 'tape', 'frame'],
    defaultPaletteId: 'retro-tomato-cream',
    defaultFontPairId: 'retro-fraunces-karla',
    Component: Polaroid,
  },
  {
    id: 'retro-ticket-stub',
    name: 'Ticket Stub',
    category: 'Retro',
    description: 'A tall admission ticket with notched corners, a colour band, a boxed document type and a perforated stub holding the parties.',
    tags: ['ticket', 'perforation', 'stub', 'barcode', 'centered'],
    defaultPaletteId: 'retro-teal-mustard',
    defaultFontPairId: 'retro-shrikhand-karla',
    Component: TicketStub,
  },
  {
    id: 'retro-index-card',
    name: 'Catalogue Card',
    category: 'Retro',
    description: 'A library catalogue card: ruled lines, a red top rule and margin, the call number at left and a hole punch at the foot.',
    tags: ['library', 'index card', 'typed', 'ruled', 'left-aligned'],
    defaultPaletteId: 'retro-sunset',
    defaultFontPairId: 'retro-typewriter',
    Component: IndexCard,
  },
  {
    id: 'retro-tv-screen',
    name: 'Tube TV',
    category: 'Retro',
    description: 'A rounded tube television with antenna and control panel; the title glows on the screen and the parties sit below.',
    tags: ['tv', 'screen', 'antenna', 'crt', 'monospace'],
    defaultPaletteId: 'retro-teal-mustard',
    defaultFontPairId: 'retro-courier',
    Component: TvScreen,
  },
  {
    id: 'retro-cassette-label',
    name: 'Cassette Label',
    category: 'Retro',
    description: 'A cassette tape seen from above: striped label with course and title, a reel window, and parties as a numbered track list.',
    tags: ['cassette', 'tape', 'music', 'label', 'track list'],
    defaultPaletteId: 'retro-tomato-cream',
    defaultFontPairId: 'retro-barlow-courier',
    Component: CassetteLabel,
  },
  {
    id: 'retro-postage-stamp',
    name: 'Postage Stamp',
    category: 'Retro',
    description: 'A perforated postage stamp frame holding the university and title over a small classical building, with a postmark ring for the date.',
    tags: ['stamp', 'postage', 'perforated', 'postmark', 'frame'],
    defaultPaletteId: 'retro-sunset',
    defaultFontPairId: 'retro-fraunces-karla',
    Component: PostageStamp,
  },
  {
    id: 'retro-timetable-board',
    name: 'Timetable Board',
    category: 'Retro',
    description: 'A station timetable: coloured header with a plain clock face, then ruled rows for course, title, from, to and date.',
    tags: ['timetable', 'rail', 'table', 'swiss', 'sans-serif'],
    defaultPaletteId: 'retro-denim',
    defaultFontPairId: 'retro-swiss',
    Component: TimetableBoard,
  },
];
