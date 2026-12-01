import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { textStyle } from '../shared/text';
import { Decor, Parties } from './common';
import { headCw, labelFont, r1 } from './helpers';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';

const SIDE = 128;
const CONTENT_W = PAGE_W - SIDE * 2;
const LANES = 4;
const GAP = 11;

type Pt = [number, number];

/** Cuts a polyline where it first reaches `cutY` (interpolating inside the segment). */
function truncate(points: Pt[], cutY: number): Pt[] {
  const out: Pt[] = [points[0]];
  for (let i = 1; i < points.length; i += 1) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    if (y1 >= cutY) {
      const t = y1 === y0 ? 0 : (cutY - y0) / (y1 - y0);
      out.push([x0 + (x1 - x0) * t, cutY]);
      return out;
    }
    out.push(points[i]);
  }
  return out;
}

const toPath = (pts: Pt[]) => `M${pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join(' L')}`;

interface BusSpec {
  /** Centre line of lane 0 (45-degree bends only); other lanes are offset in x. */
  points: Pt[];
  /** Per-lane end y (values beyond the page bleed off the edge). */
  ends: number[];
  mirror?: boolean;
}

/** Circuit-board traces: parallel lanes with 45-degree bends, ring pads at their ends, a few vias. */
function Bus({ spec, color, paper }: { spec: BusSpec; color: string; paper: string }) {
  const fx = (x: number) => (spec.mirror ? PAGE_W - x : x);
  const lanes = Array.from({ length: LANES }, (_, k) => {
    const pts = spec.points.map(([x, y]): Pt => [fx(x + k * GAP), y]);
    return truncate(pts, spec.ends[k]);
  });
  return (
    <g fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round">
      {lanes.map((pts, k) => {
        const end = pts[pts.length - 1];
        const bleeds = end[1] >= PAGE_H;
        const via = pts[Math.min(pts.length - 1, 2 + (k % 3))];
        return (
          <g key={k}>
            <path d={toPath(pts)} />
            {!bleeds && <circle cx={end[0]} cy={end[1]} r={6} fill={paper} />}
            <circle cx={via[0]} cy={via[1]} r={3.2} fill={color} stroke="none" />
          </g>
        );
      })}
    </g>
  );
}

/** Circuit-board traces and a chip along the edges, with the course code in a terminal window. */
export const Circuit: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const { showLogo } = layoutBits(v, logo);
  const mono = labelFont(fonts);
  const trace = mix(palette.paper, palette.primary, 0.5);
  const traceStrong = mix(palette.paper, palette.secondary, 0.85);
  const chipFill = mix(palette.paper, palette.primary, 0.12);
  const hasHeader = v.universityName || showLogo;
  const showTerminal = v.courseCode || v.courseTitle;
  const cut = data.courseTitle.lastIndexOf(" ") + 1;
  const titleHead = data.courseTitle.slice(0, cut);
  const titleTail = data.courseTitle.slice(cut);

  const left: BusSpec = {
    points: [[16, -10], [16, 250], [56, 290], [56, 560], [26, 590], [26, 820], [62, 856], [62, PAGE_H + 10]],
    ends: [PAGE_H + 50, PAGE_H + 50, 1010, 930],
  };
  const right: BusSpec = {
    points: [[22, 96], [22, 150], [62, 190], [62, 400], [34, 428], [34, 640], [70, 676], [70, 860]],
    ends: [830, 760, 700, 640],
    mirror: true,
  };

  const chipX = PAGE_W - 22 - GAP * 3 - 14;
  const chipW = GAP * 3 + 28;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Decor>
        <svg width={PAGE_W} height={PAGE_H} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} style={{ display: 'block' }}>
          <Bus spec={left} color={trace} paper={palette.paper} />
          <Bus spec={right} color={trace} paper={palette.paper} />
          {/* Chip at the top right, traces leave from its lower edge. */}
          <g>
            <rect x={chipX} y={34} width={chipW} height={62} rx={4} fill={chipFill} stroke={traceStrong} strokeWidth={2.4} />
            <circle cx={chipX + 10} cy={44} r={3.4} fill={traceStrong} />
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M${chipX - 8} ${42 + i * 14} H${chipX} M${chipX + chipW} ${42 + i * 14} H${chipX + chipW + 8}`} stroke={traceStrong} strokeWidth={2.2} />
            ))}
          </g>
          {/* Small resistor-like pads at the bottom right. */}
          <g fill={chipFill} stroke={traceStrong} strokeWidth={2}>
            <rect x={PAGE_W - 96} y={PAGE_H - 70} width={40} height={14} rx={2} />
            <rect x={PAGE_W - 96} y={PAGE_H - 46} width={40} height={14} rx={2} />
            <path d={`M${PAGE_W - 100} ${PAGE_H - 63} h-10 M${PAGE_W - 56} ${PAGE_H - 63} h10 M${PAGE_W - 100} ${PAGE_H - 39} h-10 M${PAGE_W - 56} ${PAGE_H - 39} h10`} fill="none" />
          </g>
        </svg>
      </Decor>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `54px ${SIDE}px 52px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 16,
          textAlign: 'left',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {hasHeader && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <Logo logo={logo} visible={v.logo} />
              {v.universityName && (
                <h1
                  style={{
                    margin: 0,
                    minWidth: 0,
                    color: palette.primary,
                    ...textStyle(data.universityName, overrides.universityName, fonts, {
                      size: 26,
                      family: 'heading',
                      weight: 700,
                      width: showLogo ? CONTENT_W - 20 - logo.width : CONTENT_W,
                      maxLines: 3,
                      lineHeight: 1.25,
                      charWidth: headCw(fonts, overrides.universityName),
                    }),
                  }}
                >
                  {data.universityName}
                </h1>
              )}
            </div>
          )}
          {v.documentType && (
            <h2
              style={{
                margin: 0,
                fontFamily: mono,
                fontSize: 16,
                fontWeight: 700,
                color: palette.primary,
                overflowWrap: 'anywhere',
              }}
            >
              <span style={{ color: palette.muted }}>{'// '}</span>
              {data.documentType}
            </h2>
          )}
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', gap: 24, minHeight: 0 }}>
          {showTerminal && (
            <div style={{ borderRadius: 10, overflow: 'hidden', background: palette.primary, border: `2px solid ${palette.primary}` }}>
              <div style={{ display: 'flex', gap: 7, padding: '9px 14px', background: mix(palette.primary, palette.onPrimary, 0.16) }}>
                {[palette.accent, palette.secondary, palette.onPrimary].map((c, i) => (
                  <span key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c, display: 'block' }} />
                ))}
              </div>
              <div style={{ padding: '14px 18px 18px', fontFamily: mono, color: palette.onPrimary, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {v.courseCode && (
                  <p style={{ margin: 0, fontSize: 28, fontWeight: 700, overflowWrap: 'anywhere' }}>
                    <span style={{ color: palette.accent }}>$ </span>
                    {data.courseCode}
                    {!v.courseTitle && <span style={{ display: 'inline-block', width: 12, height: 24, marginLeft: 6, verticalAlign: 'text-bottom', background: palette.accent }} />}
                  </p>
                )}
                {v.courseTitle && (
                  <p style={{ margin: 0, fontSize: 15, overflowWrap: 'anywhere' }}>
                    <span style={{ color: palette.accent }}>&gt; </span>
                    {titleHead}
                    <span style={{ whiteSpace: 'nowrap' }}>
                      {titleTail}
                      <span style={{ display: 'inline-block', width: 9, height: 16, marginLeft: 6, verticalAlign: 'text-bottom', background: palette.accent }} />
                    </span>
                  </p>
                )}
              </div>
            </div>
          )}
          {v.projectTitle && (
            <h3
              style={{
                margin: 0,
                color: palette.primary,
                ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                  size: 34,
                  family: 'heading',
                  weight: 700,
                  width: CONTENT_W,
                  maxLines: 5,
                  maxHeight: 250,
                  lineHeight: 1.25,
                  charWidth: headCw(fonts, overrides.projectTitle),
                }),
              }}
            >
              {data.projectTitle}
            </h3>
          )}
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <Parties
            data={data}
            visibility={v}
            gap={20}
            titles={['submitted_by', 'submitted_to']}
            titleStyle={{ fontFamily: mono, fontSize: 13, fontWeight: 700, color: palette.primary, borderBottom: `2px solid ${palette.accent}`, paddingBottom: 6, marginBottom: 10 }}
            nameStyle={{ fontSize: 16, fontWeight: 700, color: palette.ink }}
            rowStyle={{ fontSize: 13.5, color: palette.muted }}
            labelStyle={{ color: palette.ink }}
          />
          {v.submissionDate && (
            <p
              style={{
                margin: 0,
                fontSize: 15,
                fontWeight: 600,
                color: palette.ink,
                ...(options.dateBorder ? { borderTop: `2px dashed ${palette.secondary}`, paddingTop: 12 } : {}),
              }}
            >
              <span style={{ fontFamily: mono, color: palette.primary }}>Submission Date:</span> {data.submissionDate}
            </p>
          )}
        </footer>
      </div>
    </div>
  );
};
