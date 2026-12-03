import type { CoverLayout } from '../types';
import { Terminal } from '../tech/Terminal';
import { Ide } from '../tech/Ide';
import { Pcb } from '../tech/Pcb';
import { Dashboard } from '../tech/Dashboard';
import { BinaryRain } from '../tech/BinaryRain';
import { Browser } from '../tech/Browser';
import { GitGraph } from '../tech/GitGraph';
import { Network } from '../tech/Network';
import { PixelFrame } from '../tech/PixelFrame';
import { CpuDie } from '../tech/CpuDie';

/** Tech pack: generic software and hardware motifs (windows, boards, graphs) drawn as inline SVG/CSS. */
export const techLayouts: CoverLayout[] = [
  {
    id: 'tech-terminal-window',
    name: 'Terminal Window',
    category: 'Tech',
    description: 'A dark terminal window on a dotted page: every field is the output of a shell prompt line, ending in a blinking cursor.',
    tags: ['terminal', 'console', 'code', 'window', 'monospace', 'left-aligned'],
    defaultPaletteId: 'tech-paper-cyan',
    defaultFontPairId: 'tech-jetbrains-plex',
    Component: Terminal,
  },
  {
    id: 'tech-code-editor',
    name: 'Code Editor',
    category: 'Tech',
    description: 'A full-page IDE window with a file sidebar for the logo and numbered code lines whose string tokens hold the fields.',
    tags: ['ide', 'editor', 'code', 'syntax', 'line-numbers', 'window'],
    defaultPaletteId: 'tech-violet-light',
    defaultFontPairId: 'tech-jetbrains-plex',
    Component: Ide,
  },
  {
    id: 'tech-pcb-board',
    name: 'PCB Board',
    category: 'Tech',
    description: 'A routed circuit board: a pinned chip holds the title and 45-degree trace bundles fan out to the board edge and to the party cards.',
    tags: ['pcb', 'circuit', 'chip', 'electronics', 'traces', 'centered'],
    defaultPaletteId: 'tech-pcb-green',
    defaultFontPairId: 'tech-chakra-plex',
    Component: Pcb,
  },
  {
    id: 'tech-dashboard',
    name: 'Dashboard Cards',
    category: 'Tech',
    description: 'App-dashboard cards: header bar, a bold hero title card with a bar sparkline, KPI tiles for course and date, and person cards.',
    tags: ['dashboard', 'cards', 'kpi', 'analytics', 'tiles', 'app'],
    defaultPaletteId: 'tech-paper-cyan',
    defaultFontPairId: 'tech-chakra-inter',
    Component: Dashboard,
  },
  {
    id: 'tech-binary-rain',
    name: 'Binary Rain',
    category: 'Tech',
    description: 'A tinted left margin of falling binary digits beside a left-aligned text column, closing in a ruled table of parties and date.',
    tags: ['binary', 'matrix', 'data', 'margin', 'left-aligned', 'table'],
    defaultPaletteId: 'tech-paper-cyan',
    defaultFontPairId: 'tech-spacemono',
    Component: BinaryRain,
  },
  {
    id: 'tech-browser-window',
    name: 'Browser Window',
    category: 'Tech',
    description: 'A generic browser frame with tabs and an address bar around a web-page cover: site header, centred hero, cards and a footer band.',
    tags: ['browser', 'web', 'window', 'website', 'centered', 'hero'],
    defaultPaletteId: 'tech-violet-light',
    defaultFontPairId: 'tech-chakra-inter',
    Component: Browser,
  },
  {
    id: 'tech-git-graph',
    name: 'Git Graph',
    category: 'Tech',
    description: 'A commit-graph timeline: main lane nodes, a fork into submitted-by and submitted-to branches, a merge and a release tag for the date.',
    tags: ['git', 'commit', 'timeline', 'branches', 'version-control', 'left-aligned'],
    defaultPaletteId: 'tech-pcb-green',
    defaultFontPairId: 'tech-jetbrains-plex',
    Component: GitGraph,
  },
  {
    id: 'tech-network-nodes',
    name: 'Network Nodes',
    category: 'Tech',
    description: 'A node-link graph header with the logo inside the hub ring; the two parties are nodes joined by an edge that carries the date.',
    tags: ['network', 'graph', 'nodes', 'topology', 'centered', 'hub'],
    defaultPaletteId: 'tech-paper-cyan',
    defaultFontPairId: 'tech-chakra-plex',
    Component: Network,
  },
  {
    id: 'tech-pixel-frame',
    name: 'Pixel Frame',
    category: 'Tech',
    description: 'An 8-bit game-screen cover: stepped pixel frame, banner, dialog-box title, player cards and a ground strip with pixel sprites.',
    tags: ['pixel', '8-bit', 'retro-game', 'frame', 'centered', 'sprites'],
    defaultPaletteId: 'tech-violet-light',
    defaultFontPairId: 'tech-silkscreen-mono',
    Component: PixelFrame,
  },
  {
    id: 'tech-cpu-die',
    name: 'CPU Die',
    category: 'Tech',
    description: 'A CPU die floorplan with pin ticks across the top and a datasheet-style layout below, with a three-column spec table.',
    tags: ['cpu', 'chip', 'die', 'datasheet', 'hardware', 'table'],
    defaultPaletteId: 'tech-midnight-neon',
    defaultFontPairId: 'tech-chakra-plex',
    Component: CpuDie,
  },
];
