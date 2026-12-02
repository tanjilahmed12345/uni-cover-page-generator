import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, LOGO_MAX, Parties, ProjectTitle, UniName } from './parts';
import { r1, smoothOpen, type Pt } from './geo';

const SIDE = 72;
const CONTENT_W = PAGE_W - SIDE * 2;
const TOP_BANK_H = 330;
const LOWER_TOP = 520;

/** Centre line of the river (x, y) and its width at each knot. */
const CENTRE: Array<[number, number, number]> = [
  [-30, 452, 34],
  [120, 410, 40],
  [300, 436, 46],
  [470, 482, 52],
  [640, 436, 46],
  [830, 398, 38],
];

const shift = (pts: Pt[], dy: number): Pt[] => pts.map(([x, y]) => [x, y + dy]);

/** A meandering river that cuts the page in two: header on the upper bank, details on the lower. */
export const River: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const dark = palette.isDark;
  const water = mix(palette.paper, palette.secondary, dark ? 0.55 : 0.75);
  const centre: Pt[] = CENTRE.map(([x, y]) => [x, y]);
  const top: Pt[] = CENTRE.map(([x, y, w]) => [x, y - w / 2]);
  const bottom: Pt[] = CENTRE.map(([x, y, w]) => [x, y + w / 2]);
  const ribbon = `${smoothOpen(top)} ${smoothOpen([...bottom].reverse()).replace(/^M/, 'L')} Z`;
  const lowerField = `${smoothOpen(bottom)} L${PAGE_W + 30} ${PAGE_H} L-30 ${PAGE_H} Z`;

  const ripples: React.ReactNode[] = [];
  for (let k = 1; k <= 12; k += 1) {
    const dy = k * 30 + k * k * 1.6;
    if (dy < PAGE_H - 440) {
      ripples.push(<path key={k} d={smoothOpen(shift(bottom, dy))} fill="none" stroke={withAlpha(palette.secondary, Math.max(0.1, 0.34 - k * 0.025))} strokeWidth={1.3} />);
    }
  }
  const reeds: React.ReactNode[] = [];
  for (const [x, y, w] of [CENTRE[1], CENTRE[3], CENTRE[4]]) {
    const base = y - w / 2 + 3;
    for (let i = 0; i < 5; i += 1) {
      const dx = (i - 2) * 9;
      const h = 44 + ((i * 17) % 22);
      const lean = (i - 2) * 4;
      reeds.push(
        <g key={`${x}-${i}`}>
          <path d={`M${x + dx} ${r1(base)} Q${x + dx + lean * 0.4} ${r1(base - h / 2)} ${x + dx + lean} ${r1(base - h)}`} fill="none" stroke={palette.primary} strokeWidth={2} strokeLinecap="round" />
          {i % 2 === 0 && <ellipse cx={x + dx + lean} cy={r1(base - h - 6)} rx={3} ry={8} fill={palette.accent} />}
        </g>,
      );
    }
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <path d={lowerField} fill={palette.paperAlt} opacity={0.7} />
        {ripples}
        <path d={ribbon} fill={water} />
        <path d={smoothOpen(top)} fill="none" stroke={withAlpha(palette.primary, 0.55)} strokeWidth={2} />
        <path d={smoothOpen(bottom)} fill="none" stroke={withAlpha(palette.primary, 0.55)} strokeWidth={2} />
        <path d={smoothOpen(shift(centre, -7))} fill="none" stroke={withAlpha(palette.paper, 0.6)} strokeWidth={2} strokeDasharray="90 60 30 80" strokeLinecap="round" />
        <path d={smoothOpen(shift(centre, 8))} fill="none" stroke={withAlpha(palette.paper, 0.45)} strokeWidth={2} strokeDasharray="50 70 110 40" strokeDashoffset={40} strokeLinecap="round" />
        {reeds}
      </Art>

      <header
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: TOP_BANK_H,
          boxSizing: 'border-box',
          padding: `34px ${SIDE}px 0`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 12,
          textAlign: 'center',
        }}
      >
        {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
        <UniName p={p} width={CONTENT_W} size={36} />
        <DocType p={p} variant="pill" maxWidth={CONTENT_W - 100} />
      </header>

      <div
        style={{
          position: 'absolute',
          left: 0,
          width: '100%',
          top: LOWER_TOP,
          bottom: 0,
          boxSizing: 'border-box',
          padding: `0 ${SIDE}px 58px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%', minHeight: 0 }}>
          <ProjectTitle p={p} width={CONTENT_W} size={32} maxHeight={170} />
          <Course p={p} />
        </main>

        <footer style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Parties
            p={p}
            gap={0}
            nameSize={17}
            rowSize={13.5}
            columnStyle={(i) => ({ padding: i === 0 ? '0 24px 0 0' : '0 0 0 24px', borderLeft: i > 0 ? `2px solid ${palette.accent}` : undefined })}
          />
          <DateLine p={p} ruleWidth={CONTENT_W} />
        </footer>
      </div>
    </div>
  );
};
