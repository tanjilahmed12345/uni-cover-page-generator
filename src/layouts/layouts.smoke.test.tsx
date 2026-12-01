import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import { layouts } from './registry';
import { getPalette, palettes } from './palettes';
import { fontPairs, getFontPair } from './fonts';
import { CoverCanvas, type CoverCanvasProps } from './CoverCanvas';
import { A4_HEIGHT, A4_WIDTH } from './constants';
import { BENGALI_COVER_DATA } from './stressData';
import { DEFAULT_COVER_DATA, DEFAULT_OVERRIDES, DEFAULT_VISIBILITY } from '@/constants/cover-page';
import type { CoverLayout } from './types';
import type { VisibilityState } from '@/types/cover-page';

const ALL_OFF = Object.fromEntries(Object.keys(DEFAULT_VISIBILITY).map((k) => [k, false])) as unknown as VisibilityState;

function propsFor(layout: CoverLayout, patch: Partial<CoverCanvasProps> = {}): CoverCanvasProps {
  return {
    layout,
    data: DEFAULT_COVER_DATA,
    visibility: DEFAULT_VISIBILITY,
    palette: getPalette(layout.defaultPaletteId)!,
    fonts: getFontPair(layout.defaultFontPairId)!,
    overrides: { ...DEFAULT_OVERRIDES },
    options: { dateBorder: false },
    ...patch,
  };
}

/**
 * Bengali text nodes that inherit letter-spacing or uppercase. Walks up from each Bengali text node and
 * takes the nearest explicit inline value, like CSS inheritance does (jsdom does not compute it).
 */
function trackedBengali(root: HTMLElement): string[] {
  const bad: string[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? '';
    if (!/[\u0980-\u09FF]/.test(text)) continue;
    let spacing = '';
    let transform = '';
    for (let el = node.parentElement; el && el !== root.parentElement; el = el.parentElement) {
      if (!spacing && el.style.letterSpacing) spacing = el.style.letterSpacing;
      if (!transform && el.style.textTransform) transform = el.style.textTransform;
    }
    const spaced = spacing !== '' && !['normal', '0', '0px', '0em'].includes(spacing);
    if (spaced || transform === 'uppercase') bad.push(`${text.slice(0, 24)} (letter-spacing: ${spacing || 'none'}, text-transform: ${transform || 'none'})`);
  }
  return bad;
}

describe.each(layouts.map((l) => [l.id, l] as const))('layout %s', (_id, layout) => {
  it('renders with default data on an exact A4 canvas', () => {
    const { container } = render(<CoverCanvas {...propsFor(layout)} />);
    const canvas = container.querySelector('[data-cover-canvas]') as HTMLElement;
    expect(canvas).not.toBeNull();
    expect(canvas.style.width).toBe(`${A4_WIDTH}px`);
    expect(canvas.style.height).toBe(`${A4_HEIGHT}px`);
    expect(canvas.textContent).toContain(DEFAULT_COVER_DATA.universityName);
    expect(canvas.textContent).toContain(DEFAULT_COVER_DATA.projectTitle);
    expect(canvas.textContent).toContain(DEFAULT_COVER_DATA.submittedBy.name);
  });

  it('renders with every visibility flag off, showing none of the hidden content', () => {
    const { container } = render(<CoverCanvas {...propsFor(layout, { visibility: ALL_OFF })} />);
    const text = container.textContent ?? '';
    expect(text).not.toContain(DEFAULT_COVER_DATA.universityName);
    expect(text).not.toContain(DEFAULT_COVER_DATA.projectTitle);
    expect(text).not.toContain(DEFAULT_COVER_DATA.submittedBy.name);
    expect(text).not.toContain(DEFAULT_COVER_DATA.submissionDate);
    expect(container.querySelector('img')).toBeNull();
  });

  it('honours each flag individually', () => {
    // The sample data repeats the university name under "Submitted To", so make it unique here.
    const data = { ...DEFAULT_COVER_DATA, universityName: 'Unique Institute of Testing' };
    const checks: [keyof VisibilityState, string][] = [
      ['universityName', data.universityName],
      ['documentType', DEFAULT_COVER_DATA.documentType],
      ['courseCode', DEFAULT_COVER_DATA.courseCode],
      ['courseTitle', DEFAULT_COVER_DATA.courseTitle],
      ['projectTitle', DEFAULT_COVER_DATA.projectTitle],
      ['submittedByName', DEFAULT_COVER_DATA.submittedBy.name],
      ['submittedById', DEFAULT_COVER_DATA.submittedBy.id],
      ['submittedToName', DEFAULT_COVER_DATA.submittedTo.name],
      ['submissionDate', DEFAULT_COVER_DATA.submissionDate],
    ];
    for (const [flag, value] of checks) {
      const only = render(<CoverCanvas {...propsFor(layout, { data, visibility: { ...ALL_OFF, [flag]: true } })} />);
      expect(only.container.textContent, `${flag} on`).toContain(value);
      only.unmount();
      const without = render(<CoverCanvas {...propsFor(layout, { data, visibility: { ...DEFAULT_VISIBILITY, [flag]: false } })} />);
      expect(without.container.textContent, `${flag} off`).not.toContain(value);
      without.unmount();
    }
  });

  it('keeps letter-spacing and uppercase off Bengali text in every field', () => {
    const { container } = render(<CoverCanvas {...propsFor(layout, { data: BENGALI_COVER_DATA })} />);
    const canvas = container.querySelector('[data-cover-canvas]') as HTMLElement;
    expect(canvas.textContent).toContain(BENGALI_COVER_DATA.projectTitle);
    expect(trackedBengali(canvas)).toEqual([]);
  });

  it('shows the logo when visible and removes it when it fails to load', () => {
    const { container } = render(<CoverCanvas {...propsFor(layout)} />);
    const img = container.querySelector('img');
    expect(img).not.toBeNull();
    fireEvent.error(img!);
    expect(container.querySelector('img')).toBeNull();
    // The rest of the cover is still there.
    expect(container.textContent).toContain(DEFAULT_COVER_DATA.projectTitle);
  });

  it('renders custom document type, overrides, empty fields, very long text, dark palette and every font pair', () => {
    const long = 'Extraordinarily Long Interdisciplinary Title '.repeat(12);
    const data = {
      ...DEFAULT_COVER_DATA,
      documentType: 'Industrial Attachment Report',
      universityName: long,
      projectTitle: long,
      courseTitle: '',
      submittedBy: { name: '', id: '', section: '', session: '', program: '' },
    };
    const dark = palettes.find((p) => p.isDark)!;
    for (const fonts of fontPairs) {
      const { container, unmount } = render(
        <CoverCanvas
          {...propsFor(layout, {
            data,
            palette: dark,
            fonts,
            overrides: {
              universityName: { size: 'xxl', family: 'mono', style: 'italic' },
              projectTitle: { size: 'xxl', family: 'sans', style: 'italic' },
            },
            options: { dateBorder: true },
          })}
        />,
      );
      expect(container.textContent).toContain('Industrial Attachment Report');
      unmount();
    }
  });
});
