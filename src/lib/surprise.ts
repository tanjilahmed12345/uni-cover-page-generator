import { layouts } from '@/layouts/registry';
import { palettes } from '@/layouts/palettes';

export interface Surprise {
  layoutId: string;
  paletteId: string;
}

/**
 * "Surprise me": a random layout (never the current one) with a random palette. Dark palettes are
 * only used with layouts that declare `supportsDark`, so the result always looks intentional.
 * `random` is injectable for tests.
 */
export function pickSurprise(currentLayoutId: string, random: () => number = Math.random): Surprise {
  const pick = <T,>(items: T[]): T => items[Math.min(items.length - 1, Math.floor(random() * items.length))];
  const candidates = layouts.filter((l) => l.id !== currentLayoutId);
  const layout = pick(candidates.length ? candidates : layouts);
  const usable = palettes.filter((p) => !p.isDark || layout.supportsDark);
  const palette = pick(usable.length ? usable : palettes);
  return { layoutId: layout.id, paletteId: palette.id };
}
