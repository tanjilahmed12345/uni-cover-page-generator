import React from 'react';
import type { LogoProps } from '../types';

interface Props {
  logo: LogoProps;
  /** Pass `visibility.logo`. */
  visible: boolean;
  /** Cap on both dimensions in px, for layouts with a small logo slot. */
  maxSize?: number;
  style?: React.CSSProperties;
}

/** The university logo at the user's chosen size. Renders nothing if hidden, empty or failed to load. */
export const Logo: React.FC<Props> = ({ logo, visible, maxSize, style }) => {
  if (!visible || !logo.url || logo.error) return null;
  const cap = maxSize ?? Infinity;
  const width = Math.min(logo.width, cap);
  const height = Math.min(logo.height, cap);
  return (
    <img
      src={logo.url}
      alt="University logo"
      onError={logo.onError}
      draggable={false}
      style={{ width, height, objectFit: 'contain', display: 'block', flexShrink: 0, ...style }}
    />
  );
};
