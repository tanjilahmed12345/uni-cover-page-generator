import type { FontOverride, LayoutProps } from '../types';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import type { FieldItem } from '../shared/party';
import { mix } from '../shared/color';
import { fitFontSize, hasBengali } from '../shared/text';

export type Which = 'universityName' | 'projectTitle' | 'heading';

/** Page margin: text never gets closer than this to the page edge. */
export const M = 56;
/** Max logo edge so a large user-chosen logo cannot push content off the page. */
export const LOGO_MAX = 96;

/* ---------- colour helpers ---------- */

function lum(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f((n >> 16) & 255) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255);
}

export function contrast(a: string, b: string): number {
  const la = lum(a);
  const lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Readable text colour (ink or paper, whichever contrasts more) on any fill. */
export function onColor(bg: string, p: LayoutProps): string {
  return contrast(p.palette.ink, bg) >= contrast(p.palette.paper, bg) ? p.palette.ink : p.palette.paper;
}

/** `tint` blended into `base` as strongly as possible while `text` still reads on it (>= 4.5:1). Used for highlighter marks. */
export function readableTint(base: string, tint: string, text: string): string {
  for (let t = 0.85; t > 0.05; t -= 0.05) {
    const c = mix(base, tint, t);
    if (contrast(text, c) >= 4.5) return c;
  }
  return mix(base, tint, 0.05);
}

/* ---------- font helpers ---------- */

const CONDENSED = /Anton|Barlow Condensed|Bebas|Oswald/;
const SINGLE_WEIGHT = /Anton|Archivo Black|Bebas/;

const familyOf = (p: LayoutProps, which: Which) => {
  const o: FontOverride['family'] = which === 'heading' ? 'default' : p.overrides[which].family;
  return o === 'default' ? p.fonts.heading : '';
};

/** Average glyph width (fraction of font size) of the heading face, for the deterministic fit. */
export function cw(p: LayoutProps, which: Which, text: string, upper = false): number {
  if (hasBengali(text)) return 0.72;
  const cond = CONDENSED.test(familyOf(p, which));
  const wide = /Archivo Black/.test(familyOf(p, which));
  return (cond ? 0.48 : wide ? 0.68 : 0.6) + (upper ? (cond ? 0.05 : 0.12) : 0);
}

/** Font weight for the heading face: single-weight display faces must not be faux-bolded. */
export function hw(p: LayoutProps, which: Which = 'heading'): number {
  return SINGLE_WEIGHT.test(familyOf(p, which)) ? 400 : 800;
}

/** Bengali needs a taller line box than Latin. */
export const lh = (text: string, base: number) => (hasBengali(text) ? Math.max(base, 1.55) : base);

/** Smallest line-height at which the face's glyph cell fits its line box (tall display faces need more). */
function lineFloor(p: LayoutProps, which: Which): number {
  const f = familyOf(p, which);
  if (/Anton/.test(f)) return 1.48;
  if (/Archivo Black/.test(f)) return 1.36;
  if (/Barlow Condensed/.test(f)) return 1.22;
  return 1.2;
}

/** `lh` raised to the face's floor so wrapped lines never collide. */
export const lhFor = (p: LayoutProps, which: Which, text: string, base: number) => Math.max(lh(text, base), lineFloor(p, which));


export interface PartyColumn {
  key: 'by' | 'to';
  title: string;
  items: FieldItem[];
}

export function partyColumns(p: LayoutProps): PartyColumn[] {
  return [
    { key: 'by' as const, title: 'Submitted By', items: buildSubmittedBy(p.data, p.visibility) },
    { key: 'to' as const, title: 'Submitted To', items: buildSubmittedTo(p.data, p.visibility) },
  ].filter((c) => c.items.length > 0);
}

/** Fits a short free-text headline (documentType) to a width; returns the font size in px. */
export function fitHeadline(p: LayoutProps, text: string, width: number, maxSize: number, minSize: number, maxLines: number, upper = true): number {
  return fitFontSize(text, { maxSize, minSize, width, maxLines, charWidth: cw(p, 'heading', text, upper), lineHeight: lh(text, 1) });
}
