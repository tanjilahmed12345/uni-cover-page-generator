import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { Art, Course, DateLine, DocType, LOGO_MAX, LeafRule, Parties, ProjectTitle, UniName } from './parts';
import { leafPath, r1 } from './geo';

const TEXT_X = 204;
const RIGHT = 70;
const TEXT_W = PAGE_W - TEXT_X - RIGHT;

interface Stalk {
  x: number;
  w: number;
  gap: number;
  offset: number;
  tone: 0 | 1 | 2;
  /** Node indexes (from the top) that carry a leafy branch. */
  branches: number[];
}

const STALKS: Stalk[] = [
  { x: 24, w: 20, gap: 176, offset: 60, tone: 1, branches: [2, 5] },
  { x: 66, w: 24, gap: 196, offset: 120, tone: 0, branches: [1, 3] },
  { x: 112, w: 18, gap: 158, offset: 20, tone: 2, branches: [0, 2, 4, 6] },
  { x: 150, w: 10, gap: 134, offset: 90, tone: 1, branches: [] },
];

/** Leafy branch growing right and up from a node on a stalk. */
const Branch: React.FC<{ x: number; y: number; a: string; b: string; stem: string; seed: number }> = ({ x, y, a, b, stem, seed }) => {
  const reach = 30 + (seed % 3) * 5;
  const fan = [-62, -34, -8, 20];
  return (
    <g>
      <path d={`M${x} ${y} Q${x + reach * 0.5} ${y - 6} ${x + reach} ${y - 16}`} fill="none" stroke={stem} strokeWidth={2.2} strokeLinecap="round" />
      {fan.map((deg, i) => (
        <path key={i} d={leafPath(58 - i * 4, 6.5)} transform={`translate(${x + reach} ${y - 16}) rotate(${deg + 70})`} fill={i % 2 === 0 ? a : b} />
      ))}
    </g>
  );
};

/** Bamboo stalks with nodes and leafy branches running down the left edge; text in a column on the right. */
export const Bamboo: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const tones = [palette.secondary, mix(palette.secondary, palette.primary, 0.45), mix(palette.secondary, palette.paper, 0.3)];
  const shine = mix(palette.paper, palette.secondary, 0.35);
  const node = palette.primary;

  const stalks = STALKS.map((s, si) => {
    const nodes: React.ReactNode[] = [];
    let i = 0;
    for (let y = s.offset - s.gap; y < PAGE_H + s.gap; y += s.gap, i += 1) {
      nodes.push(<rect key={`n${si}-${i}`} x={s.x - s.w / 2 - 2} y={y} width={s.w + 4} height={8} rx={4} fill={node} />);
      if (s.branches.includes(i)) {
        nodes.push(<Branch key={`b${si}-${i}`} x={s.x + s.w / 2} y={y + 4} a={palette.primary} b={mix(palette.secondary, palette.paper, 0.2)} stem={palette.primary} seed={si + i} />);
      }
    }
    return (
      <g key={si}>
        <rect x={s.x - s.w / 2} y={-10} width={s.w} height={PAGE_H + 20} rx={s.w / 2.5} fill={tones[s.tone]} />
        <rect x={r1(s.x - s.w / 2 + s.w * 0.16)} y={-10} width={r1(s.w * 0.2)} height={PAGE_H + 20} fill={shine} opacity={0.55} />
        {nodes}
      </g>
    );
  });

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <circle cx={PAGE_W - 110} cy={150} r={130} fill={palette.paperAlt} />
        {stalks}
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `64px ${RIGHT}px 62px ${TEXT_X}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'stretch',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
          <UniName p={p} width={TEXT_W} size={35} align="left" />
          <DocType p={p} align="left" maxWidth={TEXT_W} />
          {(v.universityName || v.documentType || showLogo) && <LeafRule line={palette.accent} leaf={palette.secondary} align="left" width={150} />}
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16, minHeight: 0 }}>
          <ProjectTitle p={p} width={TEXT_W} size={33} align="left" maxHeight={210} />
          <Course p={p} align="left" />
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Parties
            p={p}
            gap={0}
            nameSize={17}
            rowSize={13.5}
            columnStyle={(i) => ({ padding: i === 0 ? '0 18px 0 0' : '0 0 0 18px', borderLeft: i > 0 ? `3px solid ${palette.accent}` : undefined })}
          />
          <DateLine p={p} align="left" ruleWidth={TEXT_W} />
        </footer>
      </div>
    </div>
  );
};
