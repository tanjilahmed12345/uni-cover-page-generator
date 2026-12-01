import React, { useMemo, useState } from 'react';
import { LayoutGrid, Search } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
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
    <Card className="shadow-professional">
      <CardContent className="p-6">
        <h2 className="text-heading font-semibold text-primary mb-4 flex items-center gap-2">
          <LayoutGrid className="w-5 h-5" aria-hidden="true" />
          Layouts
        </h2>

        <div className="space-y-4">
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
              className="pl-9"
              autoComplete="off"
            />
          </div>

          <div role="group" aria-label="Filter layouts by category" className="flex flex-wrap gap-2">
            {(['All', ...categories] as const).map((c) => (
              <Button
                key={c}
                type="button"
                size="sm"
                variant={category === c ? 'default' : 'outline'}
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
              className="grid max-h-[26rem] gap-2 overflow-y-auto pr-1"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(125px, 1fr))' }}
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

          <ThemePicker
            palette={palette}
            fonts={fonts}
            isLayoutDefault={isLayoutDefault}
            onSelectPalette={onSelectPalette}
            onSelectFontPair={onSelectFontPair}
            onResetToLayoutDefault={onResetToLayoutDefault}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default LayoutGallery;
