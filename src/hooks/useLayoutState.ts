import { useCallback, useMemo, useState } from 'react';
import type { CoverLayout, FontPair, Palette } from '@/layouts/types';
import { DEFAULT_LAYOUT_ID, getLayout, layouts } from '@/layouts/registry';
import { getPalette, palettes } from '@/layouts/palettes';
import { fontPairs, getFontPair } from '@/layouts/fonts';
import type { PersistedState } from '@/lib/persistence';

/** Selected layout, palette and font pairing. Choosing a layout applies that layout's defaults. */
export function useLayoutState(initial?: PersistedState | null) {
  const [layoutId, setLayoutId] = useState<string>(initial?.layoutId ?? DEFAULT_LAYOUT_ID);
  const [paletteId, setPaletteId] = useState<string>(initial?.paletteId ?? getLayout(layoutId)!.defaultPaletteId);
  const [fontPairId, setFontPairId] = useState<string>(initial?.fontPairId ?? getLayout(layoutId)!.defaultFontPairId);

  const layout: CoverLayout = getLayout(layoutId) ?? layouts[0];
  const palette: Palette = getPalette(paletteId) ?? palettes[0];
  const fonts: FontPair = getFontPair(fontPairId) ?? fontPairs[0];

  const selectLayout = useCallback((id: string) => {
    const next = getLayout(id);
    if (!next) return;
    setLayoutId(next.id);
    setPaletteId(next.defaultPaletteId);
    setFontPairId(next.defaultFontPairId);
  }, []);

  const resetToLayoutDefault = useCallback(() => {
    setPaletteId(layout.defaultPaletteId);
    setFontPairId(layout.defaultFontPairId);
  }, [layout]);

  const isLayoutDefault = useMemo(
    () => paletteId === layout.defaultPaletteId && fontPairId === layout.defaultFontPairId,
    [paletteId, fontPairId, layout],
  );

  /** Back to the first layout with its defaults (used by "Reset all"). */
  const resetAll = useCallback(() => selectLayout(DEFAULT_LAYOUT_ID), [selectLayout]);

  return {
    layoutId: layout.id,
    layout,
    paletteId: palette.id,
    palette,
    fontPairId: fonts.id,
    fonts,
    selectLayout,
    setPaletteId,
    setFontPairId,
    resetToLayoutDefault,
    isLayoutDefault,
    resetAll,
  };
}
