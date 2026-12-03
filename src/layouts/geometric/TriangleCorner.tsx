import React from 'react';
import type { LayoutProps, Palette } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { clamp, pts, rand, type Pt } from './geo';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const SIDE = 64;
const CONTENT_W = PAGE_W - SIDE * 2;
const S = 42;
const N = 8;
const HEAD_W = 352;

/** Triangle mosaic that fills the top-right corner and dissolves along a staircase diagonal. */
function mosaic(palette: Palette): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < N; i += 1) {
    for (let j = 0; j < N - i; j += 1) {
      const t = (i + j) / N;
      const x0 = PAGE_W - (i + 1) * S;
      const y0 = j * S;
      const flip = rand(i, j) > 0.5;
      const tris: Pt[][] = flip
        ? [[[x0, y0], [x0 + S, y0], [x0 + S, y0 + S]], [[x0, y0], [x0, y0 + S], [x0 + S, y0 + S]]]
        : [[[x0, y0], [x0 + S, y0], [x0, y0 + S]], [[x0 + S, y0], [x0 + S, y0 + S], [x0, y0 + S]]];
      tris.forEach((tp, k) => {
        const h = rand(i * 2 + k, j, 5);
        if (h < t * 0.7) return;
        const fill = h > 0.9 ? palette.accent : mix(palette.primary, palette.secondary, clamp(t * 1.25 + (h - 0.5) * 0.5, 0, 1));
        out.push(<polygon key={`${i}-${j}-${k}`} points={pts(tp)} fill={fill} opacity={1 - t * 0.5} />);
      });
    }
  }
  return out;
}

/** Mosaic corner top-right, logo and name top-left, ruled title block, then two tinted party cards. */
export const TriangleCorner: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <g stroke={palette.paper} strokeWidth={0.8} strokeLinejoin="round">
          {mosaic(palette)}
        </g>
      </Art>
      <div
        style={{
          position: 'relative',
          boxSizing: 'border-box',
          width: '100%',
          height: '100%',
          padding: `56px ${SIDE}px 56px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: HEAD_W, alignItems: 'flex-start' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={80} />}
          <UniName p={p} width={HEAD_W - 4} align="left" size={28} maxLines={4} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {(v.documentType || v.projectTitle) && <div style={{ width: 56, height: 6, background: palette.accent }} />}
          <DocType p={p} align="left" maxWidth={CONTENT_W} />
          <ProjectTitle p={p} align="left" width={CONTENT_W - 6} size={40} maxHeight={200} />
          <Course p={p} align="left" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Parties
            p={p}
            gap={18}
            rowColor={palette.ink}
            columnStyle={(i) => ({ background: palette.paperAlt, padding: '16px 18px', borderLeft: `5px solid ${i === 0 ? palette.primary : palette.secondary}` })}
          />
          <DateLine p={p} align="left" ruleWidth={CONTENT_W} />
        </div>
      </div>
    </div>
  );
};
