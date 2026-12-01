import { describe, expect, it } from 'vitest';
import { DEFAULT_LAYOUT_ID, LAYOUT_CATEGORIES, getLayout, layouts, searchLayouts } from './registry';
import { getPalette } from './palettes';
import { getFontPair } from './fonts';

describe('layout registry', () => {
  it('has at least the three ported layouts', () => {
    expect(layouts.length).toBeGreaterThanOrEqual(3);
    expect(getLayout(DEFAULT_LAYOUT_ID)).toBeDefined();
  });

  it('has unique, url-safe ids', () => {
    const ids = layouts.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    ids.forEach((id) => expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });

  it('references only existing default palettes and font pairs', () => {
    for (const l of layouts) {
      expect(getPalette(l.defaultPaletteId), `${l.id} palette ${l.defaultPaletteId}`).toBeDefined();
      expect(getFontPair(l.defaultFontPairId), `${l.id} font pair ${l.defaultFontPairId}`).toBeDefined();
    }
  });

  it('has complete metadata and a valid category', () => {
    for (const l of layouts) {
      expect(l.name.trim()).not.toBe('');
      expect(l.description.trim()).not.toBe('');
      expect(l.tags.length).toBeGreaterThan(0);
      expect(LAYOUT_CATEGORIES).toContain(l.category);
      expect(typeof l.Component).toBe('function');
    }
  });

  it('searches by name, tag and category', () => {
    expect(searchLayouts('')).toHaveLength(layouts.length);
    expect(searchLayouts('sidebar').map((l) => l.id)).toContain('modern-grid');
    expect(searchLayouts('CENTERED').map((l) => l.id)).toContain('classic-centered');
    expect(searchLayouts('', 'Modern').every((l) => l.category === 'Modern')).toBe(true);
    expect(searchLayouts('zzzz-no-such-thing')).toHaveLength(0);
  });
});
