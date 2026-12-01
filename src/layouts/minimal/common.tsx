import type React from 'react';
import type { FieldItem } from '../shared/party';
import type { LogoProps, Palette } from '../types';

/** Helpers private to the minimal pack. */

export const PAGE_WIDTH = 794;

/** True when the logo will actually render (visible, has a url and did not fail to load). */
export function logoShows(logo: LogoProps, visible: boolean): boolean {
  return visible && !!logo.url && !logo.error;
}

const STOP_WORDS = new Set(['of', 'the', 'and', 'for', 'in', 'at', 'on', 'de', 'la', '&']);

/**
 * Monogram letters for a university name: an acronym in parentheses wins ("... (BUET)" gives BUET),
 * otherwise the first letters of the significant words (max 4). Works for any script, so a Bangla
 * name yields its Bangla initials.
 */
export function monogramOf(name: string): string {
  const acronym = /\(([A-Z][A-Za-z.]{1,5})\)/.exec(name);
  if (acronym) return acronym[1].replace(/\./g, '').toUpperCase();
  const words = name
    .replace(/\([^)]*\)/g, ' ')
    .split(/[\s,\-–—/]+/)
    .filter((w) => w !== '' && !STOP_WORDS.has(w.toLowerCase()));
  return words
    .map((w) => Array.from(w)[0])
    .filter((c) => /\p{L}/u.test(c))
    .slice(0, 4)
    .map((c) => c.toUpperCase())
    .join('');
}

/** Small uppercase letter-spaced label. */
export function caps(palette: Palette, size = 11, spacing = '0.18em'): React.CSSProperties {
  return {
    fontSize: size,
    letterSpacing: spacing,
    textTransform: 'uppercase',
    fontWeight: 600,
    color: palette.muted,
  };
}

/** "ID 2018331546" style row text for a party item. */
export function itemText(item: FieldItem): string {
  return item.label ? `${item.label} ${item.value}` : item.value;
}
