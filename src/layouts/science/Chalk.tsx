import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { withAlpha, mix } from '../shared/color';
import { Art, Course, DateLine, DocType, LOGO_MAX, Parties, ProjectTitle, UniName } from './parts';

const SIDE = 56;
const W = PAGE_W - SIDE * 2;
const SERIF = "Georgia, 'Times New Roman', serif";

/** Chalk-drawn maths and geometry in two rows above the text plate. Simple, correct, well-known forms. */
const Formulas: React.FC<{ c: string; soft: string }> = ({ c, soft }) => {
  const line = { fill: 'none', stroke: c, strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const t = { fill: c, fontFamily: SERIF, fontStyle: 'italic' as const };
  return (
    <g>
      {/* right triangle with a right-angle mark */}
      <path d="M60 120 H150 V60 Z" {...line} />
      <path d="M140 120 V110 H150" {...line} strokeWidth={1.8} />
      <text x={100} y={142} fontSize={15} {...t} textAnchor="middle">a</text>
      <text x={160} y={94} fontSize={15} {...t}>b</text>
      <text x={96} y={84} fontSize={15} {...t}>c</text>
      <text x={196} y={110} fontSize={46} {...t}>E = mc²</text>
      {/* parabola on axes */}
      <path d="M414 62 V124 H520" {...line} strokeWidth={1.8} />
      <path d="M426 66 Q468 164 510 66" {...line} stroke={soft} />
      {/* circle with radius and diameter */}
      <circle cx={590} cy={92} r={34} {...line} />
      <path d="M556 92 H624" {...line} strokeWidth={1.4} strokeDasharray="3 5" />
      <path d="M590 92 L614 68" {...line} strokeWidth={1.8} />
      <circle cx={590} cy={92} r={2.6} fill={c} />
      {/* sigma */}
      <path d="M726 62 H678 L706 94 L678 126 H726" {...line} />
      <text x={56} y={192} fontSize={32} {...t}>a² + b² = c²</text>
      {/* sine wave */}
      <path d="M314 176 C 336 140 358 140 380 176 S 424 212 446 176 S 490 140 512 176" {...line} stroke={soft} />
      <path d="M306 176 H520" {...line} strokeWidth={1.2} strokeDasharray="2 6" />
      {/* integral */}
      <path d="M578 150 C 566 146 566 156 566 168 L566 188 C 566 202 556 204 550 198" {...line} />
      <text x={592} y={186} fontSize={28} {...t}>f(x) dx</text>
      {/* square root */}
      <path d="M688 178 L696 192 L708 154 H744" {...line} />
      <text x={714} y={186} fontSize={24} {...t}>x</text>
    </g>
  );
};

/** Chalk tray along the bottom with two sticks of chalk and an eraser. */
const Tray: React.FC<{ paper: string; ink: string; accent: string }> = ({ paper, ink, accent }) => (
  <g>
    <rect x={0} y={1068} width={PAGE_W} height={55} fill={mix(paper, ink, 0.2)} />
    <rect x={0} y={1068} width={PAGE_W} height={5} fill={mix(paper, ink, 0.4)} />
    <rect x={92} y={1055} width={64} height={13} rx={3} fill={ink} opacity={0.92} />
    <rect x={172} y={1058} width={48} height={10} rx={3} fill={accent} opacity={0.95} />
    <rect x={600} y={1038} width={104} height={30} rx={4} fill={mix(paper, ink, 0.5)} />
    <rect x={600} y={1038} width={104} height={9} rx={3} fill={accent} opacity={0.9} />
    {[[260, 1062], [276, 1058], [292, 1064], [310, 1060]].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r={1.8} fill={ink} opacity={0.5} />
    ))}
  </g>
);

/** Dark chalkboard: formulas drawn above, a dashed chalk plate for the title block, parties and date below and a chalk tray at the foot. */
export const Chalk: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const hasPlate = showLogo || v.universityName || v.documentType || v.projectTitle || v.courseCode || v.courseTitle;
  const chalk = withAlpha(palette.ink, 0.62);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={18} y={18} width={758} height={1087} rx={6} fill="none" stroke={withAlpha(palette.ink, 0.4)} strokeWidth={1.5} />
        <Formulas c={chalk} soft={withAlpha(palette.secondary, 0.95)} />
        <Tray paper={palette.paper} ink={palette.ink} accent={palette.accent} />
      </Art>

      <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', padding: `224px ${SIDE}px 96px`, display: 'flex', flexDirection: 'column', gap: 26 }}>
        {hasPlate && (
          <main
            style={{
              flex: 1,
              minHeight: 0,
              background: palette.paperAlt,
              border: `2px dashed ${withAlpha(palette.ink, 0.55)}`,
              borderRadius: 6,
              padding: '22px 36px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'safe center',
              gap: 12,
            }}
          >
            {showLogo && <Logo logo={logo} visible={v.logo} maxSize={72} />}
            <UniName p={p} width={W - 80} size={30} align="center" maxLines={2} color={palette.ink} />
            <DocType p={p} variant="rules" align="center" maxWidth={W - 160} color={palette.accent} />
            <ProjectTitle p={p} width={W - 80} size={40} align="center" maxLines={5} maxHeight={190} style={{ marginTop: 4 }} />
            <Course p={p} align="center" size={16} valueColor={palette.secondary} />
          </main>
        )}

        <Parties
          p={p}
          align="center"
          gap={0}
          titleColor={palette.accent}
          nameColor={palette.ink}
          rowColor={palette.muted}
          columnStyle={(i) => ({ padding: i === 0 ? '0 26px 0 0' : '0 0 0 26px', borderLeft: i > 0 ? `2px dashed ${withAlpha(palette.ink, 0.45)}` : undefined })}
        />
        {v.submissionDate && <DateLine p={p} align="center" ruleWidth={W - 160} valueColor={palette.secondary} ruleColor={withAlpha(palette.ink, 0.5)} />}
      </div>
    </div>
  );
};
