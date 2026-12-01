import React from 'react';
import { cn } from '@/lib/utils';
import type { CoverPageData, VisibilityState } from '@/types/cover-page';
import type { CoverLayout, FontOverride, LayoutOptions } from '@/layouts/types';
import { getPalette, palettes } from '@/layouts/palettes';
import { fontPairs, getFontPair } from '@/layouts/fonts';
import { useInView } from '@/hooks/useInView';
import ScaledCanvas from './ScaledCanvas';

interface LayoutThumbnailProps {
  layout: CoverLayout;
  data: CoverPageData;
  visibility: VisibilityState;
  overrides: { universityName: FontOverride; projectTitle: FontOverride };
  options: LayoutOptions;
  selected: boolean;
  onSelect: (id: string) => void;
}

/**
 * Gallery card: the real layout component with the user's own data at its default look, scaled
 * down (about 0.22) and rendered lazily once it nears the viewport.
 */
const LayoutThumbnail: React.FC<LayoutThumbnailProps> = ({
  layout,
  data,
  visibility,
  overrides,
  options,
  selected,
  onSelect,
}) => {
  const { ref, seen } = useInView<HTMLSpanElement>();
  const palette = getPalette(layout.defaultPaletteId) ?? palettes[0];
  const fonts = getFontPair(layout.defaultFontPairId) ?? fontPairs[0];

  return (
    <button
      type="button"
      onClick={() => onSelect(layout.id)}
      aria-pressed={selected}
      data-layout-id={layout.id}
      aria-label={`${layout.name}, ${layout.category} layout`}
      title={layout.description}
      className={cn(
        'group flex flex-col gap-2 rounded-md p-1.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        selected ? 'bg-primary/10 ring-2 ring-primary' : 'hover:bg-muted',
      )}
    >
      <span
        ref={ref}
        aria-hidden="true"
        className="pointer-events-none block overflow-hidden rounded-sm border bg-white shadow-soft"
      >
        {seen ? (
          <ScaledCanvas canvasProps={{ layout, data, visibility, palette, fonts, overrides, options }} />
        ) : (
          <span className="block w-full animate-pulse bg-muted" style={{ aspectRatio: '794 / 1123' }} />
        )}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium text-foreground">{layout.name}</span>
        <span className="block text-xs text-muted-foreground">{layout.category}</span>
      </span>
    </button>
  );
};

export default React.memo(LayoutThumbnail);
