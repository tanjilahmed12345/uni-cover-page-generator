import React from 'react';
import type { LayoutProps } from '../types';
import type { FieldItem } from '../shared/party';
import { Logo } from '../shared/Logo';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { textStyle, trackingFor } from '../shared/text';
import { caps, itemText } from './common';
import { PAGE_W, logoShows } from '../shared/page';

const PAD_X = 64;
const LABEL_WIDTH = 124;
const COLUMN_GAP = 28;
const VALUE_WIDTH = PAGE_W - PAD_X * 2 - LABEL_WIDTH - COLUMN_GAP;

/** Editorial spec sheet: a narrow column of labels (COURSE, TITLE, BY, TO, DATE) beside a wide column of values. */
export const MarginNotes: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const hasCourse = v.courseCode || v.courseTitle;
  const showLogo = logoShows(logo, v.logo);
  const hasHeader = showLogo || v.universityName || v.documentType;

  const Row: React.FC<{ label: string; children: React.ReactNode; border?: boolean }> = ({ label, children, border = true }) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `${LABEL_WIDTH}px minmax(0, 1fr)`,
        columnGap: COLUMN_GAP,
        padding: '23px 0',
        borderTop: border ? `1px solid ${palette.accent}` : undefined,
      }}
    >
      <p style={{ ...caps(palette, 11.5, '0.16em'), margin: 0, paddingTop: 5, color: palette.primary }}>{label}</p>
      <div style={{ minWidth: 0 }}>{children}</div>
    </div>
  );

  const person = (items: FieldItem[]) => {
    const name = items.find((i) => i.isName);
    const rest = items.filter((i) => !i.isName);
    return (
      <>
        {name && <p style={{ margin: 0, fontSize: 20, fontWeight: 600, color: palette.ink, overflowWrap: 'anywhere' }}>{name.value}</p>}
        {rest.length > 0 && (
          <p style={{ margin: name ? '4px 0 0' : 0, fontSize: 14.5, lineHeight: 1.5, color: palette.muted, overflowWrap: 'anywhere' }}>
            {rest.map((item, i) => (
              <React.Fragment key={item.key}>
                {i > 0 && <span aria-hidden="true" style={{ margin: '0 0.6em', color: palette.accent }}>/</span>}
                {itemText(item)}
              </React.Fragment>
            ))}
          </p>
        )}
      </>
    );
  };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: `60px ${PAD_X}px 60px`,
        display: 'flex',
        flexDirection: 'column',
        textAlign: 'left',
      }}
    >
      {hasHeader && (
        <header
          style={{
            display: 'grid',
            gridTemplateColumns: `${LABEL_WIDTH}px minmax(0, 1fr)`,
            columnGap: COLUMN_GAP,
            alignItems: 'start',
            paddingBottom: 30,
          }}
        >
          <div>
            <Logo logo={logo} visible={v.logo} maxSize={92} />
          </div>
          <div style={{ minWidth: 0 }}>
            {v.documentType && (
              <p style={{ ...caps(palette, 12.5, '0.2em', data.documentType), margin: '0 0 10px', color: palette.primary, overflowWrap: 'anywhere' }}>{data.documentType}</p>
            )}
            {v.universityName && (
              <h1
                style={{
                  margin: 0,
                  color: palette.ink,
                  ...trackingFor(data.universityName, '-0.015em'),
                  ...textStyle(data.universityName, overrides.universityName, fonts, {
                    size: 30,
                    family: 'heading',
                    weight: 600,
                    width: VALUE_WIDTH,
                    maxLines: 3,
                    charWidth: 0.55,
                  }),
                }}
              >
                {data.universityName}
              </h1>
            )}
          </div>
        </header>
      )}

      {hasCourse && (
        <Row label="Course">
          {v.courseCode && <p style={{ margin: 0, fontSize: 19, fontWeight: 600, color: palette.ink, overflowWrap: 'anywhere' }}>{data.courseCode}</p>}
          {v.courseTitle && <p style={{ margin: 0, fontSize: 17, color: palette.muted, overflowWrap: 'anywhere' }}>{data.courseTitle}</p>}
        </Row>
      )}
      {v.projectTitle && (
        <Row label="Title">
          <h2
            style={{
              margin: 0,
              color: palette.ink,
              ...trackingFor(data.projectTitle, '-0.02em'),
              ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                size: 46,
                family: 'heading',
                weight: 600,
                width: VALUE_WIDTH,
                maxLines: 7,
                maxHeight: 330,
                charWidth: 0.52,
              }),
            }}
          >
            {data.projectTitle}
          </h2>
        </Row>
      )}
      {by.length > 0 && <Row label="By">{person(by)}</Row>}
      {to.length > 0 && <Row label="To">{person(to)}</Row>}

      {v.submissionDate && (
        <div style={{ marginTop: 'auto' }}>
          <Row label="Date" border={options.dateBorder}>
            <p style={{ margin: 0, fontSize: 18, fontWeight: 500, color: palette.ink }}>{data.submissionDate}</p>
          </Row>
        </div>
      )}
    </div>
  );
};
