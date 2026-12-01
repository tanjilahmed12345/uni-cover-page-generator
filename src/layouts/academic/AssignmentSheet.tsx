import React from 'react';
import type { LayoutProps } from '../types';
import type { FieldItem } from '../shared/party';
import { Logo } from '../shared/Logo';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { fitFontSize, textStyle, trackingFor } from '../shared/text';
import { caps, labelOf } from './common';
import { PAGE_W, logoShows } from '../shared/page';

const PAD_X = 56;
const CONTENT_WIDTH = PAGE_W - PAD_X * 2;

/** Printed-form style assignment cover: header table, big document-type label, ruled submitted-by/to form. */
export const AssignmentSheet: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const by = buildSubmittedBy(data, v);
  const toAll = buildSubmittedTo(data, v);
  // The department lives in the header table, so it is not repeated in the form.
  const showDepartment = v.submittedToDepartment && data.submittedTo.department.trim() !== '';
  const to = toAll.filter((i) => i.key !== 'submittedToDepartment');
  const showLogo = logoShows(logo, v.logo);
  const hasCourse = v.courseCode || v.courseTitle;
  const hasTopRow = showLogo || v.universityName;
  const bottomCells = [showDepartment, hasCourse].filter(Boolean).length;
  const columns = [
    { title: 'Submitted by', items: by },
    { title: 'Submitted to', items: to },
  ].filter((c) => c.items.length > 0);

  const line = `1px solid ${palette.primary}`;
  const labelStyle: React.CSSProperties = { ...caps(palette, 11.5, '0.12em'), margin: '0 0 4px' };

  const typeSize = v.documentType
    ? fitFontSize(data.documentType.toUpperCase(), { maxSize: 60, minSize: 24, width: CONTENT_WIDTH, maxLines: 2, charWidth: 0.8, lineHeight: 1.15 })
    : 0;

  const formRow = (item: FieldItem) => (
    <div
      key={item.key}
      style={{
        display: 'grid',
        gridTemplateColumns: '112px minmax(0, 1fr)',
        columnGap: 10,
        alignItems: 'end',
        minHeight: 50,
        boxSizing: 'border-box',
        padding: '10px 16px 6px',
        borderBottom: `1px solid ${palette.accent}`,
      }}
    >
      <span style={{ ...caps(palette, 11.5, '0.1em'), paddingBottom: 2 }}>{labelOf(item)}</span>
      <span style={{ fontSize: item.isName ? 17 : 15.5, fontWeight: item.isName ? 600 : 400, color: palette.ink, overflowWrap: 'anywhere' }}>{item.value}</span>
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
      {(hasTopRow || bottomCells > 0) && (
        <header style={{ border: line, flexShrink: 0 }}>
          {hasTopRow && (
            <div style={{ display: 'flex', alignItems: 'stretch' }}>
              {showLogo && (
                <div style={{ width: 128, boxSizing: 'border-box', padding: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: v.universityName ? line : undefined }}>
                  <Logo logo={logo} visible={showLogo} maxSize={96} />
                </div>
              )}
              {v.universityName && (
                <div style={{ flex: 1, minWidth: 0, padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                  <h1
                    style={{
                      margin: 0,
                      color: palette.primary,
                      ...textStyle(data.universityName, overrides.universityName, fonts, {
                        size: 28,
                        family: 'heading',
                        weight: 600,
                        width: CONTENT_WIDTH - (showLogo ? 128 : 0) - 42,
                        maxLines: 3,
                        charWidth: 0.58,
                      }),
                    }}
                  >
                    {data.universityName}
                  </h1>
                </div>
              )}
            </div>
          )}
          {bottomCells > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${bottomCells}, minmax(0, 1fr))`, borderTop: hasTopRow ? line : undefined }}>
              {showDepartment && (
                <div style={{ padding: '12px 16px', minWidth: 0 }}>
                  <p style={labelStyle}>Department</p>
                  <p style={{ margin: 0, fontSize: 16, fontWeight: 600, color: palette.ink, overflowWrap: 'anywhere' }}>{data.submittedTo.department}</p>
                </div>
              )}
              {hasCourse && (
                <div style={{ padding: '12px 16px', minWidth: 0, borderLeft: showDepartment ? line : undefined }}>
                  <p style={labelStyle}>Course</p>
                  <p style={{ margin: 0, fontSize: 16, color: palette.ink, overflowWrap: 'anywhere' }}>
                    {v.courseCode && <span style={{ fontWeight: 600 }}>{data.courseCode}</span>}
                    {v.courseCode && v.courseTitle && <span style={{ margin: '0 0.5em' }}>-</span>}
                    {v.courseTitle && data.courseTitle}
                  </p>
                </div>
              )}
            </div>
          )}
        </header>
      )}

      <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 30 }}>
        {v.documentType && (
          <h2
            style={{
              margin: 0,
              textAlign: 'center',
              fontFamily: fonts.heading,
              fontSize: typeSize,
              fontWeight: 600,
              lineHeight: 1.15,
              ...trackingFor(data.documentType, '0.08em', true),
              color: palette.primary,
              overflowWrap: 'anywhere',
              padding: '14px 0',
              borderTop: `3px solid ${palette.primary}`,
              borderBottom: `1px solid ${palette.primary}`,
            }}
          >
            {data.documentType}
          </h2>
        )}
        {v.projectTitle && (
          <div style={{ textAlign: 'center' }}>
            <p style={{ ...caps(palette, 12, '0.2em'), margin: '0 0 10px' }}>Topic</p>
            <h3
              style={{
                margin: 0,
                color: palette.ink,
                ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                  size: 30,
                  family: 'heading',
                  weight: 600,
                  width: CONTENT_WIDTH - 40,
                  maxLines: 5,
                  maxHeight: 220,
                  charWidth: 0.58,
                }),
              }}
            >
              {data.projectTitle}
            </h3>
          </div>
        )}
      </main>

      {columns.length > 0 && (
        <section style={{ display: 'grid', gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`, border: line, flexShrink: 0 }}>
          {columns.map((col, i) => (
            <div key={col.title} style={{ minWidth: 0, borderLeft: i > 0 ? line : undefined }}>
              <h4
                style={{
                  margin: 0,
                  padding: '8px 16px',
                  background: palette.primary,
                  color: palette.onPrimary,
                  fontSize: 12.5,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                }}
              >
                {col.title}
              </h4>
              {col.items.map(formRow)}
            </div>
          ))}
        </section>
      )}

      {v.submissionDate && (
        <footer
          style={{
            flexShrink: 0,
            display: 'grid',
            gridTemplateColumns: '150px minmax(0, 1fr)',
            columnGap: 10,
            alignItems: 'end',
            paddingTop: options.dateBorder ? 12 : 0,
            borderTop: options.dateBorder ? `2px solid ${palette.primary}` : undefined,
          }}
        >
          <span style={{ ...caps(palette, 11.5, '0.1em'), paddingBottom: 2 }}>Date of submission</span>
          <span style={{ fontSize: 16, fontWeight: 600, color: palette.ink, borderBottom: `1px solid ${palette.accent}`, paddingBottom: 4 }}>{data.submissionDate}</span>
        </footer>
      )}
    </div>
  );
};
