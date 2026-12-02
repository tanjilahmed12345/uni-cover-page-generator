import type { CoverLayout, LayoutCategory } from '@/layouts/types';
import { layouts, searchLayouts } from '@/layouts/registry';

export type LayoutFilter = LayoutCategory | 'All' | 'Favourites';

/** Search plus category, or the favourites list when the "Favourites" chip is active. */
export function filterLayouts(query: string, filter: LayoutFilter, favouriteIds: readonly string[]): CoverLayout[] {
  if (filter === 'Favourites') return searchLayouts(query, 'All').filter((l) => favouriteIds.includes(l.id));
  return searchLayouts(query, filter);
}

/**
 * The list "Previous / Next layout" steps through: the gallery's current results when they contain
 * the selected layout, otherwise the whole registry order.
 */
export function navigationList(filteredIds: readonly string[], currentId: string): readonly string[] {
  if (filteredIds.includes(currentId)) return filteredIds;
  return layouts.map((l) => l.id);
}

/** Neighbour of `currentId` in `list`, wrapping around. Returns undefined for an empty list. */
export function stepLayoutId(list: readonly string[], currentId: string, direction: 1 | -1): string | undefined {
  if (list.length === 0) return undefined;
  const index = list.indexOf(currentId);
  if (index === -1) return direction === 1 ? list[0] : list[list.length - 1];
  return list[(index + direction + list.length) % list.length];
}
