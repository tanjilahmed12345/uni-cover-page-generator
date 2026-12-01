import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { CoverPageData, VisibilityState } from '@/types/cover-page';
import type { CoverLayout, FontOverride, LayoutOptions } from '@/layouts/types';
import { getPalette, palettes } from '@/layouts/palettes';
import { fontPairs, getFontPair } from '@/layouts/fonts';
import { useInView } from '@/hooks/useInView';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import ScaledCanvas from './ScaledCanvas';
import { isNewLayout } from './newLayouts';

interface LayoutThumbnailProps {
  layout: CoverLayout;
  data: CoverPageData;
  visibility: VisibilityState;
  overrides: { universityName: FontOverride; projectTitle: FontOverride };
  options: LayoutOptions;
  selected: boolean;
  onSelect: (id: string) => void;
  /** `compact` is the sidebar strip (tooltip with the description); `large` is the browse dialog card. */
  variant?: 'compact' | 'large';
}

/** Small "New" pill for layouts from the newest packs. */
export const NewBadge: React.FC<{ className?: string }> = ({ className }) => (
  <span
    className={cn(
      'rounded-full bg-gold px-1.5 py-px text-[10px] font-bold uppercase leading-4 tracking-wide text-gold-foreground shadow-sm',
      className,
    )}
  >
    New
  </span>
);

/**
 * Gallery card: the real layout component with the user's own data at its default look, scaled
 * down and rendered lazily once it nears the viewport.
 */
const LayoutThumbnail: React.FC<LayoutThumbnailProps> = ({
  layout,
  data,
  visibility,
  overrides,
  options,
  selected,
  onSelect,
  variant = 'compact',
}) => {
  const { ref, seen } = useInView<HTMLSpanElement>();
  const palette = getPalette(layout.defaultPaletteId) ?? palettes[0];
  const fonts = getFontPair(layout.defaultFontPairId) ?? fontPairs[0];
  const large = variant === 'large';
  const isNew = isNewLayout(layout);

  const button = (
    <button
      type="button"
      onClick={() => onSelect(layout.id)}
      aria-pressed={selected}
      data-layout-id={layout.id}
      aria-label={`${layout.name}, ${layout.category} layout`}
      className={cn(
        'group relative flex w-full flex-col gap-2 rounded-lg p-1.5 text-left transition-all',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background',
        selected ? 'bg-primary/10 ring-2 ring-primary' : 'hover:bg-accent',
        large && 'p-2 hover:-translate-y-0.5',
      )}
    >
      <span
        ref={ref}
        aria-hidden="true"
        className={cn(
          'pointer-events-none relative block overflow-hidden rounded-md border bg-white',
          large ? 'shadow-soft group-hover:shadow-professional' : 'shadow-soft',
        )}
      >
        {seen ? (
          <ScaledCanvas canvasProps={{ layout, data, visibility, palette, fonts, overrides, options }} />
        ) : (
          <span className="block w-full animate-pulse bg-muted" style={{ aspectRatio: '794 / 1123' }} />
        )}
        {isNew && <NewBadge className="absolute left-1.5 top-1.5" />}
        {selected && (
          <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground shadow">
            <Check className="h-3 w-3" aria-hidden="true" />
          </span>
        )}
      </span>
      <span className="min-w-0 px-0.5">
        <span className={cn('block truncate font-semibold text-foreground', large ? 'text-sm' : 'text-xs')}>{layout.name}</span>
        {large ? (
          <>
            <span className="block text-xs font-semibold text-primary">{layout.category}</span>
            <span className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{layout.description}</span>
          </>
        ) : (
          <span className="block truncate text-[11px] text-muted-foreground">{layout.category}</span>
        )}
      </span>
    </button>
  );

  // Large cards already show the description; the compact strip gets it on hover and keyboard focus.
  if (large) return button;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent side="left" className="max-w-[16rem]">
        <p className="flex items-center gap-1.5 font-semibold">
          {layout.name}
          {isNew && <NewBadge />}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">{layout.description}</p>
      </TooltipContent>
    </Tooltip>
  );
};

export default React.memo(LayoutThumbnail);
