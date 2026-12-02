# Cover layouts

A layout is one React component that renders into a fixed **794 x 1123 px** A4 canvas (96 dpi). The
preview, gallery thumbnails and export all render that same canvas; only the scaling differs.
Thumbnails show the layout at about 0.22 scale with **its default palette and default font pair**,
using the user's own data, so the default palette/fonts must make the layout look good on their own.

## Who owns what (avoids merge conflicts between pack coders)

Orchestrator-owned, do **not** edit in a pack task:
`registry.ts`, `types.ts`, `shared/*`, `palettes.ts`, `fonts.ts`, `googleFonts.ts`, `palettes/core.ts`,
`fontpairs/core.ts`, `index.html`, `vite.config.ts`.

A pack coder touches **only** these files (replace `<pack>` with any pack name: `classic`, `modern`, `creative`, `elegant`, `bold`, `geometric`, `editorial`, `nature`, `tech`, `heritage`, `retro`, `corporate`, `playful`, `science`,
`minimal` or `academic`):

| File | Purpose |
| --- | --- |
| `src/layouts/packs/<pack>.ts` | the `CoverLayout[]` entries |
| `src/layouts/<pack>/**` | layout components and any pack-specific helpers/SVGs |
| `src/layouts/palettes/<pack>.ts` | extra palettes (optional) |
| `src/layouts/fontpairs/<pack>.ts` | extra font pairs and their Google Fonts families (optional) |

If a helper would be useful to several packs, keep your own copy inside `src/layouts/<pack>/` and tell
the orchestrator; do not change `shared/*` yourself.

IDs of everything you add must be prefixed with the pack name: `classic-...`, `modern-...`,
`creative-...`, `minimal-...`, `academic-...` (layouts, palettes and font pairs). A layout's `category`
must be the pack's category (`'Classic'` in the classic pack, and so on). `ids.test.ts` enforces both and
fails on any duplicate id across layouts, palettes and font pairs. Existing core ids never change
(they are saved in users' browsers).

## Add a layout

1. Create `src/layouts/<pack>/MyLayout.tsx`.
2. Add one entry to the array in `src/layouts/packs/<pack>.ts`.
3. (Optional) add palettes in `palettes/<pack>.ts` and font pairs in `fontpairs/<pack>.ts` (see below).
4. Run the checks listed under "Verify".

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
    {v.documentType && <h2 style={{ margin: 0, fontFamily: fonts.heading, color: palette.primary }}>{data.documentType}</h2>}
    {v.courseCode && <p style={{ margin: 0 }}>Course Code: {data.courseCode}</p>}
    {v.courseTitle && <p style={{ margin: 0 }}>Course Title: {data.courseTitle}</p>}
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

Pack entry (`src/layouts/packs/classic.ts`):

```ts
{
  id: 'classic-my-layout',                  // unique, kebab-case, pack-prefixed
  name: 'My Layout',
  category: 'Classic',
  description: 'One sentence shown in the gallery tooltip.',
  tags: ['centered', 'serif'],              // searchable
  defaultPaletteId: 'academic-navy-gold',   // must exist (core or your own pack-prefixed one)
  defaultFontPairId: 'playfair-source',     // must exist (core or your own pack-prefixed one)
  Component: MyLayout,
},
```

## Palettes and font pairs

Palette (`palettes/<pack>.ts`, export `<pack>Palettes`): hex colours only. ink/paper, muted/paper,
primary/paper, ink/paperAlt and onPrimary/primary must each be at least 4.5:1 (tested). `accent` is
decorative and may be low contrast. `isDark` must match a dark `paper`.

Font pair (`fontpairs/<pack>.ts`, export `<pack>Pairs` and `googleFamilies`):

```ts
export const classicPairs: FontPair[] = [
  { id: 'classic-engraved', name: 'Cinzel + Lato', heading: "'Cinzel', Georgia, serif", body: "'Lato', Arial, sans-serif" },
];
// Only the weights you use. Format: 'Family:wght@400;700' or 'Family:ital,wght@0,400;0,700;1,400'.
// No ranges. Families already requested by other packs are merged automatically.
export const googleFamilies = ['Cinzel:wght@500;700', 'Lato:wght@400;700'];
```

The Google Fonts `<link>` is **generated** (Vite `transformIndexHtml` in `vite.config.ts`) from every
pack's `googleFamilies`: one URL with `display=swap` plus preconnect (it splits into a second link only
if the URL would exceed 2000 characters). Do not edit `index.html`. `fonts.test.ts` fails if a pair uses a
family that is not requested. Add the italic 400 face for serif families that users might italicise.

## Rules for layouts

- Colours come only from `palette` (hex) and fonts only from `fonts` (`heading`, `body`, optional `accent`). Use inline styles, not Tailwind classes.
- Render these data fields, each independently switchable. `documentType` is **free text** (the user can type any title such as "Industrial Attachment Report"), so never hard-code or switch on its value, and make room for a long one. `courseCode` and `courseTitle` must **each** render (they are separate fields). The rest: `universityName`, `projectTitle`, `submittedBy.*`, `submittedTo.*`, `submissionDate` and the logo.
- Honour every `visibility` key (hidden content must not render, and wrappers, rules and ornaments that would be left empty should be hidden too). The complete list:
  `universityName`, `logo`, `documentType`, `courseCode`, `courseTitle`, `projectTitle`,
  `submittedByName`, `submittedById`, `submittedBySection`, `submittedBySession`, `submittedByProgram`,
  `submittedToName`, `submittedToDesignation`, `submittedToDepartment`, `submittedToUniversity`,
  `submissionDate`.
  `buildSubmittedBy/To` (`shared/party.ts`) already filter their rows by the matching keys.
- Honour `options.dateBorder` (the "border above submission date" toggle).
- University name and project title must go through `textStyle(...)` so the user's size/family/style overrides and the long-title fit apply.
- Never overflow the page: the canvas clips (`overflow: hidden`), so overflow silently loses content. Use flex columns and `minHeight: 0`, and give wrapped text a `width` you pass to `textStyle`.
- Helpers in `shared/` (use these instead of keeping a copy in your pack):
  - `Field`/`FieldList`, `buildSubmittedBy/To` (`party.ts`), `PartyGrid`, `Logo`, `textStyle`/`fitFontSize`.
  - SVG decor: `CornerOrnament`, `Rule`, `DotRule`, `DiamondRule`, `Wave`, `Dots` (`decor.tsx`) and `starPath` (`shapes.ts`).
  - `page.ts`: `PAGE_W`/`PAGE_H` (794 x 1123), `logoShows(logo, visible)` / `logoShown(props)` (true only when the logo will actually render) and `layoutBits(v, logo)`.
  - `color.ts`: `withAlpha(hex, alpha)` (to `rgba()`) and `mix(a, b, t)` (hex blend). Palettes are 6-digit hex only.
  - `text.ts` Bengali helpers: `hasBengali`, `trackingFor`, `upperFor`, `bengaliSafe` (see the next rule).
- **Bengali rule: never put `letter-spacing` or `text-transform: uppercase` on user-entered text directly.** Bengali conjuncts and vowel signs are shaped as clusters, so tracking (positive or negative) pulls them apart and uppercasing garbles them. Use `trackingFor(text, '0.2em', true)` (spacing, optional uppercase), `upperFor(text)` (uppercase only) or, when a component accepts a caller `style` and renders user text with it, `bengaliSafe(text, style)`. They return nothing when the text contains Bengali and the spacing unchanged for English. Static English labels ("Submitted by") may keep their tracking, but do not let a tracked or uppercase parent wrap user text: an inherited value reaches the Bengali too (reset it on the inner element). `textStyle` never sets tracking, so it is already safe. `font-variant: small-caps` is harmless for Bengali (no cased letters). `layouts.smoke.test.tsx` fails if Bengali text in any layout inherits tracking or uppercase.

## Verify

jsdom cannot see overflow or overlap, so a layout is not done until you have run all of:

```sh
npm run typecheck
npm run lint            # existing errors in src/components/ui/{command,textarea}.tsx and tailwind.config.ts are known; yours must add none
npm test                # registry, ids, palettes, fonts, persistence, smoke render of every layout
npm run build && npm run check:layouts   # headless Chrome at 794x1123, sample AND long "stress" data
```

`npm run check:layouts` (`scripts/check-layout-overflow.mjs`) renders each layout natively through the
debug route `/?render=1&layout=<id>[&stress=1|&sample=bn][&palette=<id>][&fonts=<id>][&dateBorder=1]` and reports
elements outside the canvas, content larger than its box, and overlapping text/images. Useful flags:
`--layout <id,id>`, `--bengali` (adds a pass with Bengali in every field), `--shots <dir>` (saves a PNG per layout and mode so you can look at them),
`--url <server>`, `CHROME_PATH=...`. It exits 1 on any issue. Add `data-allow-overflow` /
`data-allow-overlap` to an element only for intentional effects (bleeding ornaments, watermarks).
Always open the `--shots` images and look at them too, in more than one palette and font pair
(`&palette=...&fonts=...`), including a dark palette and the Bangla pair.

### Export fidelity

Download PNG/JPG/WEBP/PDF render the cover with html-to-image (SVG foreignObject: the browser lays out
the text itself) and fall back to html2canvas automatically if that throws. Anything the browser can
draw normally (floats, inline-flex, shadows, negative-offset SVG, canvas, text-shadow) exports correctly.
After `npm run build`, `npm run check:export` drives the real app's "Download PNG" for every layout and
compares it with the native render (side-by-side images plus a mean-diff number; around 1-2 is
anti-aliasing only, 8+ means something differs, so look at `<id>-compare.png`). Keep wrapped titles a few px
narrower than their box: a line that fits with under 1 px to spare can wrap differently between the
browser and the exported image.
