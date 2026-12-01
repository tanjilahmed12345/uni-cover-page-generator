import React from 'react';
import type { LayoutProps } from '../types';
import type { FieldItem } from '../shared/party';
import { Logo } from '../shared/Logo';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { textStyle, trackingFor } from '../shared/text';
import { caps, itemText } from './common';
import { PAGE_W, logoShows } from '../shared/page';

const PAD_X = 92;
const CONTENT_WIDTH = PAGE_W - PAD_X * 2;

/** Everything centred with extreme whitespace, a light serif, small-caps labels and one short hairline. */
export const CenteredAir: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const hasCourse = v.courseCode || v.courseTitle;
  const showLogo = logoShows(logo, v.logo);
  const hasMiddle = v.documentType || v.projectTitle || hasCourse;
  const columns = [
    { label: 'Submitted by', items: by },
    { label: 'Submitted to', items: to },
  ].filter((c) => c.items.length > 0);

  const person = (items: FieldItem[]) => (
    <>
      {items.map((item) => (
        <p
          key={item.key}
          style={
            item.isName
              ? { margin: '0 0 3px', fontFamily: fonts.heading, fontSize: 20, fontWeight: 400, color: palette.ink, overflowWrap: 'anywhere' }
              : { margin: 0, fontSize: 13.5, lineHeight: 1.5, color: palette.muted, overflowWrap: 'anywhere' }
          }
        >
          {item.isName ? item.value : itemText(item)}
        </p>
      ))}
    </>
  );

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: `92px ${PAD_X}px 76px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, minHeight: 0 }}>
        <Logo logo={logo} visible={showLogo} maxSize={72} />
        {v.universityName && (
          <h1
            style={{
              margin: 0,
              color: palette.ink,
              ...trackingFor(data.universityName, '0.06em'),
              ...textStyle(data.universityName, overrides.universityName, fonts, {
                size: 24,
                family: 'heading',
                weight: 300,
                width: CONTENT_WIDTH,
                maxLines: 3,
                charWidth: 0.55,
              }),
            }}
          >
            {data.universityName}
          </h1>
        )}
      </header>

      {hasMiddle && (
        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: 0, width: '100%' }}>
          {v.documentType && (
            <p style={{ ...caps(palette, 12, '0.3em', data.documentType), margin: 0, overflowWrap: 'anywhere' }}>{data.documentType}</p>
          )}
          {v.documentType && v.projectTitle && (
            <div aria-hidden="true" style={{ width: 44, borderTop: `1px solid ${palette.ink}`, margin: '30px 0' }} />
          )}
          {v.projectTitle && (
            <h2
              style={{
                margin: 0,
                color: palette.ink,
                ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                  size: 44,
                  family: 'heading',
                  weight: 300,
                  width: CONTENT_WIDTH,
                  maxLines: 6,
                  maxHeight: 290,
                  charWidth: 0.5,
                }),
              }}
            >
              {data.projectTitle}
            </h2>
          )}
          {hasCourse && (
            <p style={{ ...caps(palette, 12, '0.22em', `${data.courseCode} ${data.courseTitle}`), margin: v.projectTitle || v.documentType ? '30px 0 0' : 0, overflowWrap: 'anywhere' }}>
              {v.courseCode && data.courseCode}
              {v.courseCode && v.courseTitle && <span style={{ margin: '0 0.9em' }}>/</span>}
              {v.courseTitle && data.courseTitle}
            </p>
          )}
        </main>
      )}

      <footer style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34, minHeight: 0 }}>
        {columns.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`, columnGap: 56, width: '100%' }}>
            {columns.map((col) => (
              <div key={col.label} style={{ minWidth: 0 }}>
                <p style={{ ...caps(palette, 11, '0.24em'), margin: '0 0 10px' }}>{col.label}</p>
                {person(col.items)}
              </div>
            ))}
          </div>
        )}
        {v.submissionDate && (
          <div style={options.dateBorder ? { borderTop: `1px solid ${palette.ink}`, paddingTop: 14, minWidth: 180 } : undefined}>
            <p style={{ ...caps(palette, 12, '0.24em', data.submissionDate), margin: 0 }}>{data.submissionDate}</p>
          </div>
        )}
      </footer>
    </div>
  );
};
