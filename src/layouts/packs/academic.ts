import type { CoverLayout } from '../types';
import { LabReport } from '../academic/LabReport';
import { AssignmentSheet } from '../academic/AssignmentSheet';
import { ThesisTitlePage } from '../academic/ThesisTitlePage';
import { GroupProject } from '../academic/GroupProject';
import { Bilingual } from '../academic/Bilingual';
import { SlideCover } from '../academic/SlideCover';

/** Academic pack. Add layouts here (and their components under src/layouts/academic/). */
export const academicLayouts: CoverLayout[] = [
  {
    id: 'academic-lab-report',
    name: 'Lab Report',
    category: 'Academic',
    description: 'Compact, printable lab cover: bordered experiment table and Name / ID / Section tables.',
    tags: ['lab', 'experiment', 'table', 'printable', 'compact'],
    defaultPaletteId: 'academic-navy-white',
    defaultFontPairId: 'academic-plex',
    Component: LabReport,
  },
  {
    id: 'academic-assignment',
    name: 'Assignment Sheet',
    category: 'Academic',
    description: 'Printed-form assignment cover: header table, big title label and ruled submitted-by/to form.',
    tags: ['assignment', 'form', 'table', 'ruled', 'printable'],
    defaultPaletteId: 'academic-exam-red',
    defaultFontPairId: 'academic-plex',
    Component: AssignmentSheet,
  },
  {
    id: 'academic-thesis',
    name: 'Thesis Title Page',
    category: 'Academic',
    description: 'Formal centred thesis or project title page with supervisor, affiliation and month-year.',
    tags: ['thesis', 'formal', 'centered', 'ieee', 'dissertation', 'serif'],
    defaultPaletteId: 'academic-navy-white',
    defaultFontPairId: 'academic-literata-source',
    Component: ThesisTitlePage,
  },
  {
    id: 'academic-group',
    name: 'Group Project',
    category: 'Academic',
    description: 'Member table with a header row and a shaded side box for course, supervisor and date.',
    tags: ['group', 'team', 'members', 'table', 'side box'],
    defaultPaletteId: 'academic-navy-white',
    defaultFontPairId: 'academic-literata-source',
    Component: GroupProject,
  },
  {
    id: 'academic-bilingual',
    name: 'Bilingual (Bangla)',
    category: 'Academic',
    description: 'Balanced framed cover with a Bangla-first university name; Bangla text works in every field.',
    tags: ['bangla', 'bengali', 'bilingual', 'bd', 'centered', 'framed'],
    defaultPaletteId: 'academic-navy-white',
    defaultFontPairId: 'academic-plex',
    Component: Bilingual,
  },
  {
    id: 'academic-presentation',
    name: 'Presentation Cover',
    category: 'Academic',
    description: 'Slide-style cover: big header band, a landscape title card and a details footer row.',
    tags: ['presentation', 'slide', 'band', 'landscape', 'report'],
    defaultPaletteId: 'academic-navy-white',
    defaultFontPairId: 'spacegrotesk-plex',
    Component: SlideCover,
  },
];
