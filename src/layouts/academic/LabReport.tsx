import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { textStyle } from '../shared/text';
import { caps, cellStyle, columnShares, headCellStyle, labelOf, rowStyle, tableStyle } from './common';
import { PAGE_W, logoShows } from '../shared/page';

const PAD_X = 56;
const CONTENT_WIDTH = PAGE_W - PAD_X * 2;
const LABEL_WIDTH = 196;
const VALUE_WIDTH = CONTENT_WIDTH - LABEL_WIDTH - 32;

/** Compact, printable lab-report cover: bordered experiment table plus Name / ID / Section tables. */
export const LabReport: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const showLogo = logoShows(logo, v.logo);
  const hasHeader = showLogo || v.universityName;
  const hasInfo = v.documentType || v.courseCode || v.courseTitle || v.projectTitle || v.submissionDate;

  // One column per visible submitted-by field.
  const byColumns = columnShares(by).map((share) => `minmax(0, ${share}fr)`).join(' ');

  const labelColumns = `${LABEL_WIDTH}px minmax(0, 1fr)`;
  const labelCell = (text: string, extra?: React.CSSProperties) => (
    <div role="rowheader" style={headCellStyle(palette, extra)}>
      {text}
    </div>
  );
  // With the date border on, the date row gets one heavy double rule. The row above drops its own
  // bottom rule so the two never stack (every rule is drawn once).
  const dateTop = options.dateBorder ? `3px double ${palette.primary}` : undefined;
  const lastBeforeDate = (['documentType', 'courseCode', 'courseTitle', 'projectTitle'] as const).filter((k) => v[k]).pop();
  const end = (key: string): React.CSSProperties =>
    options.dateBorder && v.submissionDate && key === lastBeforeDate ? { borderBottom: 'none' } : {};

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: `52px ${PAD_X}px 56px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        gap: 32,
        textAlign: 'left',
      }}
    >
      {hasHeader ? (
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center', flexShrink: 0 }}>
          <Logo logo={logo} visible={showLogo} maxSize={88} />
          {v.universityName && (
            <h1
              style={{
                margin: 0,
                color: palette.primary,
                ...textStyle(data.universityName, overrides.universityName, fonts, {
                  size: 30,
                  family: 'heading',
                  weight: 600,
                  width: CONTENT_WIDTH,
                  maxLines: 2,
                  charWidth: 0.58,
                }),
              }}
            >
              {data.universityName}
            </h1>
          )}
        </header>
      ) : (
        <span />
      )}

      {hasInfo && (
        <section>
          <div role="table" aria-label="Experiment details" style={tableStyle(palette)}>
            {v.documentType && (
              <div role="row" style={rowStyle(labelColumns)}>
                {labelCell('Experiment / Lab No.', end('documentType'))}
                <div role="cell" style={cellStyle(palette, { fontFamily: fonts.heading, fontSize: 21, fontWeight: 600, color: palette.primary, ...end('documentType') })}>
                  {data.documentType}
                </div>
              </div>
            )}
            {v.courseCode && (
              <div role="row" style={rowStyle(labelColumns)}>
                {labelCell('Course Code', end('courseCode'))}
                <div role="cell" style={cellStyle(palette, { fontWeight: 600, ...end('courseCode') })}>{data.courseCode}</div>
              </div>
            )}
            {v.courseTitle && (
              <div role="row" style={rowStyle(labelColumns)}>
                {labelCell('Course Title', end('courseTitle'))}
                <div role="cell" style={cellStyle(palette, end('courseTitle'))}>{data.courseTitle}</div>
              </div>
            )}
            {v.projectTitle && (
              <div role="row" style={rowStyle(labelColumns)}>
                {labelCell('Title of Experiment', end('projectTitle'))}
                <div role="cell" style={cellStyle(palette, { padding: '14px 14px', ...end('projectTitle') })}>
                  <h2
                    style={{
                      margin: 0,
                      color: palette.ink,
                      ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                        size: 25,
                        family: 'heading',
                        weight: 600,
                        width: VALUE_WIDTH,
                        maxLines: 6,
                        maxHeight: 200,
                        charWidth: 0.58,
                      }),
                    }}
                  >
                    {data.projectTitle}
                  </h2>
                </div>
              </div>
            )}
            {v.submissionDate && (
              <div role="row" style={rowStyle(labelColumns)}>
                {labelCell('Date of Submission', { borderTop: dateTop })}
                <div role="cell" style={cellStyle(palette, { borderTop: dateTop })}>{data.submissionDate}</div>
              </div>
            )}
          </div>
        </section>
      )}

      {(by.length > 0 || to.length > 0) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          {by.length > 0 && (
            <section>
              <h3 style={{ ...caps(palette, 12.5, '0.18em'), margin: '0 0 8px', color: palette.primary }}>Submitted by</h3>
              <div role="table" aria-label="Submitted by" style={tableStyle(palette)}>
                <div role="row" style={rowStyle(byColumns)}>
                  {by.map((item) => (
                    <div key={item.key} role="columnheader" style={headCellStyle(palette, { padding: '8px 12px' })}>
                      {labelOf(item)}
                    </div>
                  ))}
                </div>
                <div role="row" style={rowStyle(byColumns)}>
                  {by.map((item) => (
                    <div key={item.key} role="cell" style={cellStyle(palette, { padding: '12px', fontWeight: item.isName ? 600 : 400, fontSize: item.isName ? 16 : 14.5 })}>
                      {item.value}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
          {to.length > 0 && (
            <section>
              <h3 style={{ ...caps(palette, 12.5, '0.18em'), margin: '0 0 8px', color: palette.primary }}>Submitted to</h3>
              <div role="table" aria-label="Submitted to" style={tableStyle(palette)}>
                {to.map((item) => (
                  <div key={item.key} role="row" style={rowStyle(labelColumns)}>
                    {labelCell(labelOf(item), { padding: '8px 14px' })}
                    <div role="cell" style={cellStyle(palette, { padding: '8px 14px', fontWeight: item.isName ? 600 : 400 })}>{item.value}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
