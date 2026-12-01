import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { textStyle } from '../shared/text';
import { Decor, Parties } from './common';
import { displayWeight, headCw, outlinedText, r1 } from './helpers';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';

const PAD = 56;
const CONTENT_W = PAGE_W - PAD * 2;
const SPACING = 13;
const REACH = 660;

/** Halftone dots fading from the top-right corner (rows alternate between primary and accent). */
function dots(primary: string, accent: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let row = 0;
  for (let y = 0; y < REACH; y += SPACING * 0.866, row += 1) {
    const offset = row % 2 === 0 ? 0 : SPACING / 2;
    for (let x = PAGE_W + SPACING; x > PAGE_W - REACH; x -= SPACING) {
      const cx = x - offset;
      const d = Math.hypot(PAGE_W - cx, y);
      const t = 1 - d / REACH;
      if (t <= 0) continue;
      const r = 6.2 * Math.pow(t, 1.5);
      if (r < 0.7) continue;
      out.push(<circle key={`${row}-${x}`} cx={r1(cx)} cy={r1(y)} r={r1(r)} fill={row % 2 === 0 ? primary : accent} />);
    }
  }
  return out;
}

/** Bold condensed display title under a halftone dot gradient. */
export const Halftone: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const weight = displayWeight(fonts, 800);
  const hasHeader = v.universityName || showLogo;
  const dotNodes = React.useMemo(() => dots(palette.primary, palette.accent), [palette.primary, palette.accent]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Decor>
        <svg width={PAGE_W} height={PAGE_H} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} style={{ display: 'block' }}>
          {dotNodes}
        </svg>
      </Decor>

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
        <header style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start' }}>
          {hasHeader && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <Logo logo={logo} visible={v.logo} />
              {v.universityName && (
                <h1
                  style={{
                    margin: 0,
                    minWidth: 0,
                    maxWidth: nameWidth(showLogo, logo.width),
                    ...outlinedText(palette.ink, palette.paper, 2),
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    ...textStyle(data.universityName, overrides.universityName, fonts, {
                      size: 34,
                      minSize: 18,
                      family: 'heading',
                      weight,
                      width: nameWidth(showLogo, logo.width),
                      maxLines: 3,
                      lineHeight: 1.25,
                      charWidth: headCw(fonts, overrides.universityName, true) + 0.04,
                    }),
                  }}
                >
                  {data.universityName}
                </h1>
              )}
            </div>
          )}
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 20, minHeight: 0 }}>
          {v.documentType && (
            <h2
              style={{
                margin: 0,
                padding: '9px 14px',
                lineHeight: 1,
                background: palette.primary,
                color: palette.onPrimary,
                fontFamily: fonts.heading,
                fontWeight: weight === 400 ? 400 : 700,
                fontSize: 22,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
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
                ...outlinedText(palette.primary, palette.paper, 3),
                textTransform: 'uppercase',
                letterSpacing: '-0.005em',
                ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                  size: 92,
                  minSize: 28,
                  family: 'heading',
                  weight,
                  width: CONTENT_W,
                  maxLines: 5,
                  maxHeight: 340,
                  lineHeight: 1.15,
                  charWidth: headCw(fonts, overrides.projectTitle, true) + 0.04,
                }),
                lineHeight: 1.15,
              }}
            >
              {data.projectTitle}
            </h3>
          )}
          {hasCourse && (
            <div style={{ borderLeft: `8px solid ${palette.accent}`, paddingLeft: 14, display: 'flex', flexDirection: 'column', gap: 3, fontSize: 17, fontWeight: 600, color: palette.ink }}>
              {v.courseCode && (
                <p style={{ margin: 0 }}>
                  Course Code: <span style={{ color: palette.primary, fontWeight: 700 }}>{data.courseCode}</span>
                </p>
              )}
              {v.courseTitle && (
                <p style={{ margin: 0 }}>
                  Course Title: <span style={{ color: palette.primary, fontWeight: 700 }}>{data.courseTitle}</span>
                </p>
              )}
            </div>
          )}
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Parties
            data={data}
            visibility={v}
            gap={24}
            titleStyle={{ fontFamily: fonts.heading, fontWeight: weight === 400 ? 400 : 700, fontSize: 20, letterSpacing: '0.1em', textTransform: 'uppercase', color: palette.primary }}
            nameStyle={{ fontSize: 17, fontWeight: 700, color: palette.ink }}
            rowStyle={{ fontSize: 14, color: palette.muted }}
            labelStyle={{ color: palette.ink }}
            columnStyle={() => ({ borderTop: `6px solid ${palette.primary}`, paddingTop: 10 })}
          />
          {v.submissionDate && (
            <p
              style={{
                margin: 0,
                fontSize: 16,
                fontWeight: 600,
                color: palette.ink,
                ...(options.dateBorder ? { borderTop: `2px solid ${palette.accent}`, paddingTop: 12 } : {}),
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

/** The name sits left of the dots' densest area. */
function nameWidth(showLogo: boolean, logoWidth: number): number {
  return Math.max(200, 480 - (showLogo ? 20 + logoWidth : 0));
}
