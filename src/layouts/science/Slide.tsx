import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const X = 40;
const Y = 40;
const SW = 714;
const SH = 1043;
const LABEL_W = 282;
const CX = 538;
const CY = 268;
const VR = 166;

/** Cells seen through the eyepiece: [cx, cy, r]. */
const CELLS: Array<[number, number, number]> = [
  [480, 218, 34], [562, 190, 24], [612, 272, 38], [520, 302, 28], [442, 290, 22], [586, 342, 26],
  [500, 372, 20], [428, 228, 15], [642, 214, 14], [558, 262, 12], [470, 336, 14], [624, 352, 15], [534, 148, 14],
];

/** A glass slide with a frosted label end and a circular eyepiece view of stylised cells. Decorative only. */
const SlideArt: React.FC<{ line: string; soft: string; glass: string; frost: string; cell: string; nucleus: string }> = ({ line, soft, glass, frost, cell, nucleus }) => {
  const bezel: React.ReactNode[] = [];
  for (let a = 0; a < 360; a += 6) {
    const rad = (a * Math.PI) / 180;
    const long = a % 30 === 0;
    const r1 = VR + 9;
    const r2 = VR + 9 + (long ? 9 : 5);
    bezel.push(<line key={a} x1={CX + r1 * Math.cos(rad)} y1={CY + r1 * Math.sin(rad)} x2={CX + r2 * Math.cos(rad)} y2={CY + r2 * Math.sin(rad)} stroke={line} strokeWidth={long ? 1.6 : 1} />);
  }
  return (
    <>
      <rect x={X} y={Y} width={SW} height={SH} rx={28} fill={glass} stroke={line} strokeWidth={2.6} />
      <rect x={X + 8} y={Y + 8} width={SW - 16} height={SH - 16} rx={21} fill="none" stroke={soft} strokeWidth={1} />
      <path d={`M${X + LABEL_W} ${Y} H${X + 28} A28 28 0 0 0 ${X} ${Y + 28} V${Y + SH - 28} A28 28 0 0 0 ${X + 28} ${Y + SH} H${X + LABEL_W} Z`} fill={frost} stroke={line} strokeWidth={2.6} strokeLinejoin="round" />
      <line x1={X + LABEL_W} y1={Y} x2={X + LABEL_W} y2={Y + SH} stroke={line} strokeWidth={1.8} />
      <clipPath id="science-scope-clip">
        <circle cx={CX} cy={CY} r={VR} />
      </clipPath>
      <circle cx={CX} cy={CY} r={VR} fill={withAlpha(soft, 0.12)} />
      <g clipPath="url(#science-scope-clip)">
        {CELLS.map(([cx, cy, r]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r={r} fill={cell} stroke={soft} strokeWidth={1.8} />
            <circle cx={cx + r * 0.12} cy={cy - r * 0.08} r={r * 0.38} fill={nucleus} />
          </g>
        ))}
        <path d={`M${CX - VR} ${CY} H${CX + VR} M${CX} ${CY - VR} V${CY + VR}`} stroke={line} strokeWidth={1} strokeDasharray="4 6" opacity={0.5} />
      </g>
      <circle cx={CX} cy={CY} r={VR} fill="none" stroke={line} strokeWidth={3} />
      {bezel}
    </>
  );
};

/** Vertical slide: a frosted label column on the left carries the identity, the glass holds the eyepiece view, title and parties. */
export const Slide: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const colW = LABEL_W - 60;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <SlideArt line={palette.primary} soft={palette.secondary} glass={withAlpha(palette.paperAlt, 0.35)} frost={palette.paperAlt} cell={withAlpha(palette.accent, 0.22)} nucleus={withAlpha(palette.primary, 0.55)} />
      </Art>

      <div style={{ position: 'absolute', left: X, top: Y, width: LABEL_W, height: SH, boxSizing: 'border-box', padding: '40px 26px 42px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {showLogo && <Logo logo={logo} visible={v.logo} maxSize={92} />}
        <UniName p={p} width={colW} size={27} align="left" maxLines={6} minSize={15} />
        <DocType p={p} variant="tag" align="left" maxWidth={colW} size={13} />
        <Course p={p} align="left" size={14} style={{ marginTop: 6, paddingTop: 14, borderTop: `2px solid ${palette.accent}` }} />
        <div style={{ flex: 1 }} />
        {v.submissionDate && <DateLine p={p} align="left" ruleWidth={colW} />}
      </div>

      <div style={{ position: 'absolute', left: X + LABEL_W + 26, top: 480, width: SW - LABEL_W - 52, height: Y + SH - 480 - 36, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <ProjectTitle p={p} width={SW - LABEL_W - 60} size={34} align="center" maxLines={6} maxHeight={250} />
        </main>
        <Parties
          p={p}
          direction="column"
          gap={16}
          nameSize={17}
          rowSize={14}
          columnStyle={() => ({ paddingLeft: 14, borderLeft: `3px solid ${palette.accent}` })}
        />
      </div>
    </div>
  );
};
