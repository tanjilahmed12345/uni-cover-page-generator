import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { Art, Course, DateLine, DiamondRule, DocType, LOGO_MAX, PartyBlock, ProjectTitle, UniName, partyCols } from './parts';

const LEFT = 150;
const RIGHT = 196;
const TEXT_W = PAGE_W - LEFT - RIGHT;
const CELL = 92;

/** One vertical filigree unit centred on x = 0: a stem with two opposed scrolls and a jewel at the join. */
const Unit: React.FC<{ color: string }> = ({ color }) => (
  <g fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round">
    <path d={`M0 0 V${CELL}`} />
    <path d="M0 46 C22 46 34 30 28 16 C24 6 12 8 14 18 C15 24 22 24 22 19" />
    <path d="M0 46 C-22 46 -34 62 -28 76 C-24 86 -12 84 -14 74 C-15 68 -22 68 -22 73" />
    <path d="M0 20 C8 20 12 14 10 8" strokeWidth={1.1} />
    <path d="M0 72 C-8 72 -12 78 -10 84" strokeWidth={1.1} />
    <path d="M0 42 L4 46 L0 50 L-4 46 Z" fill={color} stroke="none" />
    <circle cx={22} cy={19} r={2} fill={color} stroke="none" />
    <circle cx={-22} cy={73} r={2} fill={color} stroke="none" />
  </g>
);

/** A strip of filigree units down the whole page height. */
const Strip: React.FC<{ x: number; scale: number; color: string }> = ({ x, scale, color }) => {
  const rows = Math.ceil(PAGE_H / (CELL * scale)) + 1;
  return (
    <g>
      {Array.from({ length: rows }, (_, i) => (
        <g key={i} transform={`translate(${x} ${i * CELL * scale - 14}) scale(${scale})`}>
          <Unit color={color} />
        </g>
      ))}
    </g>
  );
};

/** Filigree scroll borders on the left and right edges only, with a left-aligned, asymmetric text stack. */
export const FiligreeSides: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const cols = partyCols(p);
  const hasCourse = v.courseCode || v.courseTitle;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <Strip x={66} scale={1} color={palette.accent} />
        <line x1={112} y1={0} x2={112} y2={PAGE_H} stroke={palette.accent} strokeWidth={1} />
        <Strip x={PAGE_W - 42} scale={0.62} color={palette.accent} />
        <line x1={PAGE_W - 72} y1={0} x2={PAGE_W - 72} y2={PAGE_H} stroke={palette.accent} strokeWidth={0.8} />
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `88px ${RIGHT}px 72px ${LEFT}px`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX - 30} style={{ marginBottom: 6 }} />}
          <UniName p={p} width={TEXT_W} size={31} align="left" maxLines={3} />
          <DocType p={p} align="left" maxWidth={TEXT_W} color={palette.secondary} />
          {(v.universityName || v.documentType || showLogo) && <DiamondRule color={palette.accent} width={130} align="left" style={{ marginTop: 6 }} />}
        </header>

        <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18, padding: '28px 0' }}>
          <ProjectTitle p={p} width={TEXT_W} size={36} align="left" maxHeight={250} />
          {hasCourse && <Course p={p} align="left" />}
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {cols.map((c) => (
            <PartyBlock key={c.title} p={p} col={c} nameSize={17} rowSize={14} style={{ paddingTop: 10, borderTop: `1px solid ${palette.accent}` }} />
          ))}
          <DateLine p={p} align="left" ruleWidth={TEXT_W} style={{ marginTop: 4 }} />
        </footer>
      </div>
    </div>
  );
};
