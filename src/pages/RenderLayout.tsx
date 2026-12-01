import React from 'react';
import { CoverCanvas } from '@/layouts/CoverCanvas';
import { DEFAULT_LAYOUT_ID, getLayout, layouts } from '@/layouts/registry';
import { getPalette } from '@/layouts/palettes';
import { getFontPair } from '@/layouts/fonts';
import { BENGALI_COVER_DATA, STRESS_COVER_DATA } from '@/layouts/stressData';
import { DEFAULT_COVER_DATA, DEFAULT_OVERRIDES, DEFAULT_VISIBILITY } from '@/constants/cover-page';

/**
 * Debug/test route: `/?render=1&layout=<id>[&palette=<id>][&fonts=<id>][&stress=1|&sample=bn]`.
 * Renders one layout at its native 794x1123 size at the top-left of an unstyled page, ignoring any
 * saved draft, so scripts/check-layout-overflow.mjs can measure it. The wrapper carries `data-layout-ids` so the script can discover every registered layout.
 */
const RenderLayout: React.FC<{ params: URLSearchParams }> = ({ params }) => {
  const layout = getLayout(params.get('layout') ?? DEFAULT_LAYOUT_ID) ?? layouts[0];
  const palette = getPalette(params.get('palette')) ?? getPalette(layout.defaultPaletteId)!;
  const fonts = getFontPair(params.get('fonts')) ?? getFontPair(layout.defaultFontPairId)!;
  const stress = params.get('stress') === '1';
  // `sample=bn` fills every field with Bengali (conjuncts, vowel signs, Bengali digits).
  const data = params.get('sample') === 'bn' ? BENGALI_COVER_DATA : stress ? STRESS_COVER_DATA : DEFAULT_COVER_DATA;
  return (
    <div data-layout-ids={layouts.map((l) => l.id).join(',')} style={{ position: 'absolute', top: 0, left: 0, background: '#fff' }}>
      <CoverCanvas
        layout={layout}
        data={data}
        visibility={DEFAULT_VISIBILITY}
        palette={palette}
        fonts={fonts}
        overrides={{ ...DEFAULT_OVERRIDES }}
        options={{ dateBorder: params.get('dateBorder') === '1' }}
      />
    </div>
  );
};

export default RenderLayout;
