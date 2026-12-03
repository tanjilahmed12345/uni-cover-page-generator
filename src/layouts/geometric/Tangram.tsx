import React from 'react';
import type { LayoutProps, Palette } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { pts, type Pt } from './geo';
import { Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const SIDE = 64;
const LEFT_W = 232;
const DIV = 57;
const RIGHT_W = PAGE_W - SIDE * 2 - LEFT_W - DIV;
const U = 80;
const PAD = 16;
const BOX = U * 4 + PAD * 2 + 14;

/** The seven tangram pieces assembled as a square (side 4 units), as [vertices, fill role]. */
const PIECES: Array<[Pt[], number]> = [
  [[[0, 0], [4, 0], [2, 2]], 0],
  [[[0, 0], [0, 4], [2, 2]], 1],
  [[[4, 4], [2, 4], [4, 2]], 2],
  [[[4, 0], [4, 2], [3, 1]], 3],
  [[[3, 1], [4, 2], [3, 3], [2, 2]], 4],
  [[[2, 2], [3, 3], [1, 3]], 5],
  [[[0, 4], [2, 4], [3, 3], [1, 3]], 6],
];

function tangram(palette: Palette): React.ReactNode[] {
  const fills = [
    palette.primary,
    palette.secondary,
    palette.accent,
    mix(palette.primary, palette.accent, 0.55),
    mix(palette.secondary, palette.paper, 0.45),
    mix(palette.primary, palette.paper, 0.4),
    mix(palette.secondary, palette.primary, 0.5),
  ];
  return PIECES.map(([verts, role], i) => {
    const cx = verts.reduce((s, [x]) => s + x, 0) / verts.length;
    const cy = verts.reduce((s, [, y]) => s + y, 0) / verts.length;
    const dx = (cx - 2) * 3.5;
    const dy = (cy - 2) * 3.5;
    const mapped: Pt[] = verts.map(([x, y]) => [PAD + 7 + x * U + dx, PAD + 7 + y * U + dy]);
    return <polygon key={i} points={pts(mapped)} fill={fills[role]} strokeLinejoin="round" />;
  });
}

/** Split page: a narrow metadata column, a hairline, then an exploded tangram square above the title and parties. */
export const Tangram: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const hasMid = v.projectTitle || v.courseCode || v.courseTitle;

  return (
    <div
      style={{
        position: 'relative',
        boxSizing: 'border-box',
        width: '100%',
        height: '100%',
        padding: `56px ${SIDE}px`,
        display: 'flex',
        alignItems: 'stretch',
      }}
    >
      <div style={{ width: LEFT_W, flexShrink: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={80} />}
          <UniName p={p} width={LEFT_W - 4} align="left" size={22} maxLines={4} />
          <DocType p={p} align="left" maxWidth={LEFT_W} style={{ fontSize: 13, borderTop: `3px solid ${palette.accent}`, paddingTop: 12 }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <svg aria-hidden="true" width={92} height={28} viewBox="0 0 92 28" style={{ display: 'block' }}>
            <rect x={0} y={0} width={28} height={28} fill={palette.primary} />
            <polygon points="36,28 64,28 36,0" fill={palette.secondary} />
            <polygon points="72,28 92,28 92,8" fill={palette.accent} />
          </svg>
          <DateLine p={p} align="left" ruleWidth={LEFT_W} style={{ fontSize: 14 }} />
        </div>
      </div>

      <div style={{ width: DIV, flexShrink: 0, display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: 1.5, background: palette.primary, opacity: 0.55 }} />
      </div>

      <div style={{ width: RIGHT_W, flexShrink: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 0 }}>
        <svg aria-hidden="true" width={RIGHT_W} height={BOX} viewBox={`0 0 ${RIGHT_W} ${BOX}`} style={{ display: 'block', flexShrink: 0 }}>
          <g transform={`translate(${(RIGHT_W - BOX) / 2} 0)`}>{tangram(palette)}</g>
        </svg>

        {hasMid && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <ProjectTitle p={p} align="left" width={RIGHT_W - 6} size={30} maxHeight={200} maxLines={6} />
            <Course p={p} align="left" size={14.5} />
          </div>
        )}

        <Parties
          p={p}
          gap={18}
          nameSize={16}
          rowSize={13.5}
          columnStyle={(i) => ({ borderTop: `3px solid ${i === 0 ? palette.primary : palette.secondary}`, paddingTop: 10 })}
        />
      </div>
    </div>
  );
};
