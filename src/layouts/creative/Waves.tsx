import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { textStyle } from '../shared/text';
import { Decor, Parties } from './common';
import { headCw, r1 } from './helpers';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';

const SIDE = 72;
const CONTENT_W = PAGE_W - SIDE * 2;

/** Closed sine-ish band that hangs from the top edge (`edge` = 'top') or rises from the bottom edge. */
function wavePath(baseY: number, amp: number, len: number, phase: number, edge: 'top' | 'bottom', amp2 = 0.35): string {
  const pts: string[] = [];
  for (let x = 0; x <= PAGE_W; x += 8) {
    const t = (x / len) * Math.PI * 2 + phase;
    pts.push(`${x} ${r1(baseY + amp * Math.sin(t) + amp * amp2 * Math.sin(t * 2.3 + 1))}`);
  }
  const close = edge === 'top' ? 0 : PAGE_H;
  return `M0 ${close} L${pts.join(' L')} L${PAGE_W} ${close} Z`;
}

/** Layered waves top and bottom with a calm centred column between them. */
export const Waves: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const pale = mix(palette.paper, palette.secondary, 0.3);
  const mid = mix(palette.paper, palette.accent, 0.85);
  const labelCss: React.CSSProperties = { fontSize: 15, fontWeight: 600, color: palette.ink };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Decor>
        <svg width={PAGE_W} height={PAGE_H} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} style={{ display: 'block' }}>
          <path d={wavePath(182, 18, 560, 0.4, 'top')} fill={pale} />
          <path d={wavePath(150, 16, 430, 2.4, 'top')} fill={mid} />
          <path d={wavePath(118, 20, 640, 4.1, 'top')} fill={palette.primary} />
          <path d={wavePath(PAGE_H - 108, 14, 520, 1.1, 'bottom')} fill={pale} />
          <path d={wavePath(PAGE_H - 76, 12, 400, 3.3, 'bottom')} fill={mid} />
          <path d={wavePath(PAGE_H - 48, 10, 600, 5.2, 'bottom')} fill={palette.primary} />
        </svg>
      </Decor>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `${showLogo ? 34 : 196}px ${SIDE}px 128px`,
          display: 'flex',
          gap: 14,
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          textAlign: 'center',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: '100%' }}>
          {showLogo && (
            <div
              style={{
                padding: 26,
                borderRadius: '50%',
                background: palette.paper,
                border: `5px solid ${palette.accent}`,
                display: 'flex',
              }}
            >
              <Logo logo={logo} visible={v.logo} />
            </div>
          )}
          {v.universityName && (
            <h1
              style={{
                margin: showLogo ? '14px 0 0' : 0,
                color: palette.primary,
                ...textStyle(data.universityName, overrides.universityName, fonts, {
                  size: 36,
                  family: 'heading',
                  weight: 800,
                  width: CONTENT_W,
                  maxLines: 2,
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
                margin: '6px 0 0',
                padding: '8px 22px',
                borderRadius: 22,
                background: palette.primary,
                color: palette.onPrimary,
                fontFamily: fonts.heading,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                overflowWrap: 'anywhere',
              }}
            >
              {data.documentType}
            </h2>
          )}
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%', minHeight: 0 }}>
          {hasCourse && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {v.courseCode && (
                <p style={{ margin: 0, ...labelCss }}>
                  Course Code: <span style={{ color: palette.primary }}>{data.courseCode}</span>
                </p>
              )}
              {v.courseTitle && (
                <p style={{ margin: 0, ...labelCss }}>
                  Course Title: <span style={{ color: palette.primary }}>{data.courseTitle}</span>
                </p>
              )}
            </div>
          )}
          {v.projectTitle && (
            <h3
              style={{
                margin: '4px 0 0',
                color: palette.primary,
                ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                  size: 31,
                  family: 'heading',
                  weight: 700,
                  width: CONTENT_W,
                  maxLines: 5,
                  maxHeight: 210,
                  lineHeight: 1.25,
                  charWidth: headCw(fonts, overrides.projectTitle),
                }),
              }}
            >
              {data.projectTitle}
            </h3>
          )}
        </main>

        <footer style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          <Parties
            data={data}
            visibility={v}
            gap={0}
            style={{ width: '100%' }}
            titleStyle={{ fontFamily: fonts.heading, fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: palette.primary }}
            nameStyle={{ fontSize: 17, fontWeight: 700, color: palette.ink }}
            rowStyle={{ fontSize: 14, color: palette.muted }}
            labelStyle={{ color: palette.ink }}
            columnStyle={(i) => ({ padding: i === 0 ? '0 28px 0 0' : '0 0 0 28px', borderLeft: i > 0 ? `3px solid ${palette.accent}` : undefined })}
          />
          {v.submissionDate && (
            <p
              style={{
                margin: 0,
                fontSize: 16,
                fontWeight: 600,
                color: palette.ink,
                ...(options.dateBorder ? { borderTop: `2px solid ${palette.accent}`, paddingTop: 12, width: 380 } : {}),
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
