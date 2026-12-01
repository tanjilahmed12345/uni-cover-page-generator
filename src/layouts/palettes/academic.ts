import type { Palette } from '../types';

/**
 * Academic pack palettes. Ids MUST start with "academic-" (e.g. "academic-sunrise").
 * Every palette needs ink/paper, muted/paper, primary/paper and onPrimary/primary >= 4.5:1.
 */
export const academicPalettes: Palette[] = [
  {
    id: 'academic-navy-white',
    name: 'University Navy & White',
    primary: '#10285a',
    secondary: '#2c4a86',
    accent: '#7f95c0',
    ink: '#151d2b',
    muted: '#475266',
    paper: '#ffffff',
    paperAlt: '#eaeff8',
    onPrimary: '#ffffff',
    isDark: false,
  },
  {
    id: 'academic-exam-red',
    name: 'Exam Sheet Black & Red',
    primary: '#141414',
    secondary: '#b3141b',
    accent: '#c8171f',
    ink: '#141414',
    muted: '#4a4a4a',
    paper: '#ffffff',
    paperAlt: '#f1f1f1',
    onPrimary: '#ffffff',
    isDark: false,
  },
];
