import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { textStyle } from '../shared/text';
import { Decor, Parties } from './common';
import { headCw } from './helpers';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';

const PAD = 56;
const CY = 530; // ribbon centre line (before rotation), px from the top
const RH = 210; // ribbon band height
const ANGLE = -6; // degrees; the right end rises
const TEXT_W = 620;
const TOP_END = 388;
const BOTTOM_START = 712;

/** A folded ribbon banner crossing the page diagonally and carrying the project title. */
export const Ribbon: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const hasHeader = v.universityName || showLogo;
  const nameW = Math.max(200, 620 - PAD - (showLogo ? 22 + logo.width : 0));
  const shade = mix(palette.primary, '#000000', 0.32);
  const crease = mix(palette.primary, palette.onPrimary, 0.35);
  const top = CY - RH / 2;
  const bottom = CY + RH / 2;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Decor>
        <svg width={PAGE_W} height={PAGE_H} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} style={{ display: 'block' }}>
          <g transform={`rotate(${ANGLE} ${PAGE_W / 2} ${CY})`}>
            {/* Underside layers peeking out below the band */}
            <rect x={-300} y={bottom} width={1400} height={18} fill={palette.secondary} />
            <rect x={-300} y={bottom + 18} width={1400} height={7} fill={palette.accent} />
            {/* Main band */}
            <rect x={-300} y={top} width={1400} height={RH} fill={palette.primary} />
            <rect x={-300} y={top} width={1400} height={7} fill={palette.accent} />
            {/* Folds: the ribbon turns back behind itself at both ends */}
            <polygon points={`-300,${top} 46,${top} 12,${bottom} -300,${bottom}`} fill={shade} />
            <polygon points={`1100,${top} 748,${top} 782,${bottom} 1100,${bottom}`} fill={shade} />
            <line x1={46} y1={top} x2={12} y2={bottom} stroke={crease} strokeWidth={2} />
            <line x1={748} y1={top} x2={782} y2={bottom} stroke={crease} strokeWidth={2} />
            <polygon points={`46,${top} 12,${bottom} 46,${bottom}`} fill={mix(palette.primary, '#000000', 0.16)} />
            <polygon points={`748,${top} 782,${bottom} 748,${bottom}`} fill={mix(palette.primary, '#000000', 0.16)} />
          </g>
          {/* Page corner dog-ear, top right */}
          <polygon points={`${PAGE_W - 86},0 ${PAGE_W},0 ${PAGE_W},86`} fill={palette.paperAlt} />
          <polygon points={`${PAGE_W - 86},0 ${PAGE_W},86 ${PAGE_W - 86},86`} fill={palette.accent} />
          <polygon points={`${PAGE_W - 86},0 ${PAGE_W},86 ${PAGE_W - 86},86`} fill={palette.secondary} fillOpacity={0.35} />
        </svg>
      </Decor>

      {v.projectTitle && (
        <div
          style={{
            position: 'absolute',
            left: (PAGE_W - 720) / 2,
            top,
            width: 720,
            height: RH,
            boxSizing: 'border-box',
            padding: '0 50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            transform: `rotate(${ANGLE}deg)`,
            transformOrigin: '50% 50%',
          }}
        >
          <h3
            style={{
              margin: 0,
              color: palette.onPrimary,
              ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                size: 32,
                family: 'heading',
                weight: 800,
                width: TEXT_W,
                maxLines: 5,
                maxHeight: 150,
                lineHeight: 1.25,
                charWidth: headCw(fonts, overrides.projectTitle),
              }),
            }}
          >
            {data.projectTitle}
          </h3>
        </div>
      )}

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: PAGE_W - 40,
          height: TOP_END,
          boxSizing: 'border-box',
          padding: `${PAD - 8}px 0 0 ${PAD}px`,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          textAlign: 'left',
        }}
      >
        {hasHeader && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <Logo logo={logo} visible={v.logo} />
            {v.universityName && (
              <h1
                style={{
                  margin: 0,
                  minWidth: 0,
                  color: palette.primary,
                  ...textStyle(data.universityName, overrides.universityName, fonts, {
                    size: 32,
                    family: 'heading',
                    weight: 800,
                    width: nameW,
                    maxLines: 4,
                    lineHeight: 1.25,
                    charWidth: headCw(fonts, overrides.universityName),
                  }),
                  maxWidth: nameW,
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
              maxWidth: 520,
              color: palette.ink,
              fontFamily: fonts.heading,
              fontSize: 19,
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              overflowWrap: 'anywhere',
            }}
          >
            {data.documentType}
          </h2>
        )}
      </div>

      <div
        style={{
          position: 'absolute',
          left: 0,
          top: BOTTOM_START,
          width: PAGE_W,
          height: PAGE_H - BOTTOM_START,
          boxSizing: 'border-box',
          padding: `0 ${PAD}px 44px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 14,
          textAlign: 'left',
        }}
      >
        {hasCourse ? (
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
        ) : (
          <span />
        )}
        <Parties
          data={data}
          visibility={v}
          gap={22}
          titleStyle={{ fontFamily: fonts.heading, fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: palette.primary }}
          nameStyle={{ fontSize: 17, fontWeight: 700, color: palette.ink }}
          rowStyle={{ fontSize: 14, color: palette.muted }}
          labelStyle={{ color: palette.ink }}
          columnStyle={() => ({ borderTop: `4px solid ${palette.accent}`, paddingTop: 12 })}
        />
        {v.submissionDate ? (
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
        ) : (
          <span />
        )}
      </div>
    </div>
  );
};
