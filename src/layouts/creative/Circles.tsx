import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { textStyle, trackingFor } from '../shared/text';
import { Decor, Parties } from './common';
import { headCw } from './helpers';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';

const PAD = 56;
const CONTENT_W = PAGE_W - PAD * 2;
/** Text columns stay left of the solid circle so nothing dark sits on dark. */
const NAME_ZONE = 520;
const TEXT_W = 520;

/** Bauhaus-like overlapping translucent circles in the top-right corner with the title set across them. */
export const Circles: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const tintA = mix(palette.paper, palette.accent, 0.8);
  const tintB = mix(palette.paper, palette.secondary, 0.7);
  const hasHeader = v.universityName || showLogo;
  const nameW = Math.max(180, NAME_ZONE - (showLogo ? 20 + logo.width : 0));

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Decor>
        <svg width={PAGE_W} height={PAGE_H} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} style={{ display: 'block' }}>
          <circle cx={650} cy={230} r={270} fill={tintA} fillOpacity={0.5} />
          <circle cx={500} cy={330} r={205} fill={tintB} fillOpacity={0.45} />
          <circle cx={745} cy={470} r={125} fill={palette.primary} fillOpacity={0.92} />
          <circle cx={640} cy={175} r={105} fill="none" stroke={palette.primary} strokeWidth={4} />
          <circle cx={744} cy={86} r={44} fill={palette.accent} />
          <circle cx={PAGE_W - 40} cy={PAGE_H - 30} r={150} fill={tintA} fillOpacity={0.55} />
          <circle cx={PAGE_W - 130} cy={PAGE_H - 10} r={78} fill={palette.primary} fillOpacity={0.92} />
          <circle cx={PAGE_W - 20} cy={PAGE_H - 190} r={26} fill="none" stroke={palette.primary} strokeWidth={4} />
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
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
          {hasHeader && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, maxWidth: NAME_ZONE }}>
              <Logo logo={logo} visible={v.logo} />
              {v.universityName && (
                <h1
                  style={{
                    margin: 0,
                    minWidth: 0,
                    maxWidth: nameW,
                    color: palette.primary,
                    ...textStyle(data.universityName, overrides.universityName, fonts, {
                      size: 30,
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
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', gap: 18, minHeight: 0 }}>
          {v.documentType && (
            <h2
              style={{
                margin: 0,
                alignSelf: 'flex-start',
                maxWidth: TEXT_W,
                paddingBottom: 8,
                borderBottom: `5px solid ${palette.accent}`,
                color: palette.ink,
                fontFamily: fonts.heading,
                fontSize: 17,
                fontWeight: 700,
                ...trackingFor(data.documentType, '0.2em', true),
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
                color: palette.primary,
                ...trackingFor(data.projectTitle, '-0.01em'),
                ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                  size: 44,
                  family: 'heading',
                  weight: 800,
                  width: TEXT_W,
                  maxLines: 6,
                  maxHeight: 330,
                  lineHeight: 1.25,
                  charWidth: headCw(fonts, overrides.projectTitle),
                }),
                maxWidth: TEXT_W,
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
                <p style={{ margin: 0, maxWidth: TEXT_W }}>
                  Course Title: <span style={{ color: palette.primary }}>{data.courseTitle}</span>
                </p>
              )}
            </div>
          )}
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22, maxWidth: 600 }}>
          <Parties
            data={data}
            visibility={v}
            gap={28}
            titleStyle={{ fontFamily: fonts.heading, fontSize: 14, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: palette.primary }}
            nameStyle={{ fontSize: 17, fontWeight: 700, color: palette.ink }}
            rowStyle={{ fontSize: 14, color: palette.muted }}
            labelStyle={{ color: palette.ink }}
            columnStyle={() => ({ borderLeft: `5px solid ${palette.primary}`, paddingLeft: 14 })}
          />
          {v.submissionDate && (
            <p
              style={{
                margin: 0,
                fontSize: 16,
                fontWeight: 600,
                color: palette.ink,
                ...(options.dateBorder ? { borderTop: `3px solid ${palette.primary}`, paddingTop: 12 } : {}),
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
