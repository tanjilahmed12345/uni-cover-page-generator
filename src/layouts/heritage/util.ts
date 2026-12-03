import type { LayoutProps, FontPair } from '../types';
import { buildSubmittedBy, buildSubmittedTo, type FieldItem } from '../shared/party';

/** Glyph width used for the fit estimate; generous so wrapped titles never overflow. */
export const CW = 0.6;

/** Tall display fonts need a roomier line box so ascenders and Bengali marks are not clipped. */
export const LH = 1.4;

/** Max logo edge for the heritage layouts. */
export const LOGO_MAX = 130;

/** Single-weight display faces (Rozha One, Yatra One, Marcellus) look smeared when the browser fakes bold. */
const SINGLE_WEIGHT = /Rozha One|Yatra One|Marcellus/;
export const hw = (fonts: FontPair, weight = 700): number => (SINGLE_WEIGHT.test(fonts.heading) ? 400 : weight);

export interface PartyColumn {
  title: string;
  items: FieldItem[];
}

/** Visible Submitted By / Submitted To columns (empty ones dropped). */
export const partyColumns = (p: Pick<LayoutProps, 'data' | 'visibility'>): PartyColumn[] =>
  [
    { title: 'Submitted By', items: buildSubmittedBy(p.data, p.visibility) },
    { title: 'Submitted To', items: buildSubmittedTo(p.data, p.visibility) },
  ].filter((c) => c.items.length > 0);
