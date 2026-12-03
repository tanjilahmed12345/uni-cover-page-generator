import type { CoverLayout } from '../types';
import { Periodic } from '../science/Periodic';
import { Notebook } from '../science/Notebook';
import { Helix } from '../science/Helix';
import { Atom } from '../science/Atom';
import { Graph } from '../science/Graph';
import { Molecule } from '../science/Molecule';
import { Chalk } from '../science/Chalk';
import { StarChart } from '../science/StarChart';
import { Slide } from '../science/Slide';

/** Science pack: lab and natural-science covers drawn as inline SVG. */
export const scienceLayouts: CoverLayout[] = [
  {
    id: 'science-periodic-tiles',
    name: 'Periodic Tiles',
    category: 'Science',
    description: 'A strip of periodic-table element tiles above the title set inside one large tile, with the parties on two label-bar tiles.',
    tags: ['periodic table', 'chemistry', 'tiles', 'left-aligned', 'elements'],
    defaultPaletteId: 'science-chem-green',
    defaultFontPairId: 'science-barlow-plex',
    Component: Periodic,
  },
  {
    id: 'science-lab-notebook',
    name: 'Lab Notebook',
    category: 'Science',
    description: 'Squared notebook paper with a margin rule and binder holes, a taped logo label, an index card for the parties and a flask sketch.',
    tags: ['notebook', 'grid paper', 'lab', 'flask', 'left-aligned'],
    defaultPaletteId: 'science-lab-blue',
    defaultFontPairId: 'science-plexserif-grotesk',
    Component: Notebook,
  },
  {
    id: 'science-dna-helix',
    name: 'DNA Helix',
    category: 'Science',
    description: 'A full-height DNA double helix down the right edge beside a left text column with a ruled submitted-by and submitted-to list.',
    tags: ['dna', 'biology', 'helix', 'left-aligned', 'side ornament'],
    defaultPaletteId: 'science-bio-violet',
    defaultFontPairId: 'science-spectral-barlow',
    Component: Helix,
  },
  {
    id: 'science-atom-orbit',
    name: 'Atom Orbit',
    category: 'Science',
    description: 'Three electron orbits circle the logo at the top; a centred title block sits above a solid footer band holding the parties and date.',
    tags: ['atom', 'physics', 'orbit', 'centered', 'footer band'],
    defaultPaletteId: 'ocean',
    defaultFontPairId: 'spacegrotesk-plex',
    Component: Atom,
  },
  {
    id: 'science-graph-axes',
    name: 'Graph Axes',
    category: 'Science',
    description: 'A gridded plot with axes, a fitted curve and error bars; the title is its figure caption and the parties a three-rule table.',
    tags: ['graph', 'plot', 'figure', 'data', 'journal', 'table'],
    defaultPaletteId: 'ink-on-cream',
    defaultFontPairId: 'science-plexserif-grotesk',
    Component: Graph,
  },
  {
    id: 'science-molecule',
    name: 'Molecular Structure',
    category: 'Science',
    description: 'Right-aligned text over a skeletal molecular structure of fused rings, a zig-zag chain and a ring with OH and NH2 groups.',
    tags: ['molecule', 'chemistry', 'structure', 'right-aligned', 'rings'],
    defaultPaletteId: 'teal',
    defaultFontPairId: 'outfit-inter',
    Component: Molecule,
  },
  {
    id: 'science-chalkboard',
    name: 'Chalk Formulas',
    category: 'Science',
    description: 'Dark chalkboard with chalk-drawn formulas and geometry above a dashed title plate, and a chalk tray along the foot.',
    tags: ['chalkboard', 'maths', 'formulas', 'dark', 'centered'],
    defaultPaletteId: 'science-chalk-night',
    defaultFontPairId: 'science-spectral-barlow',
    supportsDark: true,
    Component: Chalk,
  },
  {
    id: 'science-star-chart',
    name: 'Star Chart',
    category: 'Science',
    description: 'A planisphere dome rising from the foot of the page with constellations and a graduated rim; left-aligned text above, date on the chart.',
    tags: ['astronomy', 'stars', 'constellation', 'dark', 'left-aligned', 'space'],
    defaultPaletteId: 'science-deep-space',
    defaultFontPairId: 'cinzel-crimson',
    supportsDark: true,
    Component: StarChart,
  },
  {
    id: 'science-microscope-slide',
    name: 'Microscope Slide',
    category: 'Science',
    description: 'A vertical glass slide: a frosted label column carries the identity and date, the glass holds a circular eyepiece view, title and parties.',
    tags: ['microscope', 'biology', 'slide', 'cells', 'split'],
    defaultPaletteId: 'science-lab-blue',
    defaultFontPairId: 'dmserif-dmsans',
    Component: Slide,
  },
];
