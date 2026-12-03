import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const SIDE = 56;
const W = 794 - SIDE * 2;
const CX = 397;
const CY = 1092;
const R = 332;

/** Deterministic pseudo-random sequence so the sky never changes between renders. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

type P2 = [number, number];
const at = (dx: number, dy: number): P2 => [CX + dx, CY + dy];
const DIPPER: P2[] = [at(-232, -168), at(-192, -196), at(-150, -207), at(-108, -190), at(-100, -134), at(-34, -140), at(-28, -192)];
const CASSIOPEIA: P2[] = [at(72, -232), at(94, -190), at(124, -222), at(152, -184), at(186, -216)];

const sparkle = (x: number, y: number, r: number) => `M${x} ${y - r} L${x + r * 0.22} ${y - r * 0.22} L${x + r} ${y} L${x + r * 0.22} ${y + r * 0.22} L${x} ${y + r} L${x - r * 0.22} ${y + r * 0.22} L${x - r} ${y} L${x - r * 0.22} ${y - r * 0.22} Z`;

/** A dome of sky at the foot of the page: graduated rim, circles of declination, two constellations and scattered stars. */
const Dome: React.FC<{ line: string; faint: string; star: string; accent: string; sky: string; label: string; font: string }> = ({ line, faint, star, accent, sky, label, font }) => {
  const ticks: React.ReactNode[] = [];
  for (let a = 180; a <= 360; a += 2) {
    const long = a % 10 === 0;
    const rad = (a * Math.PI) / 180;
    const r1 = R - 8;
    const r2 = R - 8 - (long ? 14 : 7);
    ticks.push(<line key={a} x1={CX + r1 * Math.cos(rad)} y1={CY + r1 * Math.sin(rad)} x2={CX + r2 * Math.cos(rad)} y2={CY + r2 * Math.sin(rad)} stroke={line} strokeWidth={long ? 1.6 : 1} />);
  }
  const spokes: React.ReactNode[] = [];
  const labels: React.ReactNode[] = [];
  for (let a = 180; a <= 360; a += 30) {
    const rad = (a * Math.PI) / 180;
    spokes.push(<line key={a} x1={CX + 50 * Math.cos(rad)} y1={CY + 50 * Math.sin(rad)} x2={CX + (R - 30) * Math.cos(rad)} y2={CY + (R - 30) * Math.sin(rad)} stroke={faint} strokeWidth={1} />);
    if (a > 180 && a < 360) labels.push(<text key={a} x={CX + (R - 50) * Math.cos(rad)} y={CY + (R - 50) * Math.sin(rad) + 4} fontSize={11} fontFamily={font} textAnchor="middle" fill={label}>{a - 180}°</text>);
  }
  const rand = rng(7);
  const stars: React.ReactNode[] = [];
  for (let i = 0; i < 110; i += 1) {
    const ang = Math.PI + rand() * Math.PI;
    const rad = 16 + rand() * (R - 52);
    const x = CX + rad * Math.cos(ang);
    const y = CY + rad * Math.sin(ang);
    stars.push(<circle key={i} cx={x} cy={y} r={0.7 + rand() * 1.6} fill={star} opacity={0.45 + rand() * 0.55} />);
  }
  const sparkles: P2[] = [at(-300, -80), at(-120, -80), at(40, -120), at(250, -110), at(120, -290), at(-60, -280)];
  return (
    <>
      <circle cx={CX} cy={CY} r={R} fill={sky} />
      <circle cx={CX} cy={CY} r={R} fill="none" stroke={accent} strokeWidth={2.2} />
      <circle cx={CX} cy={CY} r={R - 8} fill="none" stroke={line} strokeWidth={1} />
      {ticks}
      {[250, 170, 90].map((r) => (
        <circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke={faint} strokeWidth={1.2} strokeDasharray="3 7" />
      ))}
      {spokes}
      {labels}
      {stars}
      {[DIPPER, CASSIOPEIA].map((pts, k) => (
        <g key={k}>
          <path d={pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join(' ') + (k === 0 ? ` L${DIPPER[3][0]} ${DIPPER[3][1]}` : '')} fill="none" stroke={accent} strokeWidth={1.6} strokeLinejoin="round" opacity={0.85} />
          {pts.map((q, i) => (
            <circle key={i} cx={q[0]} cy={q[1]} r={3.8} fill={star} stroke={accent} strokeWidth={1.4} />
          ))}
        </g>
      ))}
      {sparkles.map((q, i) => (
        <path key={i} d={sparkle(q[0], q[1], i % 2 ? 7 : 9)} fill={accent} />
      ))}
    </>
  );
};

/** Left-aligned cover above a half-visible planisphere; the date sits in a plate on the chart. */
export const StarChart: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, fonts, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <Dome line={withAlpha(palette.primary, 0.7)} faint={withAlpha(palette.primary, 0.3)} star={palette.ink} accent={palette.accent} sky={withAlpha(palette.paperAlt, 0.75)} label={palette.muted} font={fonts.body} />
      </Art>

      <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', padding: `56px ${SIDE}px 396px`, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <header style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={92} />}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10, flex: 1, minWidth: 0 }}>
            <UniName p={p} width={W - (showLogo ? 112 : 0)} size={30} align="left" maxLines={3} />
            <DocType p={p} variant="plain" align="left" maxWidth={W - (showLogo ? 112 : 0)} color={palette.accent} size={14} />
          </div>
        </header>

        <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
          {v.projectTitle && <div style={{ width: 56, height: 4, background: palette.accent }} />}
          <ProjectTitle p={p} width={W - 40} size={40} align="left" maxLines={5} maxHeight={200} />
          <Course p={p} align="left" size={16} />
        </main>

        <Parties
          p={p}
          gap={0}
          style={{ borderTop: `1.5px solid ${palette.primary}`, paddingTop: 14 }}
          columnStyle={(i) => ({ padding: i === 0 ? '0 22px 0 0' : '0 0 0 22px', borderLeft: i > 0 ? `1px solid ${withAlpha(palette.primary, 0.45)}` : undefined })}
        />
      </div>

      {v.submissionDate && (
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 40, display: 'flex', justifyContent: 'center' }}>
          <div style={{ background: withAlpha(palette.paper, 0.97), border: `1.5px solid ${palette.accent}`, borderRadius: 30, padding: '10px 28px', boxSizing: 'border-box', maxWidth: 500 }}>
            <DateLine p={p} align="center" ruleWidth={300} />
          </div>
        </div>
      )}
    </div>
  );
};
