import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { Art, Course, DateLine, DocType, LOGO_MAX, Parties, ProjectTitle, UniName } from './parts';
import { smoothClosed, type Pt } from './geo';

const SIDE = 74;
const CONTENT_W = PAGE_W - SIDE * 2;

interface Hill {
  cx: number;
  cy: number;
  count: number;
  step: number;
  stretch: number;
  phase: number;
}

const HILLS: Hill[] = [
  { cx: 640, cy: 250, count: 17, step: 24, stretch: 1.25, phase: 0.6 },
  { cx: 110, cy: 920, count: 15, step: 25, stretch: 1.1, phase: 2.4 },
];

/** Nested, slightly wobbly closed contours around a summit. Every fifth line is an "index" contour. */
function contourPaths(h: Hill, minor: string, major: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  for (let k = 1; k <= h.count; k += 1) {
    const pts: Pt[] = [];
    for (let i = 0; i < 40; i += 1) {
      const a = (i / 40) * Math.PI * 2;
      const wobble = 1 + 0.13 * Math.sin(3 * a + h.phase) + 0.08 * Math.sin(5 * a + h.phase * 2 + k * 0.09) + 0.04 * Math.sin(2 * a + k * 0.2);
      const r = k * h.step * wobble;
      pts.push([h.cx + Math.cos(a) * r * h.stretch, h.cy + Math.sin(a) * r]);
    }
    const index = k % 5 === 0;
    out.push(<path key={`${h.cx}-${k}`} d={smoothClosed(pts)} fill="none" stroke={index ? major : minor} strokeWidth={index ? 1.9 : 1} />);
  }
  return out;
}

/** Map-style neatline with tick marks around the sheet. */
function neatline(color: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  for (let x = 62; x < PAGE_W - 40; x += 44) {
    out.push(<line key={`t${x}`} x1={x} y1={16} x2={x} y2={24} stroke={color} strokeWidth={1.2} />);
    out.push(<line key={`b${x}`} x1={x} y1={PAGE_H - 16} x2={x} y2={PAGE_H - 24} stroke={color} strokeWidth={1.2} />);
  }
  for (let y = 62; y < PAGE_H - 40; y += 44) {
    out.push(<line key={`l${y}`} x1={16} y1={y} x2={24} y2={y} stroke={color} strokeWidth={1.2} />);
    out.push(<line key={`r${y}`} x1={PAGE_W - 16} y1={y} x2={PAGE_W - 24} y2={y} stroke={color} strokeWidth={1.2} />);
  }
  return out;
}

const ScaleBar: React.FC<{ a: string; b: string }> = ({ a, b }) => (
  <svg aria-hidden="true" width={150} height={12} viewBox="0 0 150 12" style={{ display: 'block' }}>
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={1 + i * 29.5} y={3} width={29.5} height={6} fill={i % 2 === 0 ? a : b} stroke={a} strokeWidth={1} />
    ))}
  </svg>
);

/** Topographic contour lines around two summits, framed like a survey map with a boxed legend. */
export const Topo: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const minor = withAlpha(palette.secondary, 0.5);
  const major = withAlpha(palette.primary, 0.55);
  /** Label plate: a near-opaque paper backing so contour lines never strike through the text. */
  const plate: React.CSSProperties = { background: withAlpha(palette.paper, 0.92), padding: 14, margin: -14, borderRadius: 6 };
  const hasParties = buildSubmittedBy(p.data, v).length + buildSubmittedTo(p.data, v).length > 0;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        {HILLS.map((h) => contourPaths(h, minor, major))}
        <circle cx={HILLS[0].cx} cy={HILLS[0].cy} r={4.5} fill={palette.accent} />
        <circle cx={HILLS[1].cx} cy={HILLS[1].cy} r={4.5} fill={palette.accent} />
        <rect x={28} y={28} width={PAGE_W - 56} height={PAGE_H - 56} fill="none" stroke={palette.primary} strokeWidth={1.8} />
        <rect x={34} y={34} width={PAGE_W - 68} height={PAGE_H - 68} fill="none" stroke={palette.primary} strokeWidth={0.7} />
        {neatline(palette.primary)}
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `64px ${SIDE}px 66px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'stretch',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14, width: 470, ...plate }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
          <UniName p={p} width={470} size={34} align="left" />
          <DocType p={p} variant="rules" align="left" maxWidth={470} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16, minHeight: 0, alignSelf: 'flex-start', ...plate }}>
          <ProjectTitle p={p} width={CONTENT_W - 60} size={34} align="left" maxHeight={200} />
          <Course p={p} align="left" />
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {hasParties && (
            <div style={{ background: palette.paper, border: `1.5px solid ${palette.primary}`, padding: '16px 20px' }}>
              <Parties
                p={p}
                gap={0}
                columnStyle={(i) => ({ padding: i === 0 ? '0 22px 0 0' : '0 0 0 22px', borderLeft: i > 0 ? `1.5px solid ${palette.accent}` : undefined })}
              />
            </div>
          )}
          {v.submissionDate && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignSelf: 'flex-start', ...plate, margin: 0, padding: '8px 0 6px' }}>
              <ScaleBar a={palette.primary} b={palette.paper} />
              <DateLine p={p} align="left" ruleWidth={CONTENT_W} />
            </div>
          )}
        </footer>
      </div>
    </div>
  );
};
