import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { textStyle } from '../shared/text';
import { Decor, Parties } from './common';
import { headCw, mulberry32, r1 } from './helpers';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';

const SIDE = 118;
const CONTENT_W = PAGE_W - SIDE * 2;

/** One pointed leaf from (0,0) up to (0,-len); drawn with a midrib. */
function leafPath(len: number, wid: number): string {
  return `M0 0 C${wid} ${-len * 0.25} ${wid * 0.9} ${-len * 0.78} 0 ${-len} C${-wid * 0.9} ${-len * 0.78} ${-wid} ${-len * 0.25} 0 0 Z`;
}

interface BranchProps {
  stroke: string;
  fill: string;
  berry: string;
  seed: number;
}

/** A curved stem hugging the top-left corner, with leaves on both sides, in a 340 x 340 box. */
const Branch: React.FC<BranchProps> = ({ stroke, fill, berry, seed }) => {
  const rand = mulberry32(seed);
  const p0 = { x: -6, y: 330 };
  const p1 = { x: 6, y: 24 };
  const p2 = { x: 330, y: -6 };
  const at = (t: number) => {
    const u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
      y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
      // tangent angle in degrees (0 = pointing right)
      a: (Math.atan2(2 * u * (p1.y - p0.y) + 2 * t * (p2.y - p1.y), 2 * u * (p1.x - p0.x) + 2 * t * (p2.x - p1.x)) * 180) / Math.PI,
    };
  };
  const leaves: React.ReactNode[] = [];
  const count = 11;
  for (let i = 0; i < count; i += 1) {
    const t = 0.07 + (i / (count - 1)) * 0.84;
    const { x, y, a } = at(t);
    const size = 58 - Math.abs(t - 0.5) * 36 + rand() * 8;
    // Leaves point along the stem, tilted to either side. SVG rotate(0) points up, so offset by 90.
    for (const side of [-1, 1]) {
      const tilt = a + 90 + side * (48 + rand() * 12);
      leaves.push(
        <g key={`${i}-${side}`} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(tilt)})`}>
          <path d={leafPath(size, size * 0.3)} fill={side === 1 ? fill : 'none'} />
          <path d={`M0 0 L0 ${-size * 0.88}`} />
        </g>,
      );
    }
  }
  const tip = at(1);
  return (
    <g fill="none" stroke={stroke} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${p0.x} ${p0.y} Q${p1.x} ${p1.y} ${p2.x} ${p2.y}`} strokeWidth={2} />
      {leaves}
      {[0.2, 0.45, 0.7].map((t) => {
        const b = at(t);
        return <circle key={t} cx={r1(b.x + 12)} cy={r1(b.y + 12)} r={5} fill={berry} stroke="none" />;
      })}
      <circle cx={r1(tip.x)} cy={r1(tip.y)} r={3} fill={stroke} stroke="none" />
    </g>
  );
};

/** Elegant serif cover with line-art leaf branches framing the corners. */
export const Botanical: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const stroke = mix(palette.paper, palette.primary, 0.85);
  const fill = mix(palette.paper, palette.accent, 0.5);
  const frame = mix(palette.paper, palette.primary, 0.5);

  const corner = (transform: string, key: string, seed: number) => (
    <g key={key} transform={transform}>
      <Branch stroke={stroke} fill={fill} berry={palette.secondary} seed={seed} />
    </g>
  );

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Decor>
        <svg width={PAGE_W} height={PAGE_H} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} style={{ display: 'block' }}>
          <rect x={26} y={26} width={PAGE_W - 52} height={PAGE_H - 52} fill="none" stroke={frame} strokeWidth={1} />
          {corner('', 'tl', 11)}
          {corner(`translate(${PAGE_W} ${PAGE_H}) scale(-1 -1)`, 'br', 23)}
          {corner(`translate(${PAGE_W} 0) scale(-0.5 0.5)`, 'tr', 37)}
          {corner(`translate(0 ${PAGE_H}) scale(0.5 -0.5)`, 'bl', 41)}
        </svg>
      </Decor>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `64px ${SIDE}px 62px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 14,
          textAlign: 'center',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: '100%' }}>
          <Logo logo={logo} visible={v.logo} />
          {v.universityName && (
            <h1
              style={{
                margin: showLogo ? '6px 0 0' : 0,
                color: palette.primary,
                ...textStyle(data.universityName, overrides.universityName, fonts, {
                  size: 36,
                  family: 'heading',
                  weight: 700,
                  width: CONTENT_W,
                  maxLines: 3,
                  lineHeight: 1.25,
                  charWidth: headCw(fonts, overrides.universityName),
                }),
              }}
            >
              {data.universityName}
            </h1>
          )}
          {v.documentType && (
            <h2
              style={{
                margin: 0,
                color: palette.muted,
                fontFamily: fonts.heading,
                fontStyle: 'italic',
                fontWeight: 400,
                fontSize: 22,
                overflowWrap: 'anywhere',
              }}
            >
              {data.documentType}
            </h2>
          )}
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%', minHeight: 0 }}>
          {v.projectTitle && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, width: '100%', justifyContent: 'center' }}>
              <h3
                style={{
                  margin: 0,
                  color: palette.primary,
                  ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                    size: 36,
                    family: 'heading',
                    weight: 600,
                    width: CONTENT_W,
                    maxLines: 5,
                    maxHeight: 230,
                    lineHeight: 1.25,
                    charWidth: headCw(fonts, overrides.projectTitle),
                  }),
                }}
              >
                {data.projectTitle}
              </h3>
            </div>
          )}
          {hasCourse && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3, fontSize: 16, fontWeight: 700, color: palette.ink }}>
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
        </main>

        <footer style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <Parties
            data={data}
            visibility={v}
            gap={0}
            style={{ width: '100%' }}
            titleStyle={{ fontFamily: fonts.heading, fontStyle: 'italic', fontWeight: 400, fontSize: 18, color: palette.primary }}
            nameStyle={{ fontSize: 17, fontWeight: 700, color: palette.ink }}
            rowStyle={{ fontSize: 14, color: palette.muted }}
            labelStyle={{ color: palette.ink }}
            columnStyle={(i) => ({ padding: i === 0 ? '0 22px 0 0' : '0 0 0 22px', borderLeft: i > 0 ? `1px solid ${palette.accent}` : undefined })}
          />
          {v.submissionDate && (
            <p
              style={{
                margin: 0,
                fontSize: 16,
                fontWeight: 700,
                color: palette.ink,
                ...(options.dateBorder ? { borderTop: `1px solid ${palette.primary}`, paddingTop: 10, width: 320 } : {}),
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
