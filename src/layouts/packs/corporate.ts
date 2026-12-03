import type { CoverLayout } from '../types';
import { ConsultingRail } from '../corporate/ConsultingRail';
import { AnnualPhoto } from '../corporate/AnnualPhoto';
import { ProposalLetter } from '../corporate/ProposalLetter';
import { PitchSlide } from '../corporate/PitchSlide';
import { WhitepaperTab } from '../corporate/WhitepaperTab';
import { MemoHeader } from '../corporate/MemoHeader';
import { BrochureTrifold } from '../corporate/BrochureTrifold';
import { FinancialLedger } from '../corporate/FinancialLedger';
import { CharterStatus } from '../corporate/CharterStatus';

/** Corporate pack: business document covers (reports, proposals, decks, memos, statements, charters). */
export const corporateLayouts: CoverLayout[] = [
  {
    id: 'corporate-consulting-rail',
    name: 'Consulting Rail',
    category: 'Corporate',
    description: 'Thin full-height side rail with ruler ticks, a large section number taken from the course code and a left-aligned text column.',
    tags: ['consulting', 'report', 'left-aligned', 'rail', 'section'],
    defaultPaletteId: 'corporate-navy-steel',
    defaultFontPairId: 'corporate-archivo-source',
    Component: ConsultingRail,
  },
  {
    id: 'corporate-annual-photo',
    name: 'Annual Report',
    category: 'Corporate',
    description: 'A large abstract photo block with a label plate, the title beneath and a three-column footer band for the details.',
    tags: ['annual report', 'photo block', 'footer band', 'skyline'],
    defaultPaletteId: 'corporate-graphite-teal',
    defaultFontPairId: 'corporate-manrope-inter',
    Component: AnnualPhoto,
  },
  {
    id: 'corporate-proposal-letter',
    name: 'Proposal Letter',
    category: 'Corporate',
    description: 'Right-aligned letterhead, a full-width addressee strip with the date, and a signature-style sign-off with a small seal.',
    tags: ['proposal', 'letter', 'letterhead', 'signature', 'serif'],
    defaultPaletteId: 'corporate-burgundy-stone',
    defaultFontPairId: 'corporate-plex-serif',
    Component: ProposalLetter,
  },
  {
    id: 'corporate-pitch-slide',
    name: 'Pitch Slide',
    category: 'Corporate',
    description: 'A 16:9 title-slide panel on the A4 page with a thumbnail strip underneath and the course and parties below.',
    tags: ['pitch deck', 'slide', 'presentation', '16:9', 'panel'],
    defaultPaletteId: 'corporate-cobalt-mist',
    defaultFontPairId: 'corporate-manrope-inter',
    Component: PitchSlide,
  },
  {
    id: 'corporate-whitepaper-tab',
    name: 'Whitepaper Tab',
    category: 'Corporate',
    description: 'A colour tab hangs from a top band and carries the document type, with a big left-aligned title and a two-column footer.',
    tags: ['whitepaper', 'tab', 'top band', 'left-aligned', 'serif'],
    defaultPaletteId: 'corporate-navy-steel',
    defaultFontPairId: 'corporate-plex-serif',
    Component: WhitepaperTab,
  },
  {
    id: 'corporate-memo-header',
    name: 'Memo Header',
    category: 'Corporate',
    description: 'Memo-style header with a big document-type heading and TO, FROM, DATE, SUBJECT and COURSE rows above ruled body lines.',
    tags: ['memo', 'table', 'rows', 'ruled lines', 'left-aligned'],
    defaultPaletteId: 'corporate-graphite-teal',
    defaultFontPairId: 'corporate-archivo-source',
    Component: MemoHeader,
  },
  {
    id: 'corporate-brochure-trifold',
    name: 'Brochure Tri-fold',
    category: 'Corporate',
    description: 'Three panels split by dashed fold lines: parties on the left flap, course and a fold motif inside, the cover on the right.',
    tags: ['brochure', 'tri-fold', 'panels', 'columns', 'fold'],
    defaultPaletteId: 'corporate-burgundy-stone',
    defaultFontPairId: 'corporate-archivo-source',
    Component: BrochureTrifold,
  },
  {
    id: 'corporate-financial-ledger',
    name: 'Financial Ledger',
    category: 'Corporate',
    description: 'Ledger-ruled page with a double margin line, a double-underlined title and dotted-leader rows for every detail.',
    tags: ['financial', 'statement', 'ledger', 'table', 'dotted leaders'],
    defaultPaletteId: 'corporate-navy-steel',
    defaultFontPairId: 'corporate-plex-serif',
    Component: FinancialLedger,
  },
  {
    id: 'corporate-charter-status',
    name: 'Charter Status',
    category: 'Corporate',
    description: 'Segmented status bar, a title with a row of status chips and two summary cards above a closing date line.',
    tags: ['project charter', 'chips', 'cards', 'status', 'left-aligned'],
    defaultPaletteId: 'corporate-cobalt-mist',
    defaultFontPairId: 'corporate-archivo-source',
    Component: CharterStatus,
  },
];
