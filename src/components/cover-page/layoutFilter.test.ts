import { describe, expect, it } from 'vitest';
import { layouts } from '@/layouts/registry';
import { filterLayouts, navigationList, stepLayoutId } from './layoutFilter';

describe('filterLayouts', () => {
  it('filters by category, search and favourites together', () => {
    const favs = [layouts[0].id, layouts[1].id];
    expect(filterLayouts('', 'All', favs)).toHaveLength(layouts.length);
    expect(filterLayouts('', 'Favourites', favs).map((l) => l.id)).toEqual(favs);
    expect(filterLayouts('', 'Favourites', [])).toEqual([]);
    expect(filterLayouts(layouts[0].name, 'Favourites', favs).map((l) => l.id)).toContain(layouts[0].id);
    expect(filterLayouts('', 'Modern', favs).every((l) => l.category === 'Modern')).toBe(true);
  });
});

describe('layout stepping', () => {
  const list = ['a', 'b', 'c'];
  it('steps and wraps in both directions', () => {
    expect(stepLayoutId(list, 'a', 1)).toBe('b');
    expect(stepLayoutId(list, 'c', 1)).toBe('a');
    expect(stepLayoutId(list, 'a', -1)).toBe('c');
    expect(stepLayoutId(list, 'b', -1)).toBe('a');
  });
  it('handles an unknown current id and an empty list', () => {
    expect(stepLayoutId(list, 'zzz', 1)).toBe('a');
    expect(stepLayoutId(list, 'zzz', -1)).toBe('c');
    expect(stepLayoutId([], 'a', 1)).toBeUndefined();
  });
  it('uses the filtered list when it holds the current layout, else the registry order', () => {
    const id = layouts[1].id;
    expect(navigationList([layouts[0].id, id], id)).toEqual([layouts[0].id, id]);
    expect(navigationList([layouts[0].id], id)).toEqual(layouts.map((l) => l.id));
    expect(navigationList([], id)).toEqual(layouts.map((l) => l.id));
  });
});
