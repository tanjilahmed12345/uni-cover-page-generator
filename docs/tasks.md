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
- C10 DONE classic-gothic-hall course row wraps in export (flex-wrap row ancestor not widened); widen flex/grid ancestors of pinned text; add wrap-aware check to compare-export.

## Round 2 (owner, 2026-12-02): "add total 150 template (including this 44), one should be different from another... improve anything relevant... live it in unicover.vercel.app or such"
- Domain: unicover.vercel.app belongs to an unrelated company, so **uni-cover.vercel.app** was added to the Vercel project (verified, serving). The old blush URL keeps working.
- 106 new layouts in 11 new packs (scaffolded empty in C11): 7 packs of 10 and 4 of 9 = 150 total.
- Every new layout must be structurally different: a different grid/composition/placement of the title block, party block and logo. It must not be a recolour of an existing layout (see the 44 ids in src/layouts/packs/*). Each pack coder must render the existing 44 with `--shots` before starting and avoid repeating their structure.
- Font budget: at most 4 new Google families per pack; reuse existing pairs (src/layouts/fontpairs/*) when they fit. Each layout needs a pack palette or an existing palette that suits it.

### Tasks
- C11 DONE Scaffold: 11 empty packs (packs/, palettes/, fontpairs/, component dirs) wired into registry, types (LayoutCategory), palettes, fonts and ids.test. README ownership updated.
- C12 IN_PROGRESS (coder in its own git worktree/branch pack/<name>; orchestrator reviews shots, merges to main, pushes) Elegant pack (10): invitation-card double border with deckled inner card; art-deco fan header with stepped frame; script monogram wax-seal centre; marble-vein panel (SVG noise lines) with gold rule; tall narrow centred column with drop ornaments; foil corner brackets with a vertical-centre stack; cameo oval medallion holding the logo; ribbon banner across the upper third; filigree side borders (left and right only) with an asymmetric left stack; black-tie (dark paper, thin gold) symmetrical tiers.
- C13 IN_PROGRESS (coder in its own git worktree/branch pack/<name>; orchestrator reviews shots, merges to main, pushes) Bold pack (10): giant outlined university initials behind the content; colour-block quadrants; full-bleed primary page with a reversed white card; stacked huge words (one per line) for the document type; thick top-and-bottom slabs with condensed type; a vertical title running up the left edge; a poster with a big circle sticker of the course code; a split 70/30 vertical with a contrasting strip; heavy underline highlighter marks behind the title; a numbered-tile "01/02/03" info grid.
- C14 IN_PROGRESS (coder in its own git worktree/branch pack/<name>; orchestrator reviews shots, merges to main, pushes) Geometric pack (10): isometric cube pattern band; triangle mosaic top-right corner; concentric squares framing the title; hexagon honeycomb with the logo in a hex; Bauhaus primary shapes; diagonal stripes sash; a dot matrix grid fading out; overlapping translucent circles venn; a chevron arrow pointing to the title; a tangram composition.
- C15 IN_PROGRESS (coder in its own git worktree/branch pack/<name>; orchestrator reviews shots, merges to main, pushes) Editorial pack (10): magazine masthead with an issue line; newspaper front page (columns, rules, dateline); a book-jacket spine strip; a journal article first page (abstract box); pull-quote title; a table-of-contents style cover; a contents-card index list; a Sunday supplement with a big serif drop numeral; an academic poster header; a zine cut-and-paste look (rotated paper blocks, tape).
- C16 DONE Nature pack (10): mountain silhouette layers at the bottom; leaf corner sprigs; ocean waves header; sunrise gradient bands; forest tree-line border; flower wreath around the logo; topographic contour lines; a river curve dividing the page; paper-cut layered hills; bamboo vertical stalks along one side.
- C17 IN_PROGRESS (coder in its own git worktree/branch pack/<name>; orchestrator reviews shots, merges to main, pushes) Tech pack (10): terminal window with prompt lines; IDE code editor (line numbers, syntax tokens hold the fields); PCB traces (distinct from creative-circuit: dense board with chip outline holding the title); dashboard cards with KPI tiles; a binary/hex rain margin; a browser-window frame; a git-commit graph timeline; a network-node graph; a pixel/8-bit frame; a CPU die grid.
- C18 PLANNED Heritage pack (10, Bangladesh-inspired, original art only, no flags or official emblems): nakshi kantha running-stitch borders; alpana (rice-paste) circular motif; rickshaw-art painted panel border; jamdani weave lozenge band; terracotta tile frieze (Paharpur-style but original); a shapla (water lily) motif; a boat (nouka) on a river line; a Pohela Boishakh festive mask-free pattern band; a Mughal arch window frame; a palm-leaf manuscript strip.
- C19 PLANNED Retro pack (9): 70s sunset stripes; typewriter page with a stamped label; Polaroid photo frame holding the title; vintage ticket stub; library catalogue index card; a retro TV screen; cassette tape label; a postage stamp perforated frame; Swiss rail timetable board.
- C20 PLANNED Corporate pack (9): a consulting report with a thin side rail and a section number; an annual report with a big photo-shape block (abstract SVG); a proposal with a cover letter strip; a pitch deck title slide (16:9 panel on A4); a whitepaper with a top colour tab; a memo header; a brochure tri-fold hint; a financial statement header with ledger lines; a project charter with a status chip row.
- C21 PLANNED Playful pack (9): a notebook ruled page with doodle margin; sticky notes holding the fields; a chalkboard; a comic panel grid with a speech-bubble title; paper-craft cut shapes; a crayon scribble frame; a puzzle-piece layout; a jelly bubble blob; a sketchbook spiral binding.
- C22 PLANNED Science pack (9): a periodic-table tile title (element boxes); a lab notebook grid paper; DNA helix side ornament; an atom orbit around the logo; graph-paper axes with a plotted curve; a molecular structure network; a math chalk-formula background; astronomy star chart; a microscope slide frame.
- C23 DONE Gallery at 150: lazy-render thumbnails (IntersectionObserver; placeholder until visible), a scrollable category chip row with counts, favourites (heart, localStorage, a "Favourites" filter), sort/shuffle, "Next/Previous layout" arrows in the editor, the "New" badge moved to the 11 new packs.
- C24 PLANNED Editor features: group members (up to 6 extra name+ID rows, one shared `groupMembers` field rendered by buildSubmittedBy as a compact list, visibility key, persisted, stress data); extra optional fields Semester and Batch (FieldItems with visibility keys); a Print button (window.print of the native canvas only); share link (data encoded in the URL hash, no server); quick university presets (a typed list of BD university names, text only, no logos).
- C25 PLANNED Domain + docs: index.html canonical/OG URLs and README point to uni-cover.vercel.app; README layout count; OG image refresh.

## Round 3 (owner, 2026-12-03): "150 templates total... every template different... well organized, fine tuning... change the live link to unicoverpage.vercel.app (no hyphen)"
- Continue Round 2 packs C12-C22 (96 layouts left after Nature). Batch 1: C12-C15, C17 in parallel worktrees. Batch 2: C18-C22.
- Domain: **unicoverpage.vercel.app** added to the Vercel project (verified, serving, 2026-12-03). Canonical/OG/README point to it. Older aliases still work.
