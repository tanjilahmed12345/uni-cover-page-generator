import React, { useCallback, useMemo, useState } from 'react';
import type { CoverPageData, VisibilityState } from '@/types/cover-page';
import { A4_HEIGHT, A4_WIDTH } from './constants';
import type { CoverLayout, FontOverride, FontPair, LayoutOptions, LogoProps, Palette } from './types';

export interface CoverCanvasProps {
  layout: CoverLayout;
  data: CoverPageData;
  visibility: VisibilityState;
  palette: Palette;
  fonts: FontPair;
  overrides: { universityName: FontOverride; projectTitle: FontOverride };
  options: LayoutOptions;
}

/**
 * The fixed 794x1123 px A4 box a layout renders into. Used for the live preview, gallery thumbnails
 * and the offscreen export copy, so all three are pixel-identical apart from scaling.
 */
export const CoverCanvas = React.forwardRef<HTMLDivElement, CoverCanvasProps>(function CoverCanvas(
  { layout, data, visibility, palette, fonts, overrides, options },
  ref,
) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const onError = useCallback(() => setFailedUrl(data.logoUrl), [data.logoUrl]);

  const logo: LogoProps = useMemo(
    () => ({
      url: data.logoUrl,
      width: data.logoWidth,
      height: data.logoHeight,
      error: failedUrl === data.logoUrl,
      onError,
    }),
    [data.logoUrl, data.logoWidth, data.logoHeight, failedUrl, onError],
  );

  const { Component } = layout;
  return (
    <div
      ref={ref}
      data-cover-canvas={layout.id}
      style={{
        position: 'relative',
        width: A4_WIDTH,
        height: A4_HEIGHT,
        overflow: 'hidden',
        boxSizing: 'border-box',
        background: palette.paper,
        color: palette.ink,
        fontFamily: fonts.body,
        lineHeight: 1.4,
        textAlign: 'left',
      }}
    >
      <Component
        data={data}
        visibility={visibility}
        palette={palette}
        fonts={fonts}
        overrides={overrides}
        logo={logo}
        options={options}
      />
    </div>
  );
});
