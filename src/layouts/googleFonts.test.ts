import { describe, expect, it } from 'vitest';
import { buildGoogleFontsHrefs, mergeFamilySpecs } from './googleFonts';

describe('mergeFamilySpecs', () => {
  it('merges the same family from different packs into the union of weights', () => {
    expect(mergeFamilySpecs(['Inter:wght@400;600', 'Inter:wght@700;400'])).toEqual(['Inter:wght@400;600;700']);
  });

  it('adds italics when any pack needs them, sorted by ital then weight', () => {
    expect(mergeFamilySpecs(['Lora:wght@600;400', 'Lora:ital,wght@1,400;0,700'])).toEqual([
      'Lora:ital,wght@0,400;0,600;0,700;1,400',
    ]);
  });

  it('keeps static families bare, and treats bare next to explicit as regular 400', () => {
    expect(mergeFamilySpecs(['Great Vibes', 'Great Vibes'])).toEqual(['Great Vibes']);
    expect(mergeFamilySpecs(['Bebas Neue', 'Bebas Neue:wght@700'])).toEqual(['Bebas Neue:wght@400;700']);
  });

  it('rejects ranges and malformed specs', () => {
    expect(() => mergeFamilySpecs(['Inter:wght@100..900'])).toThrow();
    expect(() => mergeFamilySpecs(['Inter:wdth@100'])).toThrow();
  });
});

describe('buildGoogleFontsHrefs', () => {
  it('builds one url with + for spaces and display=swap', () => {
    const [href, ...rest] = buildGoogleFontsHrefs(['Playfair Display:wght@400;700', 'Lato:wght@400']);
    expect(rest).toHaveLength(0);
    expect(href).toBe(
      'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Lato:wght@400&display=swap',
    );
  });

  it('splits into several links when over the length limit, never duplicating families', () => {
    const many = Array.from({ length: 40 }, (_, i) => `Family ${i}:wght@400;700`);
    const hrefs = buildGoogleFontsHrefs(many, 500);
    expect(hrefs.length).toBeGreaterThan(1);
    hrefs.forEach((h) => expect(h.length).toBeLessThanOrEqual(500));
    const all = hrefs.join('&');
    expect(all.match(/family=/g)).toHaveLength(40);
  });
});
