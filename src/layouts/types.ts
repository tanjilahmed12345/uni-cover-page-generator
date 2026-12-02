import type React from 'react';
import type { CoverPageData, VisibilityState } from '@/types/cover-page';

export type LayoutCategory =
  | 'Classic'
  | 'Modern'
  | 'Creative'
  | 'Minimal'
  | 'Academic'
  | 'Elegant'
  | 'Bold'
  | 'Geometric'
  | 'Editorial'
  | 'Nature'
  | 'Tech'
  | 'Heritage'
  | 'Retro'
  | 'Corporate'
  | 'Playful'
  | 'Science';

/** All colours are 6-digit hex strings so html2canvas and inline styles render them reliably. */
export interface Palette {
  id: string;
  name: string;
  /** Brand colour used for headings and big fills. Must be readable on `paper`. */
  primary: string;
  secondary: string;
  /** Decorative highlight (rules, ornaments). Not guaranteed to be readable as text. */
  accent: string;
  /** Body text colour, readable on `paper`. */
  ink: string;
  /** Secondary text colour, readable on `paper`. */
  muted: string;
  /** Page background. */
  paper: string;
  /** Slightly tinted panel background that sits on `paper`. */
  paperAlt: string;
  /** Text colour for content placed on a `primary` fill. */
  onPrimary: string;
  isDark: boolean;
}

/** CSS font-family strings (already quoted, with fallbacks). */
export interface FontPair {
  id: string;
  name: string;
  heading: string;
  body: string;
  accent?: string;
}

export type FontSizeKey = 'xs' | 'sm' | 'auto' | 'lg' | 'xl' | 'xxl';
export type FontFamilyKey = 'default' | 'serif' | 'sans' | 'mono';
export type FontStyleKey = 'normal' | 'italic';

/** Per-field user customisation (university name and project title). */
export interface FontOverride {
  /** 'auto' keeps the size chosen by the layout; other keys scale it. */
  size: FontSizeKey;
  /** 'default' keeps the layout's font from the active font pair. */
  family: FontFamilyKey;
  style: FontStyleKey;
}

export interface LogoProps {
  url: string;
  width: number;
  height: number;
  error: boolean;
  onError: () => void;
}

export interface LayoutOptions {
  /** "Show border above submission date" toggle. */
  dateBorder: boolean;
}

export interface LayoutProps {
  data: CoverPageData;
  visibility: VisibilityState;
  palette: Palette;
  fonts: FontPair;
  overrides: { universityName: FontOverride; projectTitle: FontOverride };
  logo: LogoProps;
  options: LayoutOptions;
}

export interface CoverLayout {
  id: string;
  name: string;
  category: LayoutCategory;
  description: string;
  tags: string[];
  defaultPaletteId: string;
  defaultFontPairId: string;
  supportsDark?: boolean;
  /** Renders into a fixed 794x1123 px A4 canvas. Must never overflow it. */
  Component: React.FC<LayoutProps>;
}
