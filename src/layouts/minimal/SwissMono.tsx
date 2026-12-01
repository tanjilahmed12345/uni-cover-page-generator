import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { textStyle, trackingFor } from '../shared/text';
import { caps, itemText } from './common';
import { PAGE_W, logoShows } from '../shared/page';

const PAD_X = 64;
const CONTENT_WIDTH = PAGE_W - PAD_X * 2;
const INFO_WIDTH = 236;

/** Swiss style: a huge bottom-left title, everything else set tiny in a narrow top-right column, one hairline. */
export const SwissMono: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const hasCourse = v.courseCode || v.courseTitle;
  const showLogo = logoShows(logo, v.logo);
  const small: React.CSSProperties = { margin: 0, fontSize: 12.5, lineHeight: 1.45, color: palette.ink, overflowWrap: 'anywhere' };

  const party = (label: string, items: typeof by) =>
    items.length > 0 && (
      <div>
        <p style={{ ...caps(palette, 10.5, '0.14em'), margin: '0 0 4px' }}>{label}</p>
        {items.map((item) => (
          <p key={item.key} style={{ ...small, fontWeight: item.isName ? 600 : 400, color: item.isName ? palette.ink : palette.muted }}>
            {item.isName ? item.value : itemText(item)}
          </p>
        ))}
      </div>
    );

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: `60px ${PAD_X}px 64px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        textAlign: 'left',
      }}
    >
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24, minHeight: 0 }}>
        {showLogo ? <Logo logo={logo} visible={v.logo} maxSize={72} /> : <span />}
        <div style={{ width: INFO_WIDTH, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {(v.universityName || v.documentType || hasCourse) && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {v.documentType && (
                <p style={{ ...caps(palette, 10.5, '0.14em', data.documentType), margin: 0, color: palette.primary, overflowWrap: 'anywhere' }}>{data.documentType}</p>
              )}
              {v.universityName && (
                <h1
                  style={{
                    margin: 0,
                    color: palette.ink,
                    ...trackingFor(data.universityName, '-0.01em'),
                    ...textStyle(data.universityName, overrides.universityName, fonts, {
                      size: 16,
                      family: 'heading',
                      weight: 600,
                      width: INFO_WIDTH,
                      maxLines: 3,
                      charWidth: 0.55,
                    }),
                  }}
                >
                  {data.universityName}
                </h1>
              )}
              {hasCourse && (
                <div>
                  {v.courseCode && <p style={{ ...small, fontWeight: 600 }}>{data.courseCode}</p>}
                  {v.courseTitle && <p style={{ ...small, color: palette.muted }}>{data.courseTitle}</p>}
                </div>
              )}
            </div>
          )}
          {party('By', by)}
          {party('To', to)}
          {v.submissionDate && (
            <div style={options.dateBorder ? { borderTop: `1px solid ${palette.ink}`, paddingTop: 10 } : undefined}>
              <p style={{ ...caps(palette, 10.5, '0.14em'), margin: '0 0 4px' }}>Date</p>
              <p style={small}>{data.submissionDate}</p>
            </div>
          )}
        </div>
      </header>

      {v.projectTitle && (
        <section style={{ minHeight: 0 }}>
          <div aria-hidden="true" style={{ borderTop: `1px solid ${palette.ink}`, marginBottom: 26 }} />
          <h2
            style={{
              margin: 0,
              color: palette.primary,
              ...trackingFor(data.projectTitle, '-0.035em'),
              ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                size: 84,
                family: 'heading',
                weight: 700,
                width: CONTENT_WIDTH,
                maxLines: 6,
                maxHeight: 470,
                charWidth: 0.54,
                lineHeight: 1.05,
              }),
              lineHeight: 1.05,
              // Tight leading puts the last descenders below the line box; this keeps them inside it.
              paddingBottom: '0.1em',
            }}
          >
            {data.projectTitle}
          </h2>
        </section>
      )}
    </div>
  );
};
