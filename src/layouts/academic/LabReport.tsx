import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { textStyle } from '../shared/text';
import { caps, cellStyle, headCellStyle, labelOf, logoShows, PAGE_WIDTH } from './common';

const PAD_X = 56;
const CONTENT_WIDTH = PAGE_WIDTH - PAD_X * 2;
const LABEL_WIDTH = 196;
const VALUE_WIDTH = CONTENT_WIDTH - LABEL_WIDTH - 32;

const tableStyle: React.CSSProperties = { width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' };

/** Compact, printable lab-report cover: bordered experiment table plus Name / ID / Section tables. */
export const LabReport: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const showLogo = logoShows(logo, v.logo);
  const hasHeader = showLogo || v.universityName;
  const hasInfo = v.documentType || v.courseCode || v.courseTitle || v.projectTitle || v.submissionDate;

  // One column per visible submitted-by field; the name column is twice as wide.
  const nameShare = by.some((i) => i.isName) ? 2 : 0;
  const unit = 100 / (nameShare + by.filter((i) => !i.isName).length || 1);

  const labelCell = (text: string, extra?: React.CSSProperties) => (
    <th scope="row" style={headCellStyle(palette, { width: LABEL_WIDTH, ...extra })}>
      {text}
    </th>
  );
  const dateTop = options.dateBorder ? `3px double ${palette.primary}` : undefined;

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
        gap: 28,
        textAlign: 'left',
      }}
    >
      {hasHeader ? (
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center', minHeight: 0 }}>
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
          <table style={tableStyle}>
            <tbody>
              {v.documentType && (
                <tr>
                  {labelCell('Experiment / Lab No.')}
                  <td style={cellStyle(palette, { fontFamily: fonts.heading, fontSize: 21, fontWeight: 600, color: palette.primary })}>{data.documentType}</td>
                </tr>
              )}
              {v.courseCode && (
                <tr>
                  {labelCell('Course Code')}
                  <td style={cellStyle(palette, { fontWeight: 600 })}>{data.courseCode}</td>
                </tr>
              )}
              {v.courseTitle && (
                <tr>
                  {labelCell('Course Title')}
                  <td style={cellStyle(palette)}>{data.courseTitle}</td>
                </tr>
              )}
              {v.projectTitle && (
                <tr>
                  {labelCell('Title of Experiment')}
                  <td style={cellStyle(palette, { padding: '14px 14px' })}>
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
                          maxHeight: 230,
                          charWidth: 0.58,
                        }),
                      }}
                    >
                      {data.projectTitle}
                    </h2>
                  </td>
                </tr>
              )}
              {v.submissionDate && (
                <tr>
                  {labelCell('Date of Submission', { borderTop: dateTop })}
                  <td style={cellStyle(palette, { borderTop: dateTop })}>{data.submissionDate}</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      )}

      {(by.length > 0 || to.length > 0) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          {by.length > 0 && (
            <section>
              <h3 style={{ ...caps(palette, 12.5, '0.18em'), margin: '0 0 8px', color: palette.primary }}>Submitted by</h3>
              <table style={tableStyle}>
                <colgroup>
                  {by.map((item) => (
                    <col key={item.key} style={{ width: `${(item.isName ? 2 : 1) * unit}%` }} />
                  ))}
                </colgroup>
                <thead>
                  <tr>
                    {by.map((item) => (
                      <th key={item.key} scope="col" style={headCellStyle(palette, { padding: '8px 12px' })}>
                        {labelOf(item)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    {by.map((item) => (
                      <td key={item.key} style={cellStyle(palette, { padding: '12px', fontWeight: item.isName ? 600 : 400, fontSize: item.isName ? 16 : 14.5 })}>
                        {item.value}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </section>
          )}
          {to.length > 0 && (
            <section>
              <h3 style={{ ...caps(palette, 12.5, '0.18em'), margin: '0 0 8px', color: palette.primary }}>Submitted to</h3>
              <table style={tableStyle}>
                <tbody>
                  {to.map((item) => (
                    <tr key={item.key}>
                      {labelCell(labelOf(item), { padding: '8px 14px' })}
                      <td style={cellStyle(palette, { padding: '8px 14px', fontWeight: item.isName ? 600 : 400 })}>{item.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
