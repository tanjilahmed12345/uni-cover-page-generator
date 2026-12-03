import React from 'react';
import type { LayoutProps, Palette } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';
import { Rosette } from './motifs';
import { r1 } from './geo';

const POND_H = 268;
const LEFT = 130;
const RIGHT = 64;
const COL_W = PAGE_W - LEFT - RIGHT;
const LOGO_PLATE = 148;
const LOGO_CX = PAGE_W - RIGHT - LOGO_PLATE / 2;
const LOGO_CY = 136;

/** Lily pad seen from above: a circle with a notch cut to the centre. */
const Pad: React.FC<{ x: number; y: number; r: number; rot: number; fill: string; vein: string }> = ({ x, y, r, rot, fill, vein }) => {
  const a0 = (14 * Math.PI) / 180;
  const p0 = `${r1(Math.cos(a0) * r)} ${r1(Math.sin(a0) * r)}`;
  const p1 = `${r1(Math.cos(a0) * r)} ${r1(-Math.sin(a0) * r)}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M0 0L${p0}A${r} ${r} 0 1 1 ${p1}Z`} fill={fill} stroke={vein} strokeWidth={1.4} strokeLinejoin="round" />
      {[40, 90, 140, 190, 240, 290, 330].map((deg) => (
        <line key={deg} x1={0} y1={0} x2={r1(Math.cos((deg * Math.PI) / 180) * r * 0.78)} y2={r1(Math.sin((deg * Math.PI) / 180) * r * 0.78)} stroke={vein} strokeWidth={1} strokeOpacity={0.6} />
      ))}
    </g>
  );
};

/** Shapla (water lily) seen from above: three rings of pointed petals around a golden heart. */
const Shapla: React.FC<{ x: number; y: number; s: number; palette: Palette }> = ({ x, y, s, palette }) => {
  const petalFill = palette.isDark ? mix(palette.paper, palette.ink, 0.85) : palette.paper;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Rosette x={0} y={0} n={8} len={72} wid={19} fill={petalFill} stroke={palette.primary} strokeWidth={1.6} />
      <Rosette x={0} y={0} n={8} len={52} wid={15} fill={petalFill} stroke={palette.primary} strokeWidth={1.4} rot={22.5} />
      <Rosette x={0} y={0} n={6} len={30} wid={10} fill={mix(petalFill, palette.accent, 0.45)} stroke={palette.primary} strokeWidth={1.2} rot={10} />
      <circle r={9} fill={palette.accent} />
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx={r1(Math.cos((i / 10) * Math.PI * 2) * 14)} cy={r1(Math.sin((i / 10) * Math.PI * 2) * 14)} r={1.8} fill={palette.primary} />
      ))}
    </g>
  );
};

/** Right-aligned cover under a pond strip of shaplas and lily pads, with the logo on a round plate. */
export const ShaplaPond: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const water = withAlpha(palette.secondary, palette.isDark ? 0.3 : 0.22);
  const pad = mix(palette.secondary, palette.paper, palette.isDark ? 0.25 : 0.2);

  const steps = 20;
  let edge = `M${PAGE_W} ${POND_H - 6}`;
  for (let i = 0; i < steps; i += 1) edge += `q${r1(-PAGE_W / steps / 2)} 14 ${r1(-PAGE_W / steps)} 0`;
  const wave = `M0 0H${PAGE_W}V${POND_H - 6}${edge.slice(edge.indexOf('q'))}Z`;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <path d={wave} fill={water} />
        <path d={edge} fill="none" stroke={withAlpha(palette.primary, 0.5)} strokeWidth={1.4} />
        {[
          [120, 180, 112],
          [380, 120, 96],
          [560, 214, 130],
        ].map(([cx, cy, rx], i) => (
          <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={rx * 0.2} fill="none" stroke={withAlpha(palette.primary, 0.22)} strokeWidth={1.4} />
        ))}
        <Pad x={60} y={70} r={44} rot={20} fill={pad} vein={palette.primary} />
        <Pad x={250} y={210} r={52} rot={200} fill={pad} vein={palette.primary} />
        <Pad x={440} y={64} r={40} rot={110} fill={pad} vein={palette.primary} />
        <Pad x={560} y={218} r={34} rot={300} fill={pad} vein={palette.primary} />
        <Pad x={PAGE_W - 40} y={236} r={30} rot={60} fill={pad} vein={palette.primary} />
        <Shapla x={150} y={118} s={1.15} palette={palette} />
        <Shapla x={380} y={150} s={0.85} palette={palette} />
        <Shapla x={528} y={112} s={0.62} palette={palette} />
        {showLogo ? (
          <g>
            <circle cx={LOGO_CX} cy={LOGO_CY} r={LOGO_PLATE / 2 + 7} fill={palette.paper} />
            <circle cx={LOGO_CX} cy={LOGO_CY} r={LOGO_PLATE / 2 + 7} fill="none" stroke={palette.primary} strokeWidth={1.6} />
            <circle cx={LOGO_CX} cy={LOGO_CY} r={LOGO_PLATE / 2 - 2} fill="none" stroke={palette.accent} strokeWidth={2} strokeDasharray="1 6" strokeLinecap="round" />
          </g>
        ) : (
          <Shapla x={LOGO_CX} y={LOGO_CY} s={1.05} palette={palette} />
        )}
      </Art>

      {showLogo && (
        <div style={{ position: 'absolute', left: LOGO_CX - LOGO_PLATE / 2, top: LOGO_CY - LOGO_PLATE / 2, width: LOGO_PLATE, height: LOGO_PLATE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Logo logo={logo} visible={v.logo} maxSize={104} />
        </div>
      )}

      <div
        style={{
          position: 'absolute',
          left: 0,
          top: POND_H + 26,
          width: '100%',
          bottom: 0,
          boxSizing: 'border-box',
          padding: `0 ${RIGHT}px 62px ${LEFT}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          textAlign: 'right',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12, width: COL_W }}>
          <UniName p={p} width={COL_W} size={34} align="right" />
          <DocType p={p} align="right" maxWidth={COL_W} style={{ paddingLeft: 18 }} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 14, width: COL_W, minHeight: 0 }}>
          <ProjectTitle p={p} width={COL_W} size={30} align="right" maxHeight={200} />
          <Course p={p} align="right" />
        </main>

        <footer style={{ width: COL_W, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 16 }}>
          <Parties
            p={p}
            align="right"
            gap={28}
            style={{ width: '100%' }}
            nameSize={17}
            rowSize={14}
            columnStyle={() => ({ borderTop: `2.5px solid ${palette.accent}`, paddingTop: 10 })}
          />
          <DateLine p={p} align="right" ruleWidth={300} />
        </footer>
      </div>
    </div>
  );
};
