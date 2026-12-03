import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DateLine, DiamondRule, DocType, LOGO_MAX, PartyRow, ProjectTitle, UniName, r1, rng } from './parts';

const CARD = 46;
const TEXT_X = CARD + 60;
const TEXT_W = PAGE_W - TEXT_X * 2;

/** Rectangle outline whose edge wobbles a little, like a hand-torn (deckled) card. */
function deckledPath(x: number, y: number, w: number, h: number, step: number, amp: number, seed: number): string {
  const rand = rng(seed);
  const pts: string[] = [];
  const j = () => (rand() - 0.5) * 2 * amp;
  for (let i = 0; i <= w; i += step) pts.push(`${r1(x + i)} ${r1(y + j())}`);
  for (let i = step; i <= h; i += step) pts.push(`${r1(x + w + j())} ${r1(y + i)}`);
  for (let i = w - step; i >= 0; i -= step) pts.push(`${r1(x + i)} ${r1(y + h + j())}`);
  for (let i = h - step; i > 0; i -= step) pts.push(`${r1(x + j())} ${r1(y + i)}`);
  return `M${pts.join(' L')} Z`;
}

const Lozenge: React.FC<{ x: number; y: number; r: number; fill: string }> = ({ x, y, r, fill }) => (
  <path d={`M${x} ${y - r} L${x + r} ${y} L${x} ${y + r} L${x - r} ${y} Z`} fill={fill} />
);

/** Double-bordered page with a deckled-edge card in the middle, like a formal invitation. */
export const Invitation: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const w = PAGE_W - CARD * 2;
  const h = PAGE_H - CARD * 2;
  const inner = CARD + 20;
  const headerOn = v.universityName || v.documentType || showLogo;
  const hasCourse = v.courseCode || v.courseTitle;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={0} y={0} width={PAGE_W} height={PAGE_H} fill={palette.paperAlt} />
        <rect x={14} y={14} width={PAGE_W - 28} height={PAGE_H - 28} fill="none" stroke={palette.accent} strokeWidth={2} />
        <rect x={22} y={22} width={PAGE_W - 44} height={PAGE_H - 44} fill="none" stroke={palette.accent} strokeWidth={0.8} />
        <path d={deckledPath(CARD, CARD + 3, w, h, 7, 1.6, 11)} fill={withAlpha(palette.ink, 0.16)} />
        <path d={deckledPath(CARD, CARD, w, h, 7, 1.6, 11)} fill={palette.paper} stroke={mix(palette.paper, palette.accent, 0.4)} strokeWidth={0.8} />
        <rect x={inner} y={inner} width={PAGE_W - inner * 2} height={PAGE_H - inner * 2} fill="none" stroke={palette.accent} strokeWidth={1.2} />
        <rect x={inner + 5} y={inner + 5} width={PAGE_W - (inner + 5) * 2} height={PAGE_H - (inner + 5) * 2} fill="none" stroke={withAlpha(palette.accent, 0.55)} strokeWidth={0.7} />
        {[
          [inner, inner],
          [PAGE_W - inner, inner],
          [inner, PAGE_H - inner],
          [PAGE_W - inner, PAGE_H - inner],
        ].map(([x, y]) => (
          <Lozenge key={`${x}-${y}`} x={x} y={y} r={7} fill={palette.accent} />
        ))}
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `${CARD + 62}px ${TEXT_X}px ${CARD + 58}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'stretch',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
          <UniName p={p} width={TEXT_W} size={34} />
          {headerOn && <DiamondRule color={palette.accent} width={200} style={{ margin: '4px 0' }} />}
          <DocType p={p} maxWidth={TEXT_W} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, minHeight: 0 }}>
          <ProjectTitle p={p} width={TEXT_W} size={34} maxHeight={230} />
          {v.projectTitle && hasCourse && <DiamondRule color={palette.accent} width={90} />}
          <Course p={p} />
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <PartyRow p={p} align="center" divider={palette.accent} gap={22} block={{ nameSize: 18, rowSize: 14 }} />
          <DateLine p={p} ruleWidth={260} />
        </footer>
      </div>
    </div>
  );
};
