import type { CoverLayout } from '../types';
import { LeftAligned } from '../minimal/LeftAligned';
import { SwissMono } from '../minimal/SwissMono';
import { CenteredAir } from '../minimal/CenteredAir';
import { MarginNotes } from '../minimal/MarginNotes';
import { Monogram } from '../minimal/Monogram';
import { InkFrame } from '../minimal/InkFrame';

/** Minimal pack. Add layouts here (and their components under src/layouts/minimal/). */
export const minimalLayouts: CoverLayout[] = [
  {
    id: 'minimal-left',
    name: 'Minimal Left',
    category: 'Minimal',
    description: 'Undecorated left-aligned cover with a single hairline divider.',
    tags: ['left-aligned', 'plain', 'simple', 'hairline'],
    defaultPaletteId: 'monochrome',
    defaultFontPairId: 'garamond-inter',
    Component: LeftAligned,
  },
  {
    id: 'minimal-swiss',
    name: 'Swiss Mono',
    category: 'Minimal',
    description: 'Huge bottom-left title, everything else set tiny in a top-right column, one hairline.',
    tags: ['swiss', 'typographic', 'bold title', 'monochrome', 'hairline', 'sans'],
    defaultPaletteId: 'minimal-paper-graphite',
    defaultFontPairId: 'minimal-inter-tight',
    Component: SwissMono,
  },
  {
    id: 'minimal-air',
    name: 'Centered Air',
    category: 'Minimal',
    description: 'Centred light serif with extreme whitespace, small-caps labels and a short hairline.',
    tags: ['centered', 'whitespace', 'light serif', 'elegant', 'small caps'],
    defaultPaletteId: 'minimal-paper-graphite',
    defaultFontPairId: 'minimal-newsreader-inter',
    Component: CenteredAir,
  },
  {
    id: 'minimal-margin',
    name: 'Margin Notes',
    category: 'Minimal',
    description: 'Editorial spec sheet: a narrow label column (Course, Title, By, To, Date) beside wide values.',
    tags: ['editorial', 'spec sheet', 'labels', 'two-column', 'table'],
    defaultPaletteId: 'minimal-warm-rust',
    defaultFontPairId: 'minimal-inter-tight',
    Component: MarginNotes,
  },
  {
    id: 'minimal-monogram',
    name: 'Monogram',
    category: 'Minimal',
    description: 'Large monogram disc of the university initials (or the logo in a ring) as the visual anchor.',
    tags: ['monogram', 'initials', 'circle', 'centered', 'logo'],
    defaultPaletteId: 'slate',
    defaultFontPairId: 'minimal-newsreader-inter',
    Component: Monogram,
  },
  {
    id: 'minimal-frame',
    name: 'Ink Frame',
    category: 'Minimal',
    description: 'One thick inset frame line in the accent colour with asymmetric top-left content.',
    tags: ['frame', 'border', 'asymmetric', 'left-aligned', 'accent'],
    defaultPaletteId: 'ink-on-cream',
    defaultFontPairId: 'garamond-inter',
    Component: InkFrame,
  },
];
