import type { CoverLayout } from '../types';
import { Magazine } from '../editorial/Magazine';
import { FrontPage } from '../editorial/FrontPage';
import { Spine } from '../editorial/Spine';
import { Journal } from '../editorial/Journal';
import { PullQuote } from '../editorial/PullQuote';
import { Contents } from '../editorial/Contents';
import { IndexCards } from '../editorial/IndexCards';
import { Sunday } from '../editorial/Sunday';
import { Poster } from '../editorial/Poster';
import { Zine } from '../editorial/Zine';

/** Editorial pack: print-media covers (magazine, newspaper, book jacket, journal, zine and more). */
export const editorialLayouts: CoverLayout[] = [
  {
    id: 'editorial-magazine-masthead',
    name: 'Magazine Masthead',
    category: 'Editorial',
    description: 'A heavy centred masthead with an issue strip, a tinted cover plate carrying the title, and cover-line columns below.',
    tags: ['magazine', 'masthead', 'serif', 'plate', 'centered'],
    defaultPaletteId: 'editorial-newsprint',
    defaultFontPairId: 'editorial-bodoni-archivo',
    Component: Magazine,
  },
  {
    id: 'editorial-front-page',
    name: 'Front Page',
    category: 'Editorial',
    description: 'A newspaper nameplate with logo and date ears, a ruled dateline, a banner headline and three ruled columns.',
    tags: ['newspaper', 'columns', 'rules', 'dateline', 'headline'],
    defaultPaletteId: 'editorial-ink-blue',
    defaultFontPairId: 'editorial-newsreader-archivo',
    Component: FrontPage,
  },
  {
    id: 'editorial-book-spine',
    name: 'Book Jacket Spine',
    category: 'Editorial',
    description: 'A full-height spine strip with the logo, a vertical university name and the date beside a left-aligned front panel.',
    tags: ['book', 'jacket', 'spine', 'vertical', 'left-aligned'],
    defaultPaletteId: 'editorial-green',
    defaultFontPairId: 'editorial-newsreader-archivo',
    Component: Spine,
  },
  {
    id: 'editorial-journal-article',
    name: 'Journal Article',
    category: 'Editorial',
    description: 'A journal first page: running header, title and byline, an article-info column beside a boxed abstract panel, and text columns.',
    tags: ['journal', 'article', 'abstract', 'paper', 'columns'],
    defaultPaletteId: 'editorial-ink-blue',
    defaultFontPairId: 'editorial-archivo-newsreader',
    Component: Journal,
  },
  {
    id: 'editorial-pull-quote',
    name: 'Pull Quote',
    category: 'Editorial',
    description: 'The project title set as an oversized pull quote with a big quotation mark, an attribution line and a two-column table.',
    tags: ['quote', 'serif', 'left-aligned', 'statement', 'table'],
    defaultPaletteId: 'editorial-rose',
    defaultFontPairId: 'editorial-bodoni-archivo',
    Component: PullQuote,
  },
  {
    id: 'editorial-contents-page',
    name: 'Contents Page',
    category: 'Editorial',
    description: 'A table-of-contents cover: numbered sections whose entries run to their values along dotted leaders.',
    tags: ['contents', 'toc', 'leaders', 'list', 'table'],
    defaultPaletteId: 'editorial-newsprint',
    defaultFontPairId: 'editorial-newsreader-archivo',
    Component: Contents,
  },
  {
    id: 'editorial-index-cards',
    name: 'Index Cards',
    category: 'Editorial',
    description: 'Tabbed file cards stepped down the page for the title, course, the two parties and the date.',
    tags: ['cards', 'tabs', 'index', 'stepped', 'files'],
    defaultPaletteId: 'editorial-green',
    defaultFontPairId: 'editorial-archivo-newsreader',
    Component: IndexCards,
  },
  {
    id: 'editorial-sunday-supplement',
    name: 'Sunday Supplement',
    category: 'Editorial',
    description: 'A giant serif numeral drawn from the date beside the logo and course, framed by a spaced running head and a wide title.',
    tags: ['supplement', 'numeral', 'drop-cap', 'serif', 'running-head'],
    defaultPaletteId: 'editorial-ink-blue',
    defaultFontPairId: 'editorial-bodoni-archivo',
    Component: Sunday,
  },
  {
    id: 'editorial-poster-header',
    name: 'Poster Header',
    category: 'Editorial',
    description: 'A heavy title band with a logo plate, an authors strip and three numbered modules over a dot grid.',
    tags: ['poster', 'band', 'academic', 'modules', 'grid'],
    defaultPaletteId: 'editorial-rose',
    defaultFontPairId: 'editorial-archivo-newsreader',
    Component: Poster,
  },
  {
    id: 'editorial-zine-collage',
    name: 'Zine Collage',
    category: 'Editorial',
    description: 'Cut-and-paste paper scraps at slight angles with tape, a marker-highlighted title, a cut line and a date stamp.',
    tags: ['zine', 'collage', 'tape', 'rotated', 'typewriter'],
    defaultPaletteId: 'editorial-newsprint',
    defaultFontPairId: 'editorial-typewriter',
    Component: Zine,
  },
];
