import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';
import { LOGO_MAX } from './util';
import { r1 } from './geo';

const SIDE = 64;
const SCENE_TOP = 846;
const HORIZON = 992;

/** A nouka (country boat) with a curved hull, thatched cabin and a patched sail; origin at the waterline. */
const Boat: React.FC<{ x: number; y: number; s: number; hull: string; trim: string; sail: string; roof: string }> = ({ x, y, s, hull, trim, sail, roof }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={78} y1={0} x2={78} y2={-84} stroke={hull} strokeWidth={3} strokeLinecap="round" />
    <path d="M80 -82Q128 -48 134 -14L80 -12Z" fill={sail} stroke={hull} strokeWidth={2} strokeLinejoin="round" />
    <path d="M80 -56Q108 -42 118 -30M80 -34Q96 -28 104 -22" fill="none" stroke={hull} strokeOpacity={0.45} strokeWidth={1.4} />
    <path d="M-52 -2L-52 -24Q-4 -62 44 -24L44 -2Z" fill={roof} stroke={hull} strokeWidth={2} strokeLinejoin="round" />
    <path d="M-34 -6L-34 -22M-4 -6L-4 -34M26 -6L26 -22" stroke={hull} strokeOpacity={0.5} strokeWidth={1.6} />
    <path d="M-138 -26C-124 18 -82 28 0 28C84 28 126 18 144 -34C102 -8 50 -2 0 -2C-52 -2 -102 -8 -138 -26Z" fill={hull} />
    <path d="M-112 -2C-70 4 -30 4 0 4C34 4 78 2 118 -8" fill="none" stroke={trim} strokeWidth={3} strokeLinecap="round" />
    <path d="M-150 -44Q-140 -34 -138 -26M156 -48Q148 -40 144 -34" fill="none" stroke={hull} strokeWidth={3} strokeLinecap="round" />
  </g>
);

const wavy = (x: number, y: number, len: number): string => {
  let d = `M${x} ${y}`;
  const n = Math.max(1, Math.round(len / 28));
  for (let i = 0; i < n; i += 1) d += `q7 -5 14 0t14 0`;
  return d;
};

/** Left-aligned cover resting on a river scene: sun on the horizon, a boat under sail, ripples along the bottom. */
export const Nouka: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const dark = palette.isDark;
  const water = mix(palette.paperAlt, palette.secondary, dark ? 0.4 : 0.38);
  const bank = withAlpha(palette.secondary, dark ? 0.55 : 0.45);
  const textW = showLogo ? 480 : 666;
  const hasMain = v.projectTitle || hasCourse;

  const ripples: React.ReactNode[] = [];
  [
    [40, 1030, 140],
    [250, 1052, 200],
    [520, 1034, 180],
    [90, 1084, 220],
    [400, 1098, 160],
    [610, 1076, 150],
    [180, 1062, 90],
  ].forEach(([x, y, l], i) => {
    ripples.push(<path key={i} d={wavy(x, y, l)} fill="none" stroke={withAlpha(palette.paper, dark ? 0.35 : 0.8)} strokeWidth={2} strokeLinecap="round" />);
  });

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={0} y={SCENE_TOP} width={PAGE_W} height={HORIZON - SCENE_TOP} fill={palette.paperAlt} />
        <circle cx={612} cy={HORIZON} r={74} fill={palette.accent} />
        <circle cx={612} cy={HORIZON} r={90} fill="none" stroke={withAlpha(palette.accent, 0.5)} strokeWidth={2} strokeDasharray="2 8" strokeLinecap="round" />
        <path d={`M0 ${HORIZON}Q70 ${HORIZON - 30} 150 ${HORIZON - 8}T300 ${HORIZON - 10}T430 ${HORIZON - 2}L430 ${HORIZON}Z`} fill={bank} />
        <path d={`M690 ${HORIZON}Q740 ${HORIZON - 22} ${PAGE_W} ${HORIZON - 12}L${PAGE_W} ${HORIZON}Z`} fill={bank} />
        {[
          [80, 930],
          [112, 912],
          [140, 936],
        ].map(([x, y], i) => (
          <path key={i} d={`M${x - 9} ${y}Q${x - 4} ${y - 7} ${x} ${y}Q${x + 4} ${y - 7} ${x + 9} ${y}`} fill="none" stroke={palette.primary} strokeWidth={1.8} strokeLinecap="round" />
        ))}
        <rect x={0} y={SCENE_TOP} width={PAGE_W} height={3} fill={palette.primary} />
        <rect x={0} y={HORIZON} width={PAGE_W} height={PAGE_H - HORIZON} fill={water} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={r1(612 - 52 + i * 11)} y={HORIZON + 14 + i * 20} width={r1(104 - i * 22)} height={4} rx={2} fill={withAlpha(palette.accent, 0.8 - i * 0.14)} />
        ))}
        {ripples}
        <Boat x={290} y={1036} s={1.1} hull={palette.primary} trim={palette.accent} sail={palette.paper} roof={mix(palette.accent, palette.paper, 0.35)} />
        <path d={wavy(120, 1050, 330)} fill="none" stroke={withAlpha(palette.primary, 0.5)} strokeWidth={2} strokeLinecap="round" />
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `${SIDE - 6}px ${SIDE}px ${PAGE_H - SCENE_TOP + 24}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          textAlign: 'left',
        }}
      >
        <header style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24, width: '100%' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12, width: textW, minWidth: 0 }}>
            <UniName p={p} width={textW} size={32} align="left" />
            <DocType p={p} align="left" maxWidth={textW} style={{ paddingTop: 8, borderTop: `3px solid ${palette.accent}`, width: 'fit-content' }} />
          </div>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX - 20} />}
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 610, minHeight: 0 }}>
          <div style={{ paddingLeft: 20, borderLeft: hasMain ? `5px solid ${palette.primary}` : undefined, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <ProjectTitle p={p} width={580} size={29} align="left" maxHeight={170} />
            <Course p={p} align="left" size={15} />
          </div>
        </main>

        <footer style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Parties
            p={p}
            gap={32}
            nameSize={16}
            rowSize={13.5}
            columnStyle={() => ({ borderTop: `2px solid ${palette.primary}`, paddingTop: 8 })}
          />
          <DateLine p={p} align="left" ruleWidth={280} />
        </footer>
      </div>
    </div>
  );
};
