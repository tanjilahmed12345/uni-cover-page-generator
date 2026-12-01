import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { textStyle } from '../shared/text';
import { Decor, Parties } from './common';
import { headCw } from './helpers';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';

const PAD = 60;
const CONTENT_W = PAGE_W - PAD * 2;
const BASE_Y = 318; // flat bottom of the arch
const CX = PAGE_W / 2;

/** Retro-modern arch: concentric half circles with the logo (or a sun) in the middle. */
export const ArchSun: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const arcs: [number, string][] = [
    [310, palette.accent],
    [262, palette.secondary],
    [214, palette.primary],
    [166, palette.paper],
  ];
  const half = (r: number) => `M${CX - r} ${BASE_Y} A${r} ${r} 0 0 1 ${CX + r} ${BASE_Y} Z`;
  const logoH = showLogo ? Math.min(logo.height, 150) : 0;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Decor>
        <svg width={PAGE_W} height={PAGE_H} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} style={{ display: 'block' }}>
          {arcs.map(([r, fill]) => (
            <path key={r} d={half(r)} fill={fill} />
          ))}
          {!showLogo && <path d={half(96)} fill={palette.accent} />}
          <rect x={0} y={BASE_Y} width={PAGE_W} height={7} fill={palette.primary} />
          <rect x={0} y={BASE_Y + 13} width={PAGE_W} height={3} fill={palette.accent} />
        </svg>
      </Decor>

      {showLogo && (
        <div style={{ position: 'absolute', left: 0, width: PAGE_W, top: BASE_Y - logoH - 12, display: 'flex', justifyContent: 'center' }}>
          <Logo logo={logo} visible={v.logo} maxSize={150} />
        </div>
      )}

      <div
        style={{
          position: 'absolute',
          left: 0,
          top: BASE_Y + 32,
          width: PAGE_W,
          height: PAGE_H - BASE_Y - 32,
          boxSizing: 'border-box',
          padding: `0 ${PAD}px 48px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 14,
          textAlign: 'center',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, width: '100%' }}>
          {v.universityName && (
            <h1
              style={{
                margin: 0,
                color: palette.primary,
                ...textStyle(data.universityName, overrides.universityName, fonts, {
                  size: 34,
                  family: 'heading',
                  weight: 700,
                  width: CONTENT_W,
                  maxLines: 2,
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
                color: palette.ink,
                fontFamily: fonts.body,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                overflowWrap: 'anywhere',
              }}
            >
              {data.documentType}
            </h2>
          )}
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%', minHeight: 0 }}>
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
                  maxHeight: 200,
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
        </main>

        <footer style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <Parties
            data={data}
            visibility={v}
            gap={0}
            style={{ width: '100%', background: palette.paperAlt, borderRadius: 14 }}
            titleStyle={{ fontFamily: fonts.heading, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: palette.primary }}
            nameStyle={{ fontSize: 17, fontWeight: 700, color: palette.ink }}
            rowStyle={{ fontSize: 14, color: palette.muted }}
            labelStyle={{ color: palette.ink }}
            columnStyle={(i) => ({ padding: '16px 22px', borderLeft: i > 0 ? `2px solid ${palette.accent}` : undefined })}
          />
          {v.submissionDate && (
            <p
              style={{
                margin: 0,
                fontSize: 16,
                fontWeight: 600,
                color: palette.ink,
                ...(options.dateBorder ? { borderTop: `3px solid ${palette.accent}`, paddingTop: 10, width: 380 } : {}),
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
