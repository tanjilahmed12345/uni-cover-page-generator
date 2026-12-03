import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';
import { StitchFlower } from './motifs';
import { LOGO_MAX } from './util';
import { diamond } from './geo';

const SIDE = 96;
const CONTENT_W = PAGE_W - SIDE * 2;

const StitchBand: React.FC<{ line: string; fill: string; dot: string; width?: number }> = ({ line, fill, dot, width = 340 }) => {
  const mid = width / 2;
  return (
    <svg aria-hidden="true" width={width} height={24} viewBox={`0 0 ${width} 24`} style={{ display: 'block', flexShrink: 0 }}>
      <line x1={0} y1={12} x2={width} y2={12} stroke={line} strokeWidth={2.4} strokeDasharray="7 6" strokeLinecap="round" />
      {[-2, -1, 0, 1, 2].map((k) => (
        <g key={k}>
          <path d={diamond(mid + k * 64, 12, k === 0 ? 30 : 22, k === 0 ? 24 : 18)} fill={k === 0 ? fill : 'none'} stroke={k === 0 ? 'none' : fill} strokeWidth={2} strokeDasharray={k === 0 ? undefined : '3 3'} />
          <circle cx={mid + k * 64} cy={12} r={k === 0 ? 3.4 : 2.2} fill={k === 0 ? dot : fill} />
        </g>
      ))}
    </svg>
  );
};

/** Nakshi kantha cloth: three nested running-stitch borders, stitched corner flowers and a stitched divider. */
export const Kantha: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const hasMain = v.projectTitle || hasCourse;

  const frame = (inset: number) => ({ x: inset, y: inset, width: PAGE_W - inset * 2, height: PAGE_H - inset * 2, fill: 'none' as const });

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect {...frame(26)} stroke={palette.primary} strokeWidth={2.6} strokeDasharray="10 6" strokeLinecap="round" />
        <rect {...frame(38)} stroke={palette.secondary} strokeWidth={3} strokeDasharray="2 7" strokeLinecap="round" />
        <rect {...frame(50)} stroke={palette.accent} strokeWidth={2} strokeDasharray="14 6" strokeLinecap="round" />
        {[
          [84, 84],
          [PAGE_W - 84, 84],
          [84, PAGE_H - 84],
          [PAGE_W - 84, PAGE_H - 84],
        ].map(([x, y]) => (
          <StitchFlower key={`${x}-${y}`} x={x} y={y} r={22} a={palette.primary} b={palette.secondary} />
        ))}
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `82px ${SIDE}px 82px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
          <UniName p={p} width={CONTENT_W - 20} size={35} />
          <DocType p={p} variant="rules" maxWidth={CONTENT_W - 120} style={{ paddingLeft: 18, paddingRight: 18 }} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, width: '100%', minHeight: 0 }}>
          {hasMain && <StitchBand line={palette.primary} fill={palette.secondary} dot={palette.accent} />}
          <ProjectTitle p={p} width={CONTENT_W - 20} size={31} maxHeight={190} />
          <Course p={p} />
        </main>

        <footer style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Parties
            p={p}
            gap={0}
            nameSize={17}
            rowSize={14}
            columnStyle={(i) => ({
              padding: i === 0 ? '0 26px 0 0' : '0 0 0 26px',
              borderLeft: i > 0 ? `2.5px dashed ${palette.accent}` : undefined,
            })}
          />
          <DateLine p={p} ruleWidth={CONTENT_W} />
        </footer>
      </div>
    </div>
  );
};
