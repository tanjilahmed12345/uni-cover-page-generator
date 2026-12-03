import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DateBlock, DocType, LOGO_MAX, PartyCol, ProjectTitle, UniName } from './parts';

const PANEL = PAGE_W / 3;
const P1 = { left: 48, width: 190 };
const P2 = { left: PANEL + 30, width: 204 };
const P3 = { left: PANEL * 2 + 30, width: 187 };

const column = (c: { left: number; width: number }, justify: React.CSSProperties['justifyContent']): React.CSSProperties => ({
  position: 'absolute',
  top: 0,
  bottom: 0,
  left: c.left,
  width: c.width,
  boxSizing: 'border-box',
  padding: '56px 0 52px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: justify,
  gap: 20,
});

/** Brochure with a tri-fold hint: three panels split by dashed fold lines; parties on the left flap, course and a fold motif inside, the cover on the right. */
export const BrochureTrifold: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const fold = withAlpha(palette.ink, 0.35);
  const hasCourse = v.courseCode || v.courseTitle;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={PANEL} y={0} width={PANEL} height={PAGE_H} fill={palette.paperAlt} />
        {[PANEL, PANEL * 2].map((x) => (
          <line key={x} x1={x} y1={0} x2={x} y2={PAGE_H} stroke={fold} strokeWidth={1.2} strokeDasharray="6 6" />
        ))}
        <rect x={PANEL * 2} y={0} width={PANEL} height={10} fill={palette.primary} />
        <rect x={PANEL * 2 + 30} y={10} width={56} height={5} fill={palette.accent} />
        {/* left flap: stacked bars */}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={P1.left} y={56 + i * 12} width={[120, 86, 52, 24][i]} height={4} fill={i === 0 ? palette.primary : mix(palette.primary, palette.paper, 0.45 + i * 0.12)} />
        ))}
        {/* inside panel: folding panels motif */}
        <g transform={`translate(${P2.left} 330)`}>
          <rect x={0} y={60} width={58} height={250} fill={palette.primary} />
          <rect x={72} y={0} width={58} height={310} fill={palette.secondary} />
          <rect x={144} y={110} width={58} height={200} fill={palette.accent} />
          <circle cx={101} cy={-34} r={24} fill={palette.accent} />
          <path d="M0 310 L58 250 M72 310 L130 250 M144 310 L202 250" stroke={palette.paperAlt} strokeWidth={3} />
        </g>
      </Art>

      <div style={column(P1, 'flex-end')}>
        <PartyCol p={p} who="by" nameSize={16} rowSize={13} style={{ paddingTop: 12, borderTop: `3px solid ${palette.primary}` }} />
        <PartyCol p={p} who="to" nameSize={16} rowSize={13} style={{ paddingTop: 12, borderTop: `3px solid ${palette.accent}` }} />
      </div>

      <div style={column(P2, 'flex-start')}>
        {hasCourse && <Course p={p} size={14} style={{ gap: 8, color: palette.ink }} />}
      </div>

      <div style={column(P3, 'space-between')}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingTop: 24 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX - 24} />}
          <UniName p={p} width={P3.width} size={20} maxLines={5} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 0 }}>
          <DocType p={p} size={12.5} style={{ paddingTop: 10, borderTop: `4px solid ${palette.accent}` }} />
          <ProjectTitle p={p} width={P3.width} size={27} maxLines={10} maxHeight={440} color={palette.ink} />
        </div>
        <DateBlock p={p} />
      </div>
    </div>
  );
};
