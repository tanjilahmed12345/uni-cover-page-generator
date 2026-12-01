import React from 'react';
import type { LayoutProps, Palette } from '../types';
import { Logo } from '../shared/Logo';
import { textStyle, trackingFor } from '../shared/text';
import { Parties } from './common';
import { clamp, headCw, mulberry32, r1 } from './helpers';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';

const PAD = 56;
const CONTENT_W = PAGE_W - PAD * 2;
const HEADER_H = 310;
const SEED = 20240611;

interface Tri {
  d: string;
  fill: string;
}

/** Deterministic low-poly mesh: jittered grid split into triangles, coloured by position plus noise. */
function buildMesh(palette: Palette): Tri[] {
  const rand = mulberry32(SEED);
  const cols = 9;
  const rows = 4;
  const cw = PAGE_W / cols;
  const rh = HEADER_H / rows;
  const grid: [number, number][][] = [];
  for (let r = 0; r <= rows; r += 1) {
    const line: [number, number][] = [];
    for (let c = 0; c <= cols; c += 1) {
      let x = c * cw;
      let y = r * rh;
      if (c > 0 && c < cols) x += (rand() - 0.5) * cw * 0.75;
      if (r > 0 && r < rows) y += (rand() - 0.5) * rh * 0.7;
      // The bottom row is ragged but never leaves the header box.
      if (r === rows) y -= rand() * rh * 0.55;
      line.push([x, y]);
    }
    grid.push(line);
  }
  const tris: Tri[] = [];
  const colour = (pts: [number, number][]) => {
    const cx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3;
    const cy = (pts[0][1] + pts[1][1] + pts[2][1]) / 3;
    const nx = cx / PAGE_W;
    const ny = cy / HEADER_H;
    const noise = rand();
    // Accent facets only appear on the right and bottom edges, away from the header text.
    if ((nx > 0.8 || (nx > 0.45 && ny > 0.8)) && noise > 0.45) return mix(palette.primary, palette.accent, 0.55 + rand() * 0.35);
    const t = clamp(nx * 0.35 + ny * 0.3 + (noise - 0.5) * 0.4, 0, 0.7);
    return mix(palette.primary, palette.secondary, t);
  };
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const a = grid[r][c];
      const b = grid[r][c + 1];
      const d = grid[r + 1][c + 1];
      const e = grid[r + 1][c];
      const split = rand() > 0.5;
      const parts: [number, number][][] = split ? [[a, b, d], [a, d, e]] : [[a, b, e], [b, d, e]];
      for (const p of parts) {
        tris.push({ d: `M${p.map(([x, y]) => `${r1(x)} ${r1(y)}`).join(' L')} Z`, fill: colour(p) });
      }
    }
  }
  return tris;
}

/** Triangulated low-poly header (seeded, so preview and export match) over a clean left-aligned body. */
export const Polygon: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const mesh = React.useMemo(() => buildMesh(palette), [palette]);
  const hasHeader = v.universityName || showLogo;
  /** The name stays left of the accent facets (x > 640), so light text never sits on a light facet. */
  const nameW = Math.max(200, 640 - PAD - (showLogo ? 24 + logo.width : 0));

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div aria-hidden="true" data-allow-overflow style={{ position: 'absolute', top: 0, left: 0, width: PAGE_W, height: HEADER_H }}>
        <svg width={PAGE_W} height={HEADER_H} viewBox={`0 0 ${PAGE_W} ${HEADER_H}`} style={{ display: 'block' }}>
          {mesh.map((t, i) => (
            <path key={i} d={t.d} fill={t.fill} stroke={t.fill} strokeWidth={1} strokeLinejoin="round" />
          ))}
        </svg>
      </div>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `${PAD}px ${PAD}px 52px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 16,
          textAlign: 'left',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div style={{ minHeight: HEADER_H - PAD - 24, display: 'flex', alignItems: 'flex-start' }}>
            {hasHeader && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 24, maxWidth: CONTENT_W }}>
                <Logo logo={logo} visible={v.logo} />
                {v.universityName && (
                  <h1
                    style={{
                      margin: 0,
                      minWidth: 0,
                      maxWidth: nameW,
                      color: palette.onPrimary,
                      ...textStyle(data.universityName, overrides.universityName, fonts, {
                        size: 34,
                        family: 'heading',
                        weight: 800,
                        width: nameW,
                        maxLines: 4,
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
          </div>

          {v.documentType && (
            <h2
              style={{
                margin: 0,
                paddingLeft: 16,
                borderLeft: `6px solid ${palette.accent}`,
                color: palette.primary,
                fontFamily: fonts.heading,
                fontSize: 20,
                fontWeight: 700,
                ...trackingFor(data.documentType, '0.18em', true),
                overflowWrap: 'anywhere',
              }}
            >
              {data.documentType}
            </h2>
          )}

          {v.projectTitle && (
            <h3
              style={{
                margin: 0,
                color: palette.ink,
                ...trackingFor(data.projectTitle, '-0.01em'),
                ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                  size: 40,
                  family: 'heading',
                  weight: 800,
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

          {hasCourse && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3, fontSize: 16, fontWeight: 600, color: palette.ink }}>
              {v.courseCode && (
                <p style={{ margin: 0 }}>
                  Course Code: <span style={{ color: palette.primary }}>{data.courseCode}</span>
                </p>
              )}
              {v.courseTitle && (
                <p style={{ margin: 0 }}>
                  Course Title: <span style={{ color: palette.primary }}>{data.courseTitle}</span>
                </p>
              )}
            </div>
          )}
        </div>

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <Parties
            data={data}
            visibility={v}
            gap={16}
            titleStyle={{ fontFamily: fonts.heading, fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: palette.primary }}
            nameStyle={{ fontSize: 17, fontWeight: 700, color: palette.ink }}
            rowStyle={{ fontSize: 14, color: palette.muted }}
            labelStyle={{ color: palette.ink }}
            columnStyle={() => ({ background: palette.paperAlt, padding: '16px 18px', borderTop: `4px solid ${palette.primary}` })}
          />
          {v.submissionDate && (
            <p
              style={{
                margin: 0,
                fontSize: 16,
                fontWeight: 600,
                color: palette.ink,
                ...(options.dateBorder ? { borderTop: `2px solid ${palette.primary}`, paddingTop: 12 } : {}),
              }}
            >
              Submission Date: <span style={{ color: palette.primary }}>{data.submissionDate}</span>
            </p>
          )}
        </footer>
      </div>
    </div>
  );
};
