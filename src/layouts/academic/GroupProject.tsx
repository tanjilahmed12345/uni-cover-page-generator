import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { textStyle } from '../shared/text';
import { caps, cellStyle, columnShares, headCellStyle, headingRoom, labelOf, rowStyle, tableStyle } from './common';
import { PAGE_W, logoShows } from '../shared/page';

const PAD_X = 56;
const CONTENT_WIDTH = PAGE_W - PAD_X * 2;
const SIDE_WIDTH = 236;
const GAP = 30;

/**
 * Group project cover: the submitted-by area is a member table with a header row (it collapses when
 * every field is hidden) and the course, supervisor and date sit in a shaded side box.
 */
export const GroupProject: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const showLogo = logoShows(logo, v.logo);
  const hasCourse = v.courseCode || v.courseTitle;
  const hasSide = hasCourse || to.length > 0 || v.submissionDate;
  const hasHeader = showLogo || v.universityName || v.documentType;
  const titleWidth = (hasSide ? CONTENT_WIDTH - SIDE_WIDTH - GAP : CONTENT_WIDTH) - 28;

  // "#" column plus one column per visible field, as grid tracks.
  const columns = ['minmax(0, 6fr)', ...columnShares(by).map((share) => `minmax(0, ${(share * 94) / 100}fr)`)].join(' ');

  const sideLabel: React.CSSProperties = { ...caps(palette, 11.5, '0.16em'), margin: '0 0 6px', color: palette.primary };
  const side = (children: React.ReactNode, key: string, border = false) => (
    <div key={key} style={{ paddingTop: border ? 16 : 0, borderTop: border ? `1px solid ${palette.primary}` : undefined }}>
      {children}
    </div>
  );

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: `52px ${PAD_X}px 56px`,
        display: 'flex',
        flexDirection: 'column',
        gap: 28,
        textAlign: 'left',
      }}
    >
      {hasHeader ? (
        <header style={{ display: 'flex', alignItems: 'center', gap: 22, paddingBottom: 22, borderBottom: `3px solid ${palette.primary}`, flexShrink: 0 }}>
          <Logo logo={logo} visible={showLogo} maxSize={84} />
          <div style={{ minWidth: 0, flex: 1 }}>
            {v.documentType && (
              <p style={{ ...caps(palette, 13, '0.2em', data.documentType), margin: '0 0 6px', color: palette.secondary, overflowWrap: 'anywhere' }}>{data.documentType}</p>
            )}
            {v.universityName && (
              <h1
                style={{
                  margin: 0,
                  color: palette.primary,
                  ...textStyle(data.universityName, overrides.universityName, fonts, {
                    size: 28,
                    family: 'heading',
                    weight: 700,
                    width: CONTENT_WIDTH - (showLogo ? 110 : 0),
                    maxLines: 3,
                    charWidth: 0.58,
                  }),
                  ...headingRoom,
                }}
              >
                {data.universityName}
              </h1>
            )}
          </div>
        </header>
      ) : null}

      <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 56 }}>
        {(v.projectTitle || hasSide) && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: v.projectTitle && hasSide ? `minmax(0, 1fr) ${SIDE_WIDTH}px` : 'minmax(0, 1fr)',
              columnGap: GAP,
              alignItems: 'start',
              minHeight: 0,
            }}
          >
            {v.projectTitle && (
              <div style={{ minWidth: 0, borderLeft: `6px solid ${palette.accent}`, paddingLeft: 22 }}>
                <p style={{ ...caps(palette, 12, '0.2em'), margin: '0 0 12px' }}>Project title</p>
                <h2
                  style={{
                    margin: 0,
                    color: palette.primary,
                    ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                      size: 50,
                      family: 'heading',
                      weight: 700,
                      width: titleWidth,
                      maxLines: 9,
                      maxHeight: 420,
                      charWidth: 0.58,
                    }),
                    ...headingRoom,
                  }}
                >
                  {data.projectTitle}
                </h2>
              </div>
            )}
            {hasSide && (
              <aside
                style={{
                  minWidth: 0,
                  boxSizing: 'border-box',
                  background: palette.paperAlt,
                  borderTop: `4px solid ${palette.accent}`,
                  padding: '18px 18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}
              >
                {hasCourse &&
                  side(
                    <>
                      <p style={sideLabel}>Course</p>
                      {v.courseCode && <p style={{ margin: 0, fontSize: 17, fontWeight: 700, color: palette.ink, overflowWrap: 'anywhere' }}>{data.courseCode}</p>}
                      {v.courseTitle && <p style={{ margin: 0, fontSize: 14.5, color: palette.ink, overflowWrap: 'anywhere' }}>{data.courseTitle}</p>}
                    </>,
                    'course',
                  )}
                {to.length > 0 &&
                  side(
                    <>
                      <p style={sideLabel}>Supervisor</p>
                      {to.map((item) => (
                        <p
                          key={item.key}
                          style={{ margin: 0, fontSize: item.isName ? 15.5 : 14, fontWeight: item.isName ? 600 : 400, lineHeight: 1.45, color: palette.ink, overflowWrap: 'anywhere' }}
                        >
                          {item.value}
                        </p>
                      ))}
                    </>,
                    'to',
                    hasCourse,
                  )}
                {v.submissionDate &&
                  side(
                    <>
                      <p style={sideLabel}>Date</p>
                      <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: palette.ink }}>{data.submissionDate}</p>
                    </>,
                    'date',
                    options.dateBorder,
                  )}
              </aside>
            )}
          </div>
        )}

        {by.length > 0 && (
          <section style={{ flexShrink: 0 }}>
            <h3 style={{ ...caps(palette, 12.5, '0.18em'), margin: '0 0 8px', color: palette.primary }}>Submitted by</h3>
            <div role="table" aria-label="Group members" style={tableStyle(palette)}>
              <div role="row" style={rowStyle(columns)}>
                <div role="columnheader" style={headCellStyle(palette, { padding: '9px 8px', textAlign: 'center', background: palette.primary, color: palette.onPrimary })}>
                  #
                </div>
                {by.map((item) => (
                  <div key={item.key} role="columnheader" style={headCellStyle(palette, { padding: '9px 12px', background: palette.primary, color: palette.onPrimary })}>
                    {labelOf(item)}
                  </div>
                ))}
              </div>
              <div role="row" style={rowStyle(columns)}>
                <div role="cell" style={cellStyle(palette, { textAlign: 'center', padding: '18px 8px', fontWeight: 600 })}>1</div>
                {by.map((item) => (
                  <div key={item.key} role="cell" style={cellStyle(palette, { padding: '18px 12px', fontWeight: item.isName ? 600 : 400, fontSize: item.isName ? 17 : 15 })}>
                    {item.value}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
