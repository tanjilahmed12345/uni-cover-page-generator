import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { DateLine, DocType, PartyLines, ProjectTitle, UniName } from './parts';
import { courseRows, labelStyle, partyBy, partyTo } from './helpers';
import { DiamondRule } from '../shared/decor';
import { logoShown } from '../shared/page';
import { starPath } from '../shared/shapes';

const BW = 112; // branch box
const BH = 196;

interface Pt {
  x: number;
  y: number;
  angle: number;
}

/** Point and tangent angle (degrees) on a cubic Bezier at t. */
const bezier = (p0: number[], p1: number[], p2: number[], p3: number[], t: number): Pt => {
  const u = 1 - t;
  const x = u ** 3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t ** 3 * p3[0];
  const y = u ** 3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t ** 3 * p3[1];
  const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
  const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
};

const P0 = [78, 184];
const P1 = [12, 156];
const P2 = [-2, 84];
const P3 = [62, 30];

/** One laurel branch (the left one; the right is mirrored). Leaves alternate outside and inside the stem. */
const Branch: React.FC<{ side: 'left' | 'right'; leaf: string; stem: string; tip: string }> = ({ side, leaf, stem, tip }) => {
  const leaves = Array.from({ length: 11 }, (_, i) => {
    const t = 0.06 + (i / 10) * 0.86;
    return { ...bezier(P0, P1, P2, P3, t), i, size: 1 - Math.abs(i - 4) * 0.045 };
  });
  const end = bezier(P0, P1, P2, P3, 1);
  return (
    <svg
      aria-hidden="true"
      width={BW}
      height={BH}
      viewBox={`0 0 ${BW} ${BH}`}
      style={{ display: 'block', flexShrink: 0, transform: side === 'right' ? 'scaleX(-1)' : undefined }}
    >
      <path d={`M${P0[0]} ${P0[1]} C${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]} ${P3[0]} ${P3[1]}`} fill="none" stroke={stem} strokeWidth={2} strokeLinecap="round" />
      {leaves.map(({ x, y, angle, i, size }) => {
        const outward = i % 2 === 0;
        // The stem runs bottom to top; leaves sweep forward (toward the tip) on either side.
        const a = angle + (outward ? -42 : 42);
        return (
          <g key={i} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${a.toFixed(1)}) scale(${(size * 1.12).toFixed(2)})`}>
            <path d="M0 0 C 6 -7 18 -7 25 0 C 18 7 6 7 0 0 Z" fill={leaf} />
            <path d="M2 0 H21" stroke={tip} strokeWidth={0.8} />
          </g>
        );
      })}
      <g transform={`translate(${end.x.toFixed(2)} ${end.y.toFixed(2)}) rotate(${(end.angle - 8).toFixed(1)})`}>
        <path d="M0 0 C 6 -6 16 -6 22 0 C 16 6 6 6 0 0 Z" fill={leaf} />
      </g>
    </svg>
  );
};

/** Laurel: branches flanking the logo, a horizontal ornament divider, symmetric by/to block with a centre divider. */
export const Laurel: React.FC<LayoutProps> = (p) => {
  const { data, visibility: v, palette, logo } = p;
  const course = courseRows(p);
  const parties = [
    { title: 'Submitted by', items: partyBy(p) },
    { title: 'Submitted to', items: partyTo(p) },
  ].filter((x) => x.items.length > 0);
  const hasTitle = v.projectTitle && data.projectTitle.trim() !== '';
  const showCrest = logoShown(p) || v.universityName || v.documentType;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: '52px 68px 54px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: '100%' }}>
        {showCrest && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, height: BH }}>
            <div style={{ marginRight: -26 }}>
              <Branch side="left" leaf={palette.primary} stem={palette.accent} tip={palette.paper} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: 60 }}>
              {logoShown(p) ? (
                <Logo logo={logo} visible={v.logo} maxSize={132} />
              ) : (
                <svg aria-hidden="true" width={64} height={64} viewBox="0 0 64 64">
                  <path d={starPath(32, 33, 28, 11.5)} fill={palette.accent} stroke={palette.primary} strokeWidth={1.5} strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <div style={{ marginLeft: -26 }}>
              <Branch side="right" leaf={palette.primary} stem={palette.accent} tip={palette.paper} />
            </div>
          </div>
        )}
        <UniName p={p} size={34} width={650} charWidth={0.6} style={{ letterSpacing: '0.02em' }} />
        <DiamondRule line={palette.accent} gem={palette.primary} width={340} style={{ marginTop: 2 }} />
        <DocType
          p={p}
          size={20}
          width={640}
          charWidth={0.82}
          style={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 600, color: palette.secondary }}
        />
      </header>

      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, width: '100%', minHeight: 0 }}>
        {course.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {course.map((row) => (
              <p key={row.key} style={{ margin: 0, fontFamily: p.fonts.body, fontSize: 18.5, color: palette.ink, lineHeight: 1.3, overflowWrap: 'anywhere' }}>
                <span style={{ ...labelStyle(p, 12), marginRight: 10 }}>{row.label}</span>
                {row.value}
              </p>
            ))}
          </div>
        )}
        {hasTitle && <ProjectTitle p={p} size={36} width={654} maxLines={5} maxHeight={200} />}
      </main>

      <footer style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, width: '100%' }}>
        {parties.length === 2 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 1px minmax(0, 1fr)', columnGap: 28, width: '100%' }}>
            <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
              <span style={labelStyle(p, 12.5, palette.primary)}>{parties[0].title}</span>
              <PartyLines p={p} items={parties[0].items} align="right" nameSize={19.5} rowSize={16} gap={2} />
            </div>
            <div aria-hidden="true" style={{ background: palette.accent, width: 1 }} />
            <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
              <span style={labelStyle(p, 12.5, palette.primary)}>{parties[1].title}</span>
              <PartyLines p={p} items={parties[1].items} align="left" nameSize={19.5} rowSize={16} gap={2} />
            </div>
          </div>
        )}
        {parties.length === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 420 }}>
            <span style={labelStyle(p, 12.5, palette.primary)}>{parties[0].title}</span>
            <PartyLines p={p} items={parties[0].items} align="center" nameSize={19.5} rowSize={16} gap={2} />
          </div>
        )}
        <DateLine p={p} width={320} />
      </footer>
    </div>
  );
};
