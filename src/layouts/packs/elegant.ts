import type { CoverLayout } from '../types';
import { Invitation } from '../elegant/Invitation';
import { DecoFan } from '../elegant/DecoFan';
import { MonogramSeal } from '../elegant/MonogramSeal';
import { MarbleVein } from '../elegant/MarbleVein';
import { TallColumn } from '../elegant/TallColumn';
import { FoilBrackets } from '../elegant/FoilBrackets';
import { CameoSidebar } from '../elegant/CameoSidebar';
import { RibbonBanner } from '../elegant/RibbonBanner';
import { FiligreeSides } from '../elegant/FiligreeSides';
import { BlackTie } from '../elegant/BlackTie';

/** Elegant pack: formal, ornamental covers drawn as inline SVG. */
export const elegantLayouts: CoverLayout[] = [
  {
    id: 'elegant-invitation-card',
    name: 'Invitation Card',
    category: 'Elegant',
    description: 'A double-ruled page holding a deckled-edge card, with a centred stack and a hairline between the parties.',
    tags: ['invitation', 'deckled', 'double border', 'centered', 'formal'],
    defaultPaletteId: 'elegant-ivory-gold',
    defaultFontPairId: 'cormorant-lato',
    Component: Invitation,
  },
  {
    id: 'elegant-deco-fan',
    name: 'Deco Fan',
    category: 'Elegant',
    description: 'An art deco sunburst fan crowns a stepped-corner frame, with the parties set in a solid footer band.',
    tags: ['art deco', 'fan', 'stepped frame', 'centered', 'footer band'],
    defaultPaletteId: 'elegant-champagne-navy',
    defaultFontPairId: 'elegant-italiana-lora',
    Component: DecoFan,
  },
  {
    id: 'elegant-monogram-seal',
    name: 'Monogram Seal',
    category: 'Elegant',
    description: 'A script-initial wax seal in the middle of the page between two hairlines, with the parties split left and right.',
    tags: ['wax seal', 'monogram', 'script', 'centered', 'split parties'],
    defaultPaletteId: 'elegant-burgundy-blush',
    defaultFontPairId: 'playfair-lora-script',
    Component: MonogramSeal,
  },
  {
    id: 'elegant-marble-vein',
    name: 'Marble Vein',
    category: 'Elegant',
    description: 'A veined marble header panel with a framed plate, a gold double rule, and a left-aligned body with a parties table.',
    tags: ['marble', 'gold rule', 'panel', 'left-aligned', 'table'],
    defaultPaletteId: 'elegant-ivory-gold',
    defaultFontPairId: 'elegant-bodoni-lato',
    Component: MarbleVein,
  },
  {
    id: 'elegant-tall-column',
    name: 'Tall Column',
    category: 'Elegant',
    description: 'A tall narrow centred column between two hairlines that end in teardrops, with pendants hanging top and bottom.',
    tags: ['column', 'narrow', 'teardrop', 'centered', 'pendant'],
    defaultPaletteId: 'elegant-champagne-navy',
    defaultFontPairId: 'elegant-marcellus-garamond',
    Component: TallColumn,
  },
  {
    id: 'elegant-foil-brackets',
    name: 'Foil Brackets',
    category: 'Elegant',
    description: 'Gold-foil double brackets in the four corners and a left-aligned stack centred vertically beside a foil rule.',
    tags: ['foil', 'brackets', 'corners', 'left-aligned', 'gold'],
    defaultPaletteId: 'elegant-emerald-pearl',
    defaultFontPairId: 'cinzel-crimson',
    Component: FoilBrackets,
  },
  {
    id: 'elegant-cameo-sidebar',
    name: 'Cameo Sidebar',
    category: 'Elegant',
    description: 'An oval cameo medallion that holds the logo on a tinted left sidebar, with the document text in the right column.',
    tags: ['cameo', 'medallion', 'oval', 'sidebar', 'logo'],
    defaultPaletteId: 'elegant-burgundy-blush',
    defaultFontPairId: 'elegant-marcellus-garamond',
    Component: CameoSidebar,
  },
  {
    id: 'elegant-ribbon-banner',
    name: 'Ribbon Banner',
    category: 'Elegant',
    description: 'A folded swallow-tail ribbon across the upper third carries the university name; the parties sit in twin cards.',
    tags: ['ribbon', 'banner', 'cards', 'centered', 'folded'],
    defaultPaletteId: 'elegant-emerald-pearl',
    defaultFontPairId: 'playfair-source',
    Component: RibbonBanner,
  },
  {
    id: 'elegant-filigree-sides',
    name: 'Filigree Sides',
    category: 'Elegant',
    description: 'Scrolling filigree borders on the left and right edges only, with an asymmetric left-aligned text stack.',
    tags: ['filigree', 'scroll', 'side borders', 'left-aligned', 'asymmetric'],
    defaultPaletteId: 'elegant-ivory-gold',
    defaultFontPairId: 'cormorant-lato',
    Component: FiligreeSides,
  },
  {
    id: 'elegant-black-tie',
    name: 'Black Tie',
    category: 'Elegant',
    description: 'Dark paper with thin gold rules: a symmetrical stack of formal tiers from crest to date inside a gold frame.',
    tags: ['black tie', 'dark', 'gold', 'symmetrical', 'tiers'],
    defaultPaletteId: 'elegant-noir-gold',
    defaultFontPairId: 'elegant-bodoni-lato',
    supportsDark: true,
    Component: BlackTie,
  },
];
