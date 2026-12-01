import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { DateLine, DocType, PartyLines, ProjectTitle, UniName } from './parts';
import { courseRows, labelStyle, partyBy, partyTo } from './helpers';
import { DiamondRule } from '../shared/decor';
import { PAGE_H, PAGE_W } from '../shared/page';

const SIDE = 96;
const WIDTH = PAGE_W - SIDE * 2;

/** Notched rectangle path: concave quarter-circle corners of radius r. */
const notched = (inset: number, r: number): string => {
  const x0 = inset;
  const y0 = inset;
  const x1 = PAGE_W - inset;
  const y1 = PAGE_H - inset;
  return [
    `M${x0 + r} ${y0}`,
    `H${x1 - r}`,
    `A${r} ${r} 0 0 0 ${x1} ${y0 + r}`,
    `V${y1 - r}`,
    `A${r} ${r} 0 0 0 ${x1 - r} ${y1}`,
    `H${x0 + r}`,
    `A${r} ${r} 0 0 0 ${x0} ${y1 - r}`,
    `V${y0 + r}`,
    `A${r} ${r} 0 0 0 ${x0 + r} ${y0}`,
    'Z',
  ].join(' ');
};

const FrameArt: React.FC<{ primary: string; accent: string }> = ({ primary, accent }) => {
  const corners: Array<[number, number, number, number]> = [
    [30, 30, 1, 1],
    [PAGE_W - 30, 30, -1, 1],
    [30, PAGE_H - 30, 1, -1],
    [PAGE_W - 30, PAGE_H - 30, -1, -1],
  ];
  return (
    <svg
      aria-hidden="true"
      width={PAGE_W}
      height={PAGE_H}
      viewBox={`0 0 ${PAGE_W} ${PAGE_H}`}
      style={{ position: 'absolute', top: 0, left: 0 }}
    >
      <path d={notched(30, 26)} fill="none" stroke={primary} strokeWidth={2.6} />
      <path d={notched(42, 16)} fill="none" stroke={accent} strokeWidth={1} />
      {corners.map(([x, y, sx, sy]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>
          <rect x={-6} y={-6} width={12} height={12} transform="rotate(45)" fill={primary} />
          <rect x={-2.6} y={-2.6} width={5.2} height={5.2} transform="rotate(45)" fill={accent} />
          <rect x={-6} y={-6} width={12} height={12} transform="translate(60 60) rotate(45)" fill="none" stroke={accent} strokeWidth={1.2} />
          <circle cx={60} cy={60} r={2.2} fill={primary} />
          <path d="M72 60 H100 M60 72 V100" fill="none" stroke={accent} strokeWidth={1} strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
};

/** Double-rule frame: notched double border with corner flourishes, small-caps university name. */
export const DoubleFrame: React.FC<LayoutProps> = (p) => {
  const { data, visibility: v, palette, fonts, logo } = p;
  const course = courseRows(p);
  const by = partyBy(p);
  const to = partyTo(p);
  const cols = [
    { title: 'Submitted by', items: by },
    { title: 'Submitted to', items: to },
  ].filter((c) => c.items.length > 0);
  const hasHead = v.universityName || (v.logo && !!logo.url && !logo.error) || v.documentType;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', background: palette.paper }}>
      <FrameArt primary={palette.primary} accent={palette.accent} />
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `84px ${SIDE}px 80px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          textAlign: 'center',
          alignItems: 'center',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%' }}>
          <Logo logo={logo} visible={v.logo} maxSize={124} />
          <UniName
            p={p}
            size={32}
            width={WIDTH}
            charWidth={0.68}
            weight={700}
            style={{ fontVariant: 'small-caps', letterSpacing: '0.07em' }}
          />
          {hasHead && <DiamondRule line={palette.accent} gem={palette.primary} width={240} />}
          <DocType p={p} size={23} width={WIDTH} family="body" style={{ fontStyle: 'italic', fontWeight: 400, color: palette.secondary, letterSpacing: '0.04em' }} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, width: '100%', minHeight: 0 }}>
          {course.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {course.map((row) => (
                <p key={row.key} style={{ margin: 0, fontFamily: fonts.body, fontSize: 19, color: palette.ink, lineHeight: 1.3, overflowWrap: 'anywhere' }}>
                  <span style={{ ...labelStyle(p, 12), marginRight: 10 }}>{row.label}</span>
                  {row.value}
                </p>
              ))}
            </div>
          )}
          {v.projectTitle && data.projectTitle.trim() !== '' && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, width: '100%' }}>
              <div aria-hidden="true" style={{ width: 120, borderTop: `1px solid ${palette.accent}`, borderBottom: `1px solid ${palette.accent}`, height: 4 }} />
              <ProjectTitle p={p} size={35} width={WIDTH} maxLines={5} maxHeight={250} />
              <div aria-hidden="true" style={{ width: 120, borderTop: `1px solid ${palette.accent}`, borderBottom: `1px solid ${palette.accent}`, height: 4 }} />
            </div>
          )}
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, width: '100%' }}>
          {cols.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))`, width: '100%' }}>
              {cols.map((col, i) => (
                <div
                  key={col.title}
                  style={{
                    padding: '0 22px',
                    minWidth: 0,
                    borderLeft: i > 0 ? `1px solid ${palette.accent}` : undefined,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <span style={labelStyle(p, 12.5, palette.primary)}>{col.title}</span>
                  <PartyLines p={p} items={col.items} align="center" nameSize={20} rowSize={16.5} />
                </div>
              ))}
            </div>
          )}
          <DateLine p={p} width={300} />
        </footer>
      </div>
    </div>
  );
};
