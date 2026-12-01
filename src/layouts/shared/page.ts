import type { VisibilityState } from '@/types/cover-page';
import type { LayoutProps, LogoProps } from '../types';
import { A4_HEIGHT, A4_WIDTH } from '../constants';

/** The A4 canvas every layout renders into (794 x 1123 px). */
export const PAGE_W = A4_WIDTH;
export const PAGE_H = A4_HEIGHT;

/** True when the logo will actually render: switched on, has a url and did not fail to load. */
export function logoShows(logo: LogoProps, visible: boolean): boolean {
  return visible && !!logo.url && !logo.error;
}

/** `logoShows` for a layout's props. */
export const logoShown = (p: Pick<LayoutProps, 'visibility' | 'logo'>): boolean => logoShows(p.logo, p.visibility.logo);

/** Derived flags shared by every layout. */
export function layoutBits(v: VisibilityState, logo: LogoProps) {
  return {
    showLogo: logoShows(logo, v.logo),
    hasCourse: v.courseCode || v.courseTitle,
  };
}
