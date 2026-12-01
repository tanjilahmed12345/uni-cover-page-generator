import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { fontPairs, getFontPair, DEFAULT_FONT_PAIR_ID, primaryFamily } from './fonts';

const indexHtml = readFileSync(resolve(__dirname, '../../index.html'), 'utf8');
const fontLinks = indexHtml.match(/fonts\.googleapis\.com\/css2\?[^"]+/g) ?? [];

describe('font pairs', () => {
  it('has unique ids and a valid default', () => {
    expect(fontPairs.length).toBeGreaterThanOrEqual(14);
    expect(new Set(fontPairs.map((f) => f.id)).size).toBe(fontPairs.length);
    expect(getFontPair(DEFAULT_FONT_PAIR_ID)).toBeDefined();
  });

  it('loads fonts with exactly one Google Fonts stylesheet using display=swap', () => {
    expect(fontLinks).toHaveLength(1);
    expect(fontLinks[0]).toContain('display=swap');
  });

  it('every family used by a pairing is requested in index.html', () => {
    const url = decodeURIComponent(fontLinks[0]).replace(/\+/g, ' ');
    for (const pair of fontPairs) {
      for (const css of [pair.heading, pair.body, pair.accent].filter(Boolean) as string[]) {
        const family = primaryFamily(css);
        expect(url, `${pair.id}: ${family}`).toContain(`family=${family}`);
      }
    }
  });

  it('keeps the font request URL reasonable', () => {
    expect(fontLinks[0].length).toBeLessThan(2000);
  });

  it('parses the primary family name', () => {
    expect(primaryFamily("'Playfair Display', Georgia, serif")).toBe('Playfair Display');
    expect(primaryFamily('Georgia, serif')).toBe('Georgia');
  });
});
