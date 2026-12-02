import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LayoutGrid, Search, Shuffle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { TooltipProvider } from '@/components/ui/tooltip';
import type { CoverPageData, VisibilityState } from '@/types/cover-page';
import type { FontOverride, FontPair, LayoutOptions, Palette } from '@/layouts/types';
import { LAYOUT_CATEGORIES, layouts } from '@/layouts/registry';
import { useFavouriteLayouts } from '@/hooks/useFavouriteLayouts';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import LayoutThumbnail from './LayoutThumbnail';
import ThemePicker from './ThemePicker';
import CategoryChips from './CategoryChips';
import { filterLayouts, type LayoutFilter } from './layoutFilter';

interface LayoutGalleryProps {
  data: CoverPageData;
  visibility: VisibilityState;
  overrides: { universityName: FontOverride; projectTitle: FontOverride };
  dateBorder: boolean;
  layoutId: string;
  palette: Palette;
  fonts: FontPair;
  isLayoutDefault: boolean;
  onSelectLayout: (id: string) => void;
  onSelectPalette: (id: string) => void;
  onSelectFontPair: (id: string) => void;
  onResetToLayoutDefault: () => void;
  /** Opens the "Browse all layouts" dialog. The button is hidden when omitted. */
  onBrowse?: () => void;
  /** Picks a random layout and palette. The button is hidden when omitted. */
  onShuffle?: () => void;
  /** Called with the ids currently listed (after search, category and favourites), in display order. */
  onVisibleIdsChange?: (ids: string[]) => void;
}

const LayoutGallery: React.FC<LayoutGalleryProps> = ({
  data,
  visibility,
  overrides,
  dateBorder,
  layoutId,
  palette,
  fonts,
  isLayoutDefault,
  onSelectLayout,
  onSelectPalette,
  onSelectFontPair,
  onResetToLayoutDefault,
  onBrowse,
  onShuffle,
  onVisibleIdsChange,
}) => {
  const [category, setCategory] = useState<LayoutFilter>('All');
  const [query, setQuery] = useState('');

  // Every thumbnail renders a whole cover, so update them 250 ms after the user stops changing things.
  const thumbData = useDebouncedValue(data);
  const thumbVisibility = useDebouncedValue(visibility);
  const thumbOverrides = useDebouncedValue(overrides);
  const thumbDateBorder = useDebouncedValue(dateBorder);
  const options = useMemo<LayoutOptions>(() => ({ dateBorder: thumbDateBorder }), [thumbDateBorder]);

  const categories = useMemo(
    () => LAYOUT_CATEGORIES.filter((c) => layouts.some((l) => l.category === c)),
    [],
  );
  const { favouriteIds, isFavourite, toggleFavourite } = useFavouriteLayouts();
  const filters = useMemo<LayoutFilter[]>(() => ['All', 'Favourites', ...categories], [categories]);
  // Counts follow the search box, so a chip never promises layouts the query would hide.
  const counts = useMemo(() => {
    const result: Record<string, number> = {};
    for (const f of filters) result[f] = filterLayouts(query, f, favouriteIds).length;
    return result;
  }, [filters, query, favouriteIds]);
  const results = useMemo(() => filterLayouts(query, category, favouriteIds), [query, category, favouriteIds]);

  // Keep the selected thumbnail visible when the layout changes from elsewhere (arrows, shortcuts).
  const gridRef = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    const cards = gridRef.current?.querySelectorAll<HTMLElement>('[data-layout-id]');
    const el = cards && Array.from(cards).find((c) => c.dataset.layoutId === layoutId);
    el?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  }, [layoutId]);

  useEffect(() => {
    onVisibleIdsChange?.(results.map((l) => l.id));
  }, [results, onVisibleIdsChange]);
  const current = layouts.find((l) => l.id === layoutId);

  return (
    <TooltipProvider delayDuration={200}>
      <section aria-label="Layouts and theme" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold tracking-tight text-foreground">
            <LayoutGrid className="h-4 w-4 text-primary" aria-hidden="true" />
            Layouts
          </h2>
          <span className="text-xs text-muted-foreground">{layouts.length} layouts in total</span>
        </div>

        {(onBrowse || onShuffle) && (
          <div className="grid grid-cols-2 gap-2">
            {onBrowse && (
              <Button type="button" size="sm" onClick={onBrowse} className="font-semibold">
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                Browse all layouts
              </Button>
            )}
            {onShuffle && (
              <Button type="button" size="sm" variant="outline" onClick={onShuffle} className="font-semibold">
                <Shuffle className="h-4 w-4" aria-hidden="true" />
                Surprise me
              </Button>
            )}
          </div>
        )}

        <div className="space-y-3 rounded-xl border bg-card p-3 shadow-soft">
          <div className="relative">
            <Label htmlFor="layout-search" className="sr-only">
              Search layouts by name or tag
            </Label>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              id="layout-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search layouts (name or tag)"
              className="h-9 pl-9"
              autoComplete="off"
            />
          </div>

          <CategoryChips filters={filters} active={category} counts={counts} onChange={setCategory} />

          <p className="text-xs text-muted-foreground" role="status" aria-live="polite">
            {results.length === 0
              ? 'No layouts match your search.'
              : `${results.length} layout${results.length === 1 ? '' : 's'}${current ? `. Selected: ${current.name}` : ''}`}
          </p>

          {results.length > 0 ? (
            <div
              ref={gridRef}
              className="app-scroll grid max-h-[24rem] gap-1 overflow-y-auto pr-1 lg:max-h-[22rem]"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(84px, 1fr))' }}
            >
              {results.map((layout) => (
                <LayoutThumbnail
                  key={layout.id}
                  layout={layout}
                  data={thumbData}
                  visibility={thumbVisibility}
                  overrides={thumbOverrides}
                  options={options}
                  selected={layout.id === layoutId}
                  onSelect={onSelectLayout}
                  favourite={isFavourite(layout.id)}
                  onToggleFavourite={toggleFavourite}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
              {category === 'Favourites' && !query.trim() ? (
                <p>No favourites yet. Tap the heart on a layout to save it here.</p>
              ) : (
                <p>Nothing found for &ldquo;{query}&rdquo;.</p>
              )}
              <Button
                type="button"
                variant="link"
                size="sm"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
              >
                Clear search and filters
              </Button>
            </div>
          )}
        </div>

        <ThemePicker
          palette={palette}
          fonts={fonts}
          isLayoutDefault={isLayoutDefault}
          onSelectPalette={onSelectPalette}
          onSelectFontPair={onSelectFontPair}
          onResetToLayoutDefault={onResetToLayoutDefault}
        />
      </section>
    </TooltipProvider>
  );
};

export default LayoutGallery;
