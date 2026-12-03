import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';
import { Rosette } from './motifs';
import { LOGO_MAX } from './util';
import { r1 } from './geo';

const SIDE = 64;

interface DiscProps {
  cx: number;
  cy: number;
  R: number;
  fill: string;
  ink: string;
  accent: string;
  detailed?: boolean;
}

/** A rice-paste alpana: concentric rings, dot border and layered lotus petals drawn in light lines on a coloured floor. */
const AlpanaDisc: React.FC<DiscProps> = ({ cx, cy, R, fill, ink, accent, detailed = true }) => {
  const s = R / 270;
  const dots = detailed ? 54 : 20;
  return (
    <g>
      <circle cx={cx} cy={cy} r={R} fill={fill} />
      {Array.from({ length: dots }, (_, i) => {
        const a = (i / dots) * Math.PI * 2;
        return <circle key={i} cx={r1(cx + Math.cos(a) * (R - 15 * s))} cy={r1(cy + Math.sin(a) * (R - 15 * s))} r={detailed ? 2.6 : 1.8} fill={ink} />;
      })}
      <circle cx={cx} cy={cy} r={R - 30 * s} fill="none" stroke={ink} strokeWidth={detailed ? 1.6 : 1.2} />
      {detailed && (
        <>
          <Rosette x={cx} y={cy} n={16} len={82} wid={21} stroke={ink} strokeWidth={1.8} gap={150} />
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
            return <circle key={i} cx={r1(cx + Math.cos(a) * 240)} cy={r1(cy + Math.sin(a) * 240)} r={4} fill={accent} />;
          })}
          <circle cx={cx} cy={cy} r={146} fill="none" stroke={ink} strokeWidth={1.6} />
          <circle cx={cx} cy={cy} r={136} fill="none" stroke={ink} strokeWidth={1.2} strokeDasharray="2 6" strokeLinecap="round" />
        </>
      )}
      <Rosette x={cx} y={cy} n={8} len={detailed ? 104 : R - 20} wid={detailed ? 30 : 11} stroke={ink} strokeWidth={detailed ? 2 : 1.4} />
      <Rosette x={cx} y={cy} n={8} len={detailed ? 66 : R * 0.45} wid={detailed ? 20 : 8} fill={ink} rot={22.5} />
      <circle cx={cx} cy={cy} r={detailed ? 16 : 7} fill={accent} />
    </g>
  );
};

/** Left-aligned cover with a rice-paste alpana medallion rising out of the bottom-right corner. */
export const Alpana: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const colW = 520;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <AlpanaDisc cx={PAGE_W - 34} cy={PAGE_H - 34} R={278} fill={palette.primary} ink={palette.onPrimary} accent={palette.accent} />
        <AlpanaDisc cx={PAGE_W - 92} cy={104} R={52} fill={palette.primary} ink={palette.onPrimary} accent={palette.accent} detailed={false} />
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `${SIDE}px ${SIDE}px ${SIDE}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          textAlign: 'left',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14, width: colW }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
          <UniName p={p} width={colW} size={34} align="left" />
          <DocType p={p} align="left" maxWidth={colW} style={{ paddingTop: 10, borderTop: `3px solid ${palette.accent}`, width: 'fit-content' }} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14, width: 560, minHeight: 0 }}>
          <ProjectTitle p={p} width={560} size={30} align="left" maxHeight={200} />
          <Course p={p} align="left" />
        </main>

        <footer style={{ width: 380, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Parties
            p={p}
            direction="column"
            gap={16}
            nameSize={17}
            rowSize={14}
            columnStyle={() => ({ paddingLeft: 14, borderLeft: `3px solid ${palette.accent}` })}
          />
          <DateLine p={p} align="left" ruleWidth={300} />
        </footer>
      </div>
    </div>
  );
};
