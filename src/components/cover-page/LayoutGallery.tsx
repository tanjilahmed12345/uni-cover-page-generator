import React, { useMemo, useState } from 'react';
import { LayoutGrid, Search, Shuffle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { TooltipProvider } from '@/components/ui/tooltip';
import type { CoverPageData, VisibilityState } from '@/types/cover-page';
import type { FontOverride, FontPair, LayoutCategory, LayoutOptions, Palette } from '@/layouts/types';
import { LAYOUT_CATEGORIES, layouts, searchLayouts } from '@/layouts/registry';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import LayoutThumbnail from './LayoutThumbnail';
import ThemePicker from './ThemePicker';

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
}) => {
  const [category, setCategory] = useState<LayoutCategory | 'All'>('All');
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
  const results = useMemo(() => searchLayouts(query, category), [query, category]);
  const current = layouts.find((l) => l.id === layoutId);

  return (
    <TooltipProvider delayDuration={200}>
      <section aria-label="Layouts and theme" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold tracking-tight text-foreground">
            <LayoutGrid className="h-4 w-4 text-primary" aria-hidden="true" />
            Layouts
          </h2>
          <span className="text-xs text-muted-foreground">{layouts.length} total</span>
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

          <div role="group" aria-label="Filter layouts by category" className="flex flex-wrap gap-1.5">
            {(['All', ...categories] as const).map((c) => (
              <Button
                key={c}
                type="button"
                size="sm"
                variant={category === c ? 'default' : 'outline'}
                className="h-7 rounded-full px-3 text-xs"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
              </Button>
            ))}
          </div>

          <p className="text-xs text-muted-foreground" role="status" aria-live="polite">
            {results.length === 0
              ? 'No layouts match your search.'
              : `${results.length} layout${results.length === 1 ? '' : 's'}${current ? `. Selected: ${current.name}` : ''}`}
          </p>

          {results.length > 0 ? (
            <div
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
                />
              ))}
            </div>
          ) : (
            <div className="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
              <p>Nothing found for &ldquo;{query}&rdquo;.</p>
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
