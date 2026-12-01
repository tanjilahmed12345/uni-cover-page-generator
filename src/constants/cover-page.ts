import type { CoverPageData, VisibilityState } from '@/types/cover-page';
import type { FontOverride } from '@/layouts/types';
import universityLogo from '@/assets/university-logo.png';

export const DOCUMENT_TYPES = [
  'Project Report',
  'Assignment',
  'Lab Report',
  'Thesis',
  'Dissertation',
] as const;

export const FONT_SIZE_OPTIONS = [
  { value: 'xs', label: 'Extra small' },
  { value: 'sm', label: 'Small' },
  { value: 'auto', label: 'Layout default' },
  { value: 'lg', label: 'Large' },
  { value: 'xl', label: 'X-Large' },
  { value: 'xxl', label: 'XX-Large' },
] as const;

export const FONT_FAMILY_OPTIONS = [
  { value: 'default', label: 'Layout font' },
  { value: 'serif', label: 'Serif' },
  { value: 'sans', label: 'Sans' },
  { value: 'mono', label: 'Mono' },
] as const;

export const FONT_STYLE_OPTIONS = [
  { value: 'normal', label: 'Normal' },
  { value: 'italic', label: 'Italic' },
] as const;

export const DEFAULT_COVER_DATA: CoverPageData = {
  universityName: 'University of Codeforces',
  logoUrl: universityLogo,
  logoWidth: 140,
  logoHeight: 140,
  documentType: 'Project Report',
  courseCode: 'CSE 401',
  courseTitle: 'Software Engineering',
  projectTitle: 'Design and Development of a University Management System (UMS)',
  submittedBy: {
    name: 'Mr. Programmer',
    id: '2018331546',
    section: 'A',
    session: '2018-19',
    program: 'CSE',
  },
  submittedTo: {
    name: 'Dr. Tanjil Ahmed',
    designation: 'Professor',
    department: 'Department of CSE',
    university: 'University of Codeforces',
  },
  submissionDate: new Date().toLocaleDateString('en-GB'),
};

export const DEFAULT_VISIBILITY: VisibilityState = {
  universityName: true,
  logo: true,
  documentType: true,
  courseCode: true,
  courseTitle: true,
  projectTitle: true,
  submittedByName: true,
  submittedById: true,
  submittedBySection: true,
  submittedBySession: true,
  submittedByProgram: true,
  submittedToName: true,
  submittedToDesignation: true,
  submittedToDepartment: true,
  submittedToUniversity: true,
  submissionDate: true,
};

export const DEFAULT_FONT_OVERRIDE: FontOverride = {
  size: 'auto',
  family: 'default',
  style: 'normal',
};

export const DEFAULT_OVERRIDES = {
  universityName: DEFAULT_FONT_OVERRIDE,
  projectTitle: DEFAULT_FONT_OVERRIDE,
} as const;

/** html2canvas scale for export. 794 px * 2 = 1588 px wide (about 190 dpi on A4). */
export const EXPORT_SCALE = 2;
