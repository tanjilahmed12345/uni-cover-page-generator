# Cover layouts

A layout is one React component that renders into a fixed **794 x 1123 px** A4 canvas (96 dpi). The
preview, gallery thumbnails and export all render that same canvas; only the scaling differs.

## Add a layout

1. Create `src/layouts/<pack>/MyLayout.tsx` (`<pack>` is `classic`, `modern`, `creative`, `minimal` or `academic`).
2. Add one entry to the array in `src/layouts/packs/<pack>.ts`. Do not edit `registry.ts`.
3. Run `npm test`. The registry, palette, font and smoke tests cover the new layout automatically.

```tsx
import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PartyGrid } from '../shared/PartyGrid';
import { textStyle } from '../shared/text';

export const MyLayout: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => (
  <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: '56px 64px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
    {v.universityName && (
      <h1
        style={{
          margin: 0,
          color: palette.primary,
          ...textStyle(data.universityName, overrides.universityName, fonts, { size: 38, family: 'heading', weight: 700, width: 666, maxLines: 2, charWidth: 0.6 }),
        }}
      >
        {data.universityName}
      </h1>
    )}
    <Logo logo={logo} visible={v.logo} />
    {v.projectTitle && (
      <h3
        style={{
          margin: 0,
          color: palette.primary,
          ...textStyle(data.projectTitle, overrides.projectTitle, fonts, { size: 32, family: 'heading', weight: 700, width: 666, maxLines: 5, maxHeight: 300, charWidth: 0.58 }),
        }}
      >
        {data.projectTitle}
      </h3>
    )}
    <PartyGrid data={data} visibility={v} palette={palette} />
    {v.submissionDate && <p style={{ margin: 0 }}>Submission Date: {data.submissionDate}</p>}
  </div>
);
```

Pack entry:

```ts
{
  id: 'classic-my-layout',            // unique, kebab-case
  name: 'My Layout',
  category: 'Classic',
  description: 'One sentence shown in the gallery tooltip.',
  tags: ['centered', 'serif'],        // searchable
  defaultPaletteId: 'academic-navy-gold',   // must exist in palettes.ts
  defaultFontPairId: 'playfair-source',     // must exist in fonts.ts
  Component: MyLayout,
},
```

## Rules

- Colours come only from `palette` (hex), fonts only from `fonts` (`heading`, `body`, optional `accent`). Use inline styles, not Tailwind classes.
- Honour every `visibility` flag (hidden content must not render; hide wrappers/rules that would be left empty) and `options.dateBorder`.
- University name and project title must go through `textStyle(...)` so the user's size/family/style overrides and the long-title fit apply.
- Never overflow the page: the canvas clips (`overflow: hidden`). Use flex columns and `minHeight: 0`.
- Helpers in `shared/`: `Field`/`FieldList`, `buildSubmittedBy/To` (`party.ts`), `PartyGrid`, `Logo`, `textStyle`/`fitFontSize`, and SVG decor (`CornerOrnament`, `Rule`, `DotRule`, `Wave`, `Dots`).
- A new palette goes in `palettes.ts` (contrast is tested); a new font pairing goes in `fonts.ts` **and** into the single Google Fonts URL in `index.html` (tested).
