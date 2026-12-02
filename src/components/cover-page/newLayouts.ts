import type { CoverLayout, LayoutCategory } from '@/layouts/types';

/**
 * Packs that were added most recently get a "New" badge in the galleries. Change this list when a
 * newer pack ships (it is purely presentational).
 */
export const NEW_PACK_CATEGORIES: readonly LayoutCategory[] = [
  'Elegant',
  'Bold',
  'Geometric',
  'Editorial',
  'Nature',
  'Tech',
  'Heritage',
  'Retro',
  'Corporate',
  'Playful',
  'Science',
];

export function isNewLayout(layout: CoverLayout): boolean {
  return NEW_PACK_CATEGORIES.includes(layout.category);
}
