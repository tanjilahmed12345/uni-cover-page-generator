import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { Rule } from '../shared/decor';
import { PartyGrid } from '../shared/PartyGrid';
import { textStyle, trackingFor } from '../shared/text';

const PAD_X = 64;
const CONTENT_WIDTH = 794 - PAD_X * 2;

/** Plain left-aligned cover: undecorated header, single hairline divider, boxed submission block. */
export const LeftAligned: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const hasCourse = v.courseCode || v.courseTitle;
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: `52px ${PAD_X}px 56px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        textAlign: 'left',
      }}
    >
      <header style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          {v.universityName && (
            <h1
              style={{
                margin: 0,
                color: palette.primary,
                ...trackingFor(data.universityName, '0.02em'),
                ...textStyle(data.universityName, overrides.universityName, fonts, {
                  size: 38,
                  family: 'heading',
                  weight: 700,
                  width: CONTENT_WIDTH,
                  maxLines: 2,
                  charWidth: 0.6,
                }),
              }}
            >
              {data.universityName}
            </h1>
          )}
          <Logo logo={logo} visible={v.logo} style={{ margin: '22px 0' }} />
        </div>
        {v.documentType && (
          <h2
            style={{
              margin: 0,
              paddingBottom: 8,
              fontFamily: fonts.heading,
              fontSize: 26,
              fontWeight: 600,
              color: palette.primary,
              ...trackingFor(data.documentType, '0.12em', true),
              overflowWrap: 'anywhere',
            }}
          >
            {data.documentType}
          </h2>
        )}
      </header>

      <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 24 }}>
        {hasCourse && (
          <div style={{ fontSize: 19, fontWeight: 500, color: palette.ink, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {v.courseCode && (
              <p style={{ margin: 0 }}>
                Course Code: <span style={{ color: palette.primary, fontWeight: 600 }}>{data.courseCode}</span>
              </p>
            )}
            {v.courseTitle && (
              <p style={{ margin: 0 }}>
                Course Title: <span style={{ color: palette.primary, fontWeight: 600 }}>{data.courseTitle}</span>
              </p>
            )}
          </div>
        )}

        {v.projectTitle && (
          <h3
            style={{
              margin: 0,
              color: palette.primary,
              ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                size: 32,
                family: 'heading',
                weight: 700,
                width: CONTENT_WIDTH,
                maxLines: 5,
                maxHeight: 300,
                charWidth: 0.58,
              }),
            }}
          >
            {data.projectTitle}
          </h3>
        )}

        <Rule color={palette.accent} />
        <PartyGrid data={data} visibility={v} palette={palette} />
      </main>

      <footer style={{ minHeight: 28 }}>
        {v.submissionDate && (
          <div style={options.dateBorder ? { borderTop: `1px solid ${palette.accent}`, paddingTop: 16 } : undefined}>
            <p style={{ margin: 0, fontSize: 19, fontWeight: 500, color: palette.ink }}>
              <span style={{ color: palette.primary, fontWeight: 600 }}>Submission Date:</span> {data.submissionDate}
            </p>
          </div>
        )}
      </footer>
    </div>
  );
};
