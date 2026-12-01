import React from 'react';
import type { LayoutProps } from '../types';
import type { FieldItem } from '../shared/party';
import { Logo } from '../shared/Logo';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { textStyle, trackingFor } from '../shared/text';
import { caps, itemText } from './common';
import { logoShows } from '../shared/page';

const FRAME_INSET = 30;
const FRAME_WIDTH = 8;
const PAD_LEFT = 100;
const PAD_RIGHT = 150;
/** Content hugs the top-left of the frame and leaves the right side open. */
const CONTENT_WIDTH = 794 - PAD_LEFT - PAD_RIGHT;

/** One thick inset frame line in the accent colour, with an asymmetric top-left content block inside. */
export const InkFrame: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const hasCourse = v.courseCode || v.courseTitle;
  const showLogo = logoShows(logo, v.logo);
  const columns = [
    { label: 'Submitted by', items: by },
    { label: 'Submitted to', items: to },
  ].filter((c) => c.items.length > 0);

  const person = (items: FieldItem[]) =>
    items.map((item) => (
      <p
        key={item.key}
        style={
          item.isName
            ? { margin: '0 0 2px', fontSize: 18, fontWeight: 600, color: palette.ink, overflowWrap: 'anywhere' }
            : { margin: 0, fontSize: 14, lineHeight: 1.5, color: palette.muted, overflowWrap: 'anywhere' }
        }
      >
        {item.isName ? item.value : itemText(item)}
      </p>
    ));

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', textAlign: 'left' }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: FRAME_INSET,
          left: FRAME_INSET,
          right: FRAME_INSET,
          bottom: FRAME_INSET,
          boxSizing: 'border-box',
          border: `${FRAME_WIDTH}px solid ${palette.accent}`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: FRAME_INSET + FRAME_WIDTH,
          left: FRAME_INSET + FRAME_WIDTH,
          right: FRAME_INSET + FRAME_WIDTH,
          bottom: FRAME_INSET + FRAME_WIDTH,
          boxSizing: 'border-box',
          padding: `66px ${PAD_RIGHT - FRAME_INSET - FRAME_WIDTH}px 62px ${PAD_LEFT - FRAME_INSET - FRAME_WIDTH}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 36,
        }}
      >
        <div style={{ minHeight: 0 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Logo logo={logo} visible={showLogo} maxSize={64} style={{ marginBottom: 6 }} />
            {v.documentType && (
              <p style={{ ...caps(palette, 12.5, '0.22em', data.documentType), margin: 0, color: palette.primary, overflowWrap: 'anywhere' }}>{data.documentType}</p>
            )}
            {v.universityName && (
              <h1
                style={{
                  margin: 0,
                  color: palette.ink,
                  ...textStyle(data.universityName, overrides.universityName, fonts, {
                    size: 22,
                    family: 'heading',
                    weight: 500,
                    width: CONTENT_WIDTH,
                    maxLines: 3,
                    charWidth: 0.55,
                  }),
                }}
              >
                {data.universityName}
              </h1>
            )}
          </div>

          {v.projectTitle && (
            <h2
              style={{
                margin: '58px 0 0',
                color: palette.primary,
                ...trackingFor(data.projectTitle, '-0.01em'),
                ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                  size: 48,
                  family: 'heading',
                  weight: 500,
                  width: CONTENT_WIDTH,
                  maxLines: 7,
                  maxHeight: 330,
                  charWidth: 0.5,
                }),
              }}
            >
              {data.projectTitle}
            </h2>
          )}
          {hasCourse && (
            <p style={{ margin: v.projectTitle ? '26px 0 0' : '58px 0 0', fontSize: 16, color: palette.muted, overflowWrap: 'anywhere' }}>
              {v.courseCode && <span style={{ fontWeight: 600, color: palette.ink }}>{data.courseCode}</span>}
              {v.courseCode && v.courseTitle && <span style={{ margin: '0 0.7em' }}>/</span>}
              {v.courseTitle && data.courseTitle}
            </p>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, minHeight: 0 }}>
          {columns.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`, columnGap: 36 }}>
              {columns.map((col) => (
                <div key={col.label} style={{ minWidth: 0 }}>
                  <p style={{ ...caps(palette, 11, '0.2em'), margin: '0 0 8px', color: palette.primary }}>{col.label}</p>
                  {person(col.items)}
                </div>
              ))}
            </div>
          )}
          {v.submissionDate && (
            <div style={options.dateBorder ? { borderTop: `1px solid ${palette.accent}`, paddingTop: 14 } : undefined}>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 500, color: palette.ink }}>{data.submissionDate}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
