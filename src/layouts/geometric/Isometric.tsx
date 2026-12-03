import React from 'react';
import type { LayoutProps, Palette } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { pts, rand } from './geo';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName, LOGO_MAX } from './parts';

const SIDE = 64;
const CONTENT_W = PAGE_W - SIDE * 2;
const R = 36;
const CUBE_W = Math.sqrt(3) * R;
const LOGO = Math.min(84, LOGO_MAX);

/** Isometric cube lattice: each cube's three faces take a rotated tone set, and the bottom rows dissolve. */
function cubes(palette: Palette): React.ReactNode[] {
  const light = mix(palette.secondary, palette.paper, 0.55);
  const tones = [
    [light, palette.secondary, palette.primary],
    [palette.secondary, palette.primary, light],
    [palette.primary, light, palette.secondary],
  ];
  const drop = [0, 0, 0.12, 0.42, 0.75];
  const hw = CUBE_W / 2;
  const out: React.ReactNode[] = [];
  for (let row = 0; row < 5; row += 1) {
    for (let col = -1; col < 14; col += 1) {
      if (rand(col, row) < drop[row]) continue;
      const cx = col * CUBE_W + (row % 2 ? hw : 0);
      const cy = 16 + row * 1.5 * R;
      const [top0, left, right] = tones[Math.floor(rand(col, row, 3) * 3)];
      const top = rand(col, row, 9) > 0.92 ? palette.accent : top0;
      out.push(
        <g key={`${col}-${row}`}>
          <polygon points={pts([[cx, cy - R], [cx + hw, cy - R / 2], [cx, cy], [cx - hw, cy - R / 2]])} fill={top} />
          <polygon points={pts([[cx - hw, cy - R / 2], [cx, cy], [cx, cy + R], [cx - hw, cy + R / 2]])} fill={left} />
          <polygon points={pts([[cx, cy], [cx + hw, cy - R / 2], [cx + hw, cy + R / 2], [cx, cy + R]])} fill={right} />
        </g>,
      );
    }
  }
  return out;
}

/** An isometric cube band across the top, then a left-aligned column with a ruled two-column footer. */
export const Isometric: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const nameW = CONTENT_W - (showLogo ? LOGO + 22 : 0) - 4;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <g stroke={palette.paper} strokeWidth={1.5} strokeLinejoin="round">
          {cubes(palette)}
        </g>
      </Art>
      <div
        style={{
          position: 'relative',
          boxSizing: 'border-box',
          width: '100%',
          height: '100%',
          padding: `292px ${SIDE}px 56px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {(v.universityName || showLogo) && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
              <Logo logo={logo} visible={v.logo} maxSize={LOGO} />
              <UniName p={p} width={nameW} align="left" size={30} maxLines={3} style={{ flex: 1, minWidth: 0 }} />
            </div>
          )}
          {v.documentType && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ width: 52, height: 5, background: palette.accent }} />
              <DocType p={p} align="left" maxWidth={CONTENT_W} />
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {v.projectTitle && (
            <div style={{ borderLeft: `6px solid ${palette.accent}`, paddingLeft: 22 }}>
              <ProjectTitle p={p} align="left" width={CONTENT_W - 36} size={38} maxHeight={200} />
            </div>
          )}
          <Course p={p} align="left" style={{ paddingLeft: v.projectTitle ? 28 : 0 }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Parties p={p} gap={32} columnStyle={() => ({ borderTop: `3px solid ${palette.primary}`, paddingTop: 12 })} />
          <DateLine p={p} align="left" ruleWidth={CONTENT_W} />
        </div>
      </div>
    </div>
  );
};
