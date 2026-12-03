import React from 'react';
import type { LayoutProps, Palette } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, layoutBits, PAGE_W } from '../shared/page';
import { clamp, hexPoints, rand } from './geo';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const STRIP = 262;
const COL_X = 300;
const COL_W = PAGE_W - COL_X - 56;
const R = 30;
const HEX_W = Math.sqrt(3) * R;
const HERO = { x: 146, y: 168, r: 84 };

/** Honeycomb strip down the left edge that thins out to the right. */
function cells(palette: Palette): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  for (let row = -1; row < 27; row += 1) {
    for (let col = -1; col < 7; col += 1) {
      const cx = col * HEX_W + (row % 2 ? HEX_W / 2 : 0);
      const cy = row * 1.5 * R;
      if (cx > STRIP) continue;
      if (Math.hypot(cx - HERO.x, cy - HERO.y) < HERO.r + 12 + R + 6) continue;
      const t = clamp(cx / STRIP, 0, 1);
      if (rand(col, row) < t * 0.85) continue;
      const k = rand(col, row, 4);
      const points = hexPoints(cx, cy, R - 2.5);
      const opacity = 1 - t * 0.7;
      if (k < 0.18) out.push(<polygon key={`${col}-${row}`} points={points} fill="none" stroke={palette.secondary} strokeWidth={2} opacity={opacity} />);
      else if (k > 0.94) out.push(<polygon key={`${col}-${row}`} points={points} fill={palette.accent} opacity={opacity} />);
      else out.push(<polygon key={`${col}-${row}`} points={points} fill={k < 0.62 ? palette.primary : palette.secondary} opacity={opacity} />);
    }
  }
  return out;
}

/** Honeycomb strip with the logo in a hero hexagon, beside a left-aligned text column. */
export const Honeycomb: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        {cells(palette)}
        <polygon points={hexPoints(HERO.x, HERO.y, HERO.r + 12)} fill={palette.paper} />
        <polygon points={hexPoints(HERO.x, HERO.y, HERO.r)} fill={palette.primary} />
        <polygon points={hexPoints(HERO.x, HERO.y, HERO.r - 9)} fill={palette.paper} />
        {!showLogo && <polygon points={hexPoints(HERO.x, HERO.y, 40)} fill={palette.accent} />}
      </Art>
      {showLogo && (
        <div
          style={{
            position: 'absolute',
            left: HERO.x - 70,
            top: HERO.y - 70,
            width: 140,
            height: 140,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Logo logo={logo} visible={v.logo} maxSize={88} />
        </div>
      )}

      <div
        style={{
          position: 'relative',
          boxSizing: 'border-box',
          width: '100%',
          height: PAGE_H,
          padding: `64px 56px 56px ${COL_X}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <UniName p={p} width={COL_W - 4} align="left" size={28} maxLines={3} />
          <DocType p={p} align="left" variant="rules" maxWidth={COL_W} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <ProjectTitle p={p} align="left" width={COL_W - 6} size={36} maxHeight={220} />
          <Course p={p} align="left" size={15} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Parties
            p={p}
            gap={20}
            nameSize={16}
            rowSize={13.5}
            columnStyle={() => ({ borderLeft: `3px solid ${palette.secondary}`, paddingLeft: 12 })}
          />
          <DateLine p={p} align="left" ruleWidth={COL_W} />
        </div>
      </div>
    </div>
  );
};
