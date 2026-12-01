import type { Palette } from '../types';

/**
 * Modern pack palettes. Ids MUST start with "modern-" (e.g. "modern-sunrise").
 * Every palette needs ink/paper, muted/paper, primary/paper and onPrimary/primary >= 4.5:1.
 * `accent` is decorative (bars, dots, fills on `primary`) and is allowed to be low contrast on paper.
 */
export const modernPalettes: Palette[] = [
  {
    id: 'modern-electric-graphite',
    name: 'Electric Blue & Graphite',
    primary: '#1c46d9',
    secondary: '#2b3441',
    accent: '#2bb4ff',
    ink: '#10141c',
    muted: '#485365',
    paper: '#ffffff',
    paperAlt: '#eef2fa',
    onPrimary: '#ffffff',
    isDark: false,
  },
  {
    id: 'modern-teal-coral',
    name: 'Teal & Coral',
    primary: '#0a6a6e',
    secondary: '#12454a',
    accent: '#ff6b57',
    ink: '#0f2326',
    muted: '#45605f',
    paper: '#ffffff',
    paperAlt: '#ecf5f3',
    onPrimary: '#ffffff',
    isDark: false,
  },
  {
    id: 'modern-indigo-amber',
    name: 'Indigo & Amber',
    primary: '#3a32b4',
    secondary: '#5b54d6',
    accent: '#f7a80a',
    ink: '#191836',
    muted: '#515077',
    paper: '#fffefb',
    paperAlt: '#f0effb',
    onPrimary: '#ffffff',
    isDark: false,
  },
  {
    id: 'modern-black-lime',
    name: 'Black & Lime',
    primary: '#0f1210',
    secondary: '#2a3128',
    accent: '#c6f23a',
    ink: '#111411',
    muted: '#4c544a',
    paper: '#fbfbf8',
    paperAlt: '#edeee8',
    onPrimary: '#ffffff',
    isDark: false,
  },
  {
    id: 'modern-purple-mint',
    name: 'Deep Purple & Mint',
    primary: '#47199a',
    secondary: '#6c3bd1',
    accent: '#4fe3c1',
    ink: '#1c1132',
    muted: '#594c72',
    paper: '#ffffff',
    paperAlt: '#f2edfb',
    onPrimary: '#ffffff',
    isDark: false,
  },
];
