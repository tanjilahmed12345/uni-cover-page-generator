import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { fontPairs, getFontPair, DEFAULT_FONT_PAIR_ID, primaryFamily, googleFamilies, googleFontsHrefs } from './fonts';
import { GOOGLE_FONTS_PLACEHOLDER, googleFontsTags } from './googleFonts';

const indexHtml = readFileSync(resolve(__dirname, '../../index.html'), 'utf8');

describe('font pairs', () => {
  it('has unique ids and a valid default', () => {
    expect(fontPairs.length).toBeGreaterThanOrEqual(14);
    expect(new Set(fontPairs.map((f) => f.id)).size).toBe(fontPairs.length);
    expect(getFontPair(DEFAULT_FONT_PAIR_ID)).toBeDefined();
  });

  it('index.html has the generated-links placeholder exactly once and no hand-written font links', () => {
    expect(indexHtml.split(GOOGLE_FONTS_PLACEHOLDER)).toHaveLength(2);
    expect(indexHtml).not.toContain('fonts.googleapis.com/css2');
  });

  it('generates one stylesheet (two at most) with display=swap and a reasonable length, plus preconnect', () => {
    expect(googleFontsHrefs.length).toBeGreaterThanOrEqual(1);
    expect(googleFontsHrefs.length).toBeLessThanOrEqual(2);
    for (const href of googleFontsHrefs) {
      expect(href).toContain('display=swap');
      expect(href.length).toBeLessThanOrEqual(2000);
    }
    const tags = googleFontsTags(googleFontsHrefs);
    expect(tags.match(/rel="stylesheet"/g)).toHaveLength(googleFontsHrefs.length);
    expect(tags).toContain('rel="preconnect" href="https://fonts.googleapis.com"');
    expect(tags).toContain('rel="preconnect" href="https://fonts.gstatic.com"');
  });

  it('every family used by a pairing is requested', () => {
    const requested = googleFamilies.map((f) => f.split(':')[0]);
    for (const pair of fontPairs) {
      for (const css of [pair.heading, pair.body, pair.accent].filter(Boolean) as string[]) {
        const family = primaryFamily(css);
        expect(requested, `${pair.id}: ${family}`).toContain(family);
      }
    }
  });

  it('requests each family once', () => {
    const names = googleFamilies.map((f) => f.split(':')[0]);
    expect(new Set(names).size).toBe(names.length);
  });

  it('parses the primary family name', () => {
    expect(primaryFamily("'Playfair Display', Georgia, serif")).toBe('Playfair Display');
    expect(primaryFamily('Georgia, serif')).toBe('Georgia');
  });
});
