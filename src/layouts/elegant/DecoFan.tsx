import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DateLine, DiamondRule, DocType, LOGO_MAX, PartyRow, ProjectTitle, UniName, r1 } from './parts';

const SIDE = 64;
const TEXT_W = PAGE_W - SIDE * 2 - 80;

/** Rectangle with two-step staircase corners (art deco). */
const steppedRect = (x: number, y: number, w: number, h: number, s: number): string => {
  const a = s;
  const b = s * 2;
  const x2 = x + w;
  const y2 = y + h;
  return `M${x + b} ${y} H${x2 - b} V${y + a} H${x2 - a} V${y + b} H${x2} V${y2 - b} H${x2 - a} V${y2 - a} H${x2 - b} V${y2} H${x + b} V${y2 - a} H${x + a} V${y2 - b} H${x} V${y + b} H${x + a} V${y + a} H${x + b} Z`;
};

const FAN = { cx: PAGE_W / 2, base: 186, r0: 28, r1: 116, rays: 16 };

const pt = (r: number, k: number) => {
  const t = Math.PI * (k / FAN.rays);
  return [r1(FAN.cx + r * Math.cos(t)), r1(FAN.base - r * Math.sin(t))] as const;
};

/** Art deco sunburst fan sitting on a stepped plinth. */
const Fan: React.FC<{ line: string; wedge: string }> = ({ line, wedge }) => {
  const wedges: React.ReactNode[] = [];
  const rays: React.ReactNode[] = [];
  for (let k = 0; k < FAN.rays; k += 2) {
    const [ax, ay] = pt(FAN.r0, k);
    const [bx, by] = pt(FAN.r1, k);
    const [cx, cy] = pt(FAN.r1, k + 1);
    const [dx, dy] = pt(FAN.r0, k + 1);
    wedges.push(<path key={`w${k}`} d={`M${ax} ${ay} L${bx} ${by} A${FAN.r1} ${FAN.r1} 0 0 0 ${cx} ${cy} L${dx} ${dy} A${FAN.r0} ${FAN.r0} 0 0 1 ${ax} ${ay} Z`} fill={wedge} />);
  }
  for (let k = 0; k <= FAN.rays; k += 1) {
    const [ax, ay] = pt(FAN.r0, k);
    const [bx, by] = pt(k % 2 === 0 ? FAN.r1 : FAN.r1 - 22, k);
    rays.push(<line key={`r${k}`} x1={ax} y1={ay} x2={bx} y2={by} stroke={line} strokeWidth={1.2} />);
  }
  const [lx, ly] = pt(FAN.r1, 0);
  const [rx, ry] = pt(FAN.r1, FAN.rays);
  return (
    <g>
      {wedges}
      {rays}
      <path d={`M${lx} ${ly} A${FAN.r1} ${FAN.r1} 0 0 0 ${rx} ${ry}`} fill="none" stroke={line} strokeWidth={1.6} />
      <path d={`M${r1(FAN.cx + 70)} ${FAN.base} A70 70 0 0 0 ${r1(FAN.cx - 70)} ${FAN.base}`} fill="none" stroke={line} strokeWidth={1} />
      <path d={`M${r1(FAN.cx + FAN.r0)} ${FAN.base} A${FAN.r0} ${FAN.r0} 0 0 0 ${r1(FAN.cx - FAN.r0)} ${FAN.base}`} fill="none" stroke={line} strokeWidth={1.2} />
      <rect x={FAN.cx - 150} y={FAN.base} width={300} height={2} fill={line} />
      <rect x={FAN.cx - 100} y={FAN.base + 7} width={200} height={2} fill={line} />
      <rect x={FAN.cx - 50} y={FAN.base + 14} width={100} height={2} fill={line} />
    </g>
  );
};

/** Sunburst fan crown over a stepped-corner frame, with the parties in a solid footer band. */
export const DecoFan: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const hasCourse = v.courseCode || v.courseTitle;
  const band = palette.onPrimary;
  const bandSoft = mix(palette.onPrimary, palette.primary, 0.15);
  const hasParties = v.submittedByName || v.submittedById || v.submittedBySection || v.submittedBySession || v.submittedByProgram || v.submittedToName || v.submittedToDesignation || v.submittedToDepartment || v.submittedToUniversity;
  const bandOn = hasParties || v.submissionDate;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <path d={steppedRect(26, 26, PAGE_W - 52, PAGE_H - 52, 12)} fill="none" stroke={palette.accent} strokeWidth={2} />
        <path d={steppedRect(38, 38, PAGE_W - 76, PAGE_H - 76, 12)} fill="none" stroke={withAlpha(palette.accent, 0.6)} strokeWidth={0.9} />
        <Fan line={palette.accent} wedge={withAlpha(palette.accent, 0.28)} />
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `236px ${SIDE}px 66px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'stretch',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: '0 40px' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX - 30} />}
          <UniName p={p} width={TEXT_W} size={33} />
          <DocType p={p} maxWidth={TEXT_W} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, minHeight: 0, padding: '0 40px' }}>
          <DiamondRule color={palette.accent} width={260} />
          <ProjectTitle p={p} width={TEXT_W} size={33} maxHeight={200} />
          {hasCourse && <Course p={p} />}
        </main>

        {bandOn ? (
          <footer style={{ background: palette.primary, padding: '28px 40px 26px', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <PartyRow p={p} align="center" divider={withAlpha(palette.onPrimary, 0.45)} gap={22} block={{ nameSize: 17, rowSize: 14, titleColor: band, nameColor: band, rowColor: bandSoft, labelColor: band }} />
            <DateLine p={p} color={bandSoft} valueColor={band} ruleWidth={280} />
          </footer>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
};
