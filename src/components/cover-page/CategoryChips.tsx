import React, { useEffect, useRef } from 'react';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LayoutFilter } from './layoutFilter';

interface CategoryChipsProps {
  /** Chips in display order (including "All" and "Favourites"). */
  filters: readonly LayoutFilter[];
  active: LayoutFilter;
  counts: Record<string, number>;
  onChange: (filter: LayoutFilter) => void;
}

/**
 * One horizontally scrollable row of filter chips with counts. Every chip is a real button (Tab
 * and Enter/Space work), and the active chip is scrolled into view so it never hides off-screen.
 */
const CategoryChips: React.FC<CategoryChipsProps> = ({ filters, active, counts, onChange }) => {
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // "nearest" on both axes so only the chip row scrolls, not the page.
    activeRef.current?.scrollIntoView?.({ inline: 'nearest', block: 'nearest' });
  }, [active]);

  return (
    <div
      role="group"
      aria-label="Filter layouts by category"
      className="app-scroll -mx-1 flex flex-nowrap gap-1.5 overflow-x-auto px-1 pb-1.5"
    >
      {filters.map((f) => {
        const isActive = f === active;
        return (
          <button
            key={f}
            ref={isActive ? activeRef : undefined}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(f)}
            className={cn(
              'inline-flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-xs font-medium transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background',
              isActive
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground',
            )}
          >
            {f === 'Favourites' && <Heart className="h-3 w-3" aria-hidden="true" />}
            {f}
            <span
              className={cn(
                'rounded-full px-1.5 text-[10px] font-semibold tabular-nums',
                isActive ? 'bg-primary-foreground/20' : 'bg-muted text-muted-foreground',
              )}
            >
              {counts[f] ?? 0}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoryChips;
