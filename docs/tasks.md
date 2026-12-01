# Cover Page Generator task queue

Statuses: PLANNED, IN_PROGRESS, IN_REVIEW, DONE, BLOCKED. Pipeline per task: coder → review → push to main (Vercel auto-deploys).
The owner granted full autonomy on 2026-12-02: "add as much as possible cover page layout... different design, different layout... good UI... good font family... push in the Git."

## Audit (2026-12-02)
- Vite + React 18 + TS + Tailwind + shadcn. About 30 templates, but only 3 layout branches in CoverPreview (centered / left-aligned / modern-grid). Templates differ mostly by Tailwind colour classes, so the covers look alike.
- The preview is `aspect-[210/297]` at the container width, so the exported size depends on the screen width. Export uses html2canvas at scale 2 to an A4 PDF/PNG/JPG/WEBP.
- Fonts: only the generic font-serif/sans/mono; no web fonts. No tests. No persistence (data is lost on reload).

## Decisions
- Each layout is its own React component in a registry (src/layouts/**). It receives normalized props (data, visibility, theme palette, font pairing) and renders on a fixed 794×1123 px A4 canvas (96 dpi). The preview and thumbnails scale it with a CSS transform; export always captures at the native size, so output is identical on every device.
- Template = layout × palette × font pairing. Layouts are structurally different; palettes and font pairings are user-switchable per layout.
- Fonts come from Google Fonts with a curated set (serif/display/sans/script/mono). Export waits for document.fonts.ready.
- Inline styles or CSS variables for theme colours (not Tailwind class strings), so palettes are data and html2canvas renders them reliably.

## Tasks
- C01 DONE Foundation: layout engine and registry, fixed A4 canvas plus scaled preview, font loading, palette and font pairing system, gallery UI with live thumbnails, category filter and search, localStorage autosave, export at native size after fonts load, Vitest setup, and the 3 existing layouts ported.
- C02 DONE Layout pack A: Classic and Formal (about 10 layouts).
- C03 DONE Layout pack B: Modern and Corporate (about 10 layouts).
- C04 DONE Layout pack C: Creative and Geometric (about 10 layouts).
- C05 DONE Layout pack D: Minimal, Thesis and Lab-report (about 10 layouts).
- C07 DONE (html-to-image primary + html2canvas fallback; 43/44 layouts at antialias-level diff)
- C08 DONE (also: academic grid cells vertical centring via display:grid alignContent:center; modern sidebar rings into one clipped data-allow-overflow wrapper) Shared sweep after packs merge: promote duplicated pack helpers (logoShows, Bengali-aware caps / safe letter-spacing, withAlpha, DiamondRule, starPath) into shared/; apply Bengali-safe letter-spacing to documentType/user text in ALL packs (letter-spacing breaks Bengali conjuncts); keep packs' behaviour identical (check:layouts + export compare).
- C06 DONE App UI polish: header/hero, responsive editor, mobile preview sheet, a11y, SEO meta, README.

- C09 DONE (root cause: html-to-image floors font-size -0.1px and rounds baked widths; pinned via fontEmbedCSS; all 44 layouts 0.00-0.42) modern-corporate-report: export wraps the 52px Archivo title differently than the browser (check:export mean 8.05 vs ~1-2 elsewhere). Investigate the embedded Archivo face vs the page face and negative letter-spacing in foreignObject; fix so the export matches.
- C10 IN_PROGRESS classic-gothic-hall course row wraps in export (flex-wrap row ancestor not widened); widen flex/grid ancestors of pinned text; add wrap-aware check to compare-export.
