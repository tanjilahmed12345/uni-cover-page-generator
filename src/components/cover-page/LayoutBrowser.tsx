import React, { useMemo, useRef, useState } from 'react';
import { Heart, Search, Shuffle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { CoverPageData, VisibilityState } from '@/types/cover-page';
import type { FontOverride, LayoutOptions } from '@/layouts/types';
import { LAYOUT_CATEGORIES, layouts } from '@/layouts/registry';
import { useFavouriteLayouts } from '@/hooks/useFavouriteLayouts';
import LayoutThumbnail from './LayoutThumbnail';
import { filterLayouts, type LayoutFilter } from './layoutFilter';

interface LayoutBrowserProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: CoverPageData;
  visibility: VisibilityState;
  overrides: { universityName: FontOverride; projectTitle: FontOverride };
  options: LayoutOptions;
  layoutId: string;
  onSelectLayout: (id: string) => void;
  onShuffle?: () => void;
  /** The control that opened the dialog; it gets focus back when the dialog closes. */
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

type Category = LayoutFilter;

/**
 * "Browse all layouts" dialog: large live thumbnails, category tabs with counts and search.
 * Choosing a layout applies it and closes the dialog. Esc and the close button dismiss it.
 */
const LayoutBrowser: React.FC<LayoutBrowserProps> = ({
  open,
  onOpenChange,
  data,
  visibility,
  overrides,
  options,
  layoutId,
  onSelectLayout,
  onShuffle,
  returnFocusRef,
}) => {
  const [category, setCategory] = useState<Category>('All');
  const [query, setQuery] = useState('');
  const contentRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => LAYOUT_CATEGORIES.filter((c) => layouts.some((l) => l.category === c)), []);
  const { favouriteIds, isFavourite, toggleFavourite } = useFavouriteLayouts();
  const filters = useMemo<Category[]>(() => ['All', 'Favourites', ...categories], [categories]);
  // Counts follow the search box, so a tab never promises layouts the query would hide.
  const counts = useMemo(() => {
    const result: Record<string, number> = {};
    for (const f of filters) result[f] = filterLayouts(query, f, favouriteIds).length;
    return result;
  }, [query, filters, favouriteIds]);
  const results = useMemo(() => filterLayouts(query, category, favouriteIds), [query, category, favouriteIds]);

  const choose = (id: string) => {
    onSelectLayout(id);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        ref={contentRef}
        onOpenAutoFocus={(e) => {
          // Focus the dialog itself (not the first button, and not the search box, which would raise a phone keyboard).
          e.preventDefault();
          contentRef.current?.focus();
        }}
        onCloseAutoFocus={(e) => {
          const opener = returnFocusRef?.current;
          if (opener && opener.isConnected) {
            e.preventDefault();
            opener.focus();
          }
        }}
        className="flex h-[92dvh] w-[calc(100vw-1.5rem)] max-w-6xl flex-col gap-0 focus:outline-none overflow-hidden rounded-xl p-0 sm:rounded-2xl">
        <Tabs value={category} onValueChange={(v) => setCategory(v as Category)} className="flex min-h-0 flex-1 flex-col">
          <div className="space-y-3 border-b px-4 pb-3 pt-4 sm:px-6 sm:pt-5">
            <div className="flex flex-wrap items-end justify-between gap-3 pr-8">
              <div>
                <DialogTitle className="text-lg">Browse all layouts</DialogTitle>
                <DialogDescription className="sr-only mt-1 sm:not-sr-only">
                  {layouts.length} layouts shown with your own details. Pick one to apply it; you can change colours and fonts afterwards.
                </DialogDescription>
              </div>
              {onShuffle && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    onShuffle();
                    onOpenChange(false);
                  }}
                >
                  <Shuffle className="h-4 w-4" aria-hidden="true" />
                  Surprise me
                </Button>
              )}
            </div>

            <div className="relative">
              <Label htmlFor="browser-search" className="sr-only">
                Search all layouts by name or tag
              </Label>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                id="browser-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, style or tag (serif, dark...)"
                className="pl-9"
                autoComplete="off"
              />
            </div>

            <div>
              <TabsList className="app-scroll h-auto w-full flex-nowrap justify-start gap-1 overflow-x-auto bg-secondary p-1">
                {filters.map((c) => (
                  <TabsTrigger key={c} value={c} className="shrink-0 gap-1.5 px-3 py-1.5">
                    {c === 'Favourites' && <Heart className="h-3.5 w-3.5" aria-hidden="true" />}
                    {c}
                    <span className="rounded-full bg-background/70 px-1.5 text-[11px] font-semibold tabular-nums text-muted-foreground">
                      {counts[c]}
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          </div>

          {/* One panel for the active tab; its content is the grid. */}
          <TabsContent
            value={category}
            className="app-scroll mt-0 min-h-0 flex-1 overflow-y-auto bg-muted/40 px-4 py-4 sm:px-6"
            data-testid="browser-grid"
          >
            <p className="sr-only" role="status" aria-live="polite">
              {results.length === 0 ? 'No layouts match your search.' : `${results.length} layouts shown`}
            </p>
            {results.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:[grid-template-columns:repeat(auto-fill,minmax(12rem,1fr))]">
                {results.map((layout) => (
                  <LayoutThumbnail
                    key={layout.id}
                    layout={layout}
                    variant="large"
                    data={data}
                    visibility={visibility}
                    overrides={overrides}
                    options={options}
                    selected={layout.id === layoutId}
                    onSelect={choose}
                    favourite={isFavourite(layout.id)}
                    onToggleFavourite={toggleFavourite}
                  />
                ))}
              </div>
            ) : (
              <div className="mx-auto mt-10 max-w-sm rounded-xl border border-dashed bg-card p-8 text-center text-sm text-muted-foreground">
                {category === 'Favourites' && !query.trim() ? (
                  <>
                    <p className="font-semibold text-foreground">No favourites yet.</p>
                    <p className="mt-1">Tap the heart on any layout to save it here.</p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-foreground">No layouts match &ldquo;{query}&rdquo;.</p>
                    <p className="mt-1">Try a different word, or clear the search.</p>
                  </>
                )}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={() => {
                    setQuery('');
                    setCategory('All');
                  }}
                >
                  Clear search and filters
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default LayoutBrowser;
