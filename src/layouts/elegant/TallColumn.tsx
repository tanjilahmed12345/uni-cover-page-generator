import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { Art, Course, DateLine, DiamondRule, DocType, LOGO_MAX, PartyBlock, ProjectTitle, UniName, dropPath, partyCols } from './parts';

const COL_X = 207;
const COL_W = PAGE_W - COL_X * 2;
const CX = PAGE_W / 2;

/** A slim hairline with a teardrop at each end, in the page margin. */
const Hang: React.FC<{ x: number; y1: number; y2: number; color: string }> = ({ x, y1, y2, color }) => (
  <g>
    <line x1={x} y1={y1} x2={x} y2={y2} stroke={color} strokeWidth={1.2} />
    <path d={dropPath(x, y2, 34, 5.5)} fill={color} />
    <path d={dropPath(x, y1, 34, 5.5)} fill={color} transform={`rotate(180 ${x} ${y1})`} />
  </g>
);

/** Tall narrow centred column between two hairlines that end in teardrops; pendants hang from the top and rise from the bottom. */
export const TallColumn: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const cols = partyCols(p);
  const hasCourse = v.courseCode || v.courseTitle;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <Hang x={176} y1={128} y2={982} color={palette.accent} />
        <Hang x={PAGE_W - 176} y1={128} y2={982} color={palette.accent} />
        <line x1={CX} y1={0} x2={CX} y2={46} stroke={palette.accent} strokeWidth={1.2} />
        <path d={dropPath(CX, 46, 42, 6.5)} fill={palette.accent} />
        <line x1={CX} y1={PAGE_H} x2={CX} y2={PAGE_H - 46} stroke={palette.accent} strokeWidth={1.2} />
        <path d={dropPath(CX, PAGE_H - 46, 42, 6.5)} fill={palette.accent} transform={`rotate(180 ${CX} ${PAGE_H - 46})`} />
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `108px ${COL_X}px 104px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'stretch',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={84} />}
          <UniName p={p} width={COL_W} size={25} maxLines={3} />
          <DocType p={p} maxWidth={COL_W} size={13} />
          <DiamondRule color={palette.accent} width={150} style={{ marginTop: 6 }} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, minHeight: 0 }}>
          <ProjectTitle p={p} width={COL_W} size={27} maxLines={8} maxHeight={190} />
          {hasCourse && <Course p={p} size={13.5} />}
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: 16 }}>
          {cols.map((c, i) => (
            <React.Fragment key={c.title}>
              {i > 0 && <DiamondRule color={palette.accent} width={70} />}
              <PartyBlock p={p} col={c} align="center" nameSize={16} rowSize={13} />
            </React.Fragment>
          ))}
          <DateLine p={p} ruleWidth={200} style={{ marginTop: 4 }} />
        </footer>
      </div>
    </div>
  );
};
