# CoverCraft - University Cover Page Generator

Live: https://unicoverpage.vercel.app (older links uni-cover.vercel.app and cover-page-generator-blush.vercel.app still work)

Create a print-ready A4 cover page for an assignment, report, lab report or thesis. Pick one of **150 designed layouts**, fill in your details with a live preview, and download a PDF or an image.

![CoverCraft editor: form on the left, live preview in the centre, layouts and theme on the right](docs/screenshot.png)

## Features

- **150 layouts in 16 categories**: Classic (11), Modern (11), Creative (10), Minimal (6), Academic (6), Elegant (10), Bold (10), Geometric (10), Editorial (10), Nature (10), Tech (10), Heritage (10), Retro (9), Corporate (9), Playful (9) and Science (9). Each layout is its own React component, not a recoloured template.
- **Layout gallery**: a compact grid in the sidebar for quick switching, plus a "Browse all layouts" dialog with large live thumbnails, category tabs with counts, search by name or tag, "New" badges, and **Surprise me** (random layout and palette).
- **Colours and fonts**: switchable palettes and Google Fonts pairings for every layout, with one click back to the layout's default look.
- **Live preview**: sticky, with Fit and 100% zoom. The preview, thumbnails and export all render the same fixed 794 x 1123 px A4 canvas.
- **Tidy form**: accordion sections (University & Logo, Document, Course, Student, Instructor, Date), eye toggles to show or hide each field on the cover, logo drag-and-drop with preview, a calendar for the submission date, helper text, **Load sample data** and **Reset all**.
- **Download**: a primary "Download PDF" button with a menu for PNG, JPG and WebP.
- **Responsive**: three zones on desktop; on phones, Edit / Preview / Layouts tabs with a sticky Download button.
- **Light and dark app theme** (the cover itself is never affected), keyboard navigation, visible focus rings and screen-reader labels.
- **Autosave** in the browser (localStorage). Nothing is uploaded.

## Getting started

Requires Node.js 18 or later.

```bash
npm install
npm run dev        # http://localhost:8080
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | TypeScript check (`tsc -p tsconfig.app.json --noEmit`) |
| `npm run lint` | ESLint |
| `npm test` | Vitest (jsdom): layouts, persistence, export helpers, gallery, layout browser dialog, mobile tabs |
| `npm run check:layouts` | Render every layout in headless Chrome and report overflow and overlaps (run `npm run build` first) |
| `node scripts/make-og-image.mjs` | Regenerate `public/og.png` (the 1200 x 630 share image) from real layouts (run `npm run build` first) |

## Project structure

```
src/
  components/
    CoverPage.tsx          # app shell: desktop three-zone layout or mobile tabs
    app/                   # header, footer, brand mark, theme toggle, mobile shell
    cover-page/            # form sections, gallery, layout browser dialog, preview, download menu
    ui/                    # shadcn/ui primitives
  layouts/                 # the 150 layouts, palettes, font pairs (see src/layouts/README.md)
  hooks/                   # state, autosave, export, media query
  lib/                     # export, persistence, surprise picker, date helpers
scripts/                   # layout overflow check, share image generator
docs/                      # task queue and screenshot
```

To add a layout, read [`src/layouts/README.md`](src/layouts/README.md).

## Tech stack

React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui (Radix), next-themes, jsPDF and html2canvas for export, Vitest and Testing Library.

## Credits

UI by shadcn/ui and Radix UI, icons by Lucide, fonts by Google Fonts.
