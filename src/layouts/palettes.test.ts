import { describe, expect, it } from 'vitest';
import { palettes, getPalette, DEFAULT_PALETTE_ID } from './palettes';
import { contrastRatio, relativeLuminance } from '@/lib/color';

const HEX = /^#[0-9a-f]{6}$/i;

describe('palettes', () => {
  it('has about 20 palettes with unique ids and a valid default', () => {
    expect(palettes.length).toBeGreaterThanOrEqual(20);
    expect(new Set(palettes.map((p) => p.id)).size).toBe(palettes.length);
    expect(getPalette(DEFAULT_PALETTE_ID)).toBeDefined();
  });

  it('uses 6-digit hex for every colour', () => {
    for (const p of palettes) {
      for (const key of ['primary', 'secondary', 'accent', 'ink', 'muted', 'paper', 'paperAlt', 'onPrimary'] as const) {
        expect(p[key], `${p.id}.${key}`).toMatch(HEX);
      }
    }
  });

  it.each(palettes.map((p) => [p.id, p] as const))('%s has readable contrast', (_id, p) => {
    expect(contrastRatio(p.ink, p.paper), 'ink/paper').toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(p.onPrimary, p.primary), 'onPrimary/primary').toBeGreaterThanOrEqual(4.5);
    // Layouts draw headings and secondary text in these colours directly on the paper.
    expect(contrastRatio(p.primary, p.paper), 'primary/paper').toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(p.muted, p.paper), 'muted/paper').toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(p.ink, p.paperAlt), 'ink/paperAlt').toBeGreaterThanOrEqual(4.5);
  });

  it('flags dark palettes consistently with their paper colour', () => {
    for (const p of palettes) {
      expect(p.isDark, p.id).toBe(relativeLuminance(p.paper) < 0.18);
    }
    expect(palettes.some((p) => p.isDark)).toBe(true);
  });
});
