import { describe, expect, it } from 'vitest';
import { layouts } from './registry';
import { palettes } from './palettes';
import { fontPairs } from './fonts';
import { classicLayouts } from './packs/classic';
import { modernLayouts } from './packs/modern';
import { creativeLayouts } from './packs/creative';
import { minimalLayouts } from './packs/minimal';
import { academicLayouts } from './packs/academic';
import { classicPalettes } from './palettes/classic';
import { modernPalettes } from './palettes/modern';
import { creativePalettes } from './palettes/creative';
import { minimalPalettes } from './palettes/minimal';
import { academicPalettes } from './palettes/academic';
import { classicPairs } from './fontpairs/classic';
import { modernPairs } from './fontpairs/modern';
import { creativePairs } from './fontpairs/creative';
import { minimalPairs } from './fontpairs/minimal';
import { academicPairs } from './fontpairs/academic';

const packs = {
  classic: { layouts: classicLayouts, palettes: classicPalettes, pairs: classicPairs },
  modern: { layouts: modernLayouts, palettes: modernPalettes, pairs: modernPairs },
  creative: { layouts: creativeLayouts, palettes: creativePalettes, pairs: creativePairs },
  minimal: { layouts: minimalLayouts, palettes: minimalPalettes, pairs: minimalPairs },
  academic: { layouts: academicLayouts, palettes: academicPalettes, pairs: academicPairs },
} as const;

function duplicates(ids: string[]): string[] {
  const seen = new Set<string>();
  return ids.filter((id) => (seen.has(id) ? true : (seen.add(id), false)));
}

describe('ids across layouts, palettes and font pairs', () => {
  it('has no duplicate ids within each collection', () => {
    expect(duplicates(layouts.map((l) => l.id))).toEqual([]);
    expect(duplicates(palettes.map((p) => p.id))).toEqual([]);
    expect(duplicates(fontPairs.map((f) => f.id))).toEqual([]);
  });

  it('has no id shared between a layout, a palette and a font pair', () => {
    const all = [...layouts.map((l) => l.id), ...palettes.map((p) => p.id), ...fontPairs.map((f) => f.id)];
    expect(duplicates(all)).toEqual([]);
  });

  it.each(Object.entries(packs))('%s pack ids are prefixed with the pack name', (pack, content) => {
    const prefix = `${pack}-`;
    for (const l of content.layouts) {
      expect(l.id.startsWith(prefix), `layout ${l.id}`).toBe(true);
      expect(l.category.toLowerCase(), `layout ${l.id} category`).toBe(pack);
    }
    for (const p of content.palettes) expect(p.id.startsWith(prefix), `palette ${p.id}`).toBe(true);
    for (const f of content.pairs) expect(f.id.startsWith(prefix), `font pair ${f.id}`).toBe(true);
  });
});
