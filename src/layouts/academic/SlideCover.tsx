import React from 'react';
import type { LayoutProps } from '../types';
import type { FieldItem } from '../shared/party';
import { Logo } from '../shared/Logo';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { textStyle } from '../shared/text';
import { caps } from './common';
import { PAGE_W, logoShows } from '../shared/page';

const PAD_X = 64;
const CONTENT_WIDTH = PAGE_W - PAD_X * 2;
const SLIDE_PAD = 44;
const SLIDE_BAR = 10;

/** Presentation-report cover: a big header band, a slide-like title card and a details footer row. */
export const SlideCover: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const showLogo = logoShows(logo, v.logo);
  const hasCourse = v.courseCode || v.courseTitle;
  const hasBand = showLogo || v.universityName || v.documentType;
  const hasSlide = v.projectTitle || hasCourse;
  const cells = [
    { label: 'Submitted by', items: by },
    { label: 'Submitted to', items: to },
  ].filter((c) => c.items.length > 0);
  const footerColumns = cells.length + (v.submissionDate ? 1 : 0);
  const textWidth = CONTENT_WIDTH - SLIDE_PAD * 2 - SLIDE_BAR;

  const person = (items: FieldItem[]) =>
    items.map((item) => (
      <p
        key={item.key}
        style={{
          margin: 0,
          fontSize: item.isName ? 16 : 13.5,
          fontWeight: item.isName ? 600 : 400,
          lineHeight: 1.45,
          color: item.isName ? palette.ink : palette.muted,
          overflowWrap: 'anywhere',
        }}
      >
        {item.isName ? item.value : item.label ? `${item.label} ${item.value}` : item.value}
      </p>
    ));

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'left' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {hasBand && (
          <header
            style={{
              flexShrink: 0,
              boxSizing: 'border-box',
              minHeight: 230,
              padding: `52px ${PAD_X}px 46px`,
              background: palette.primary,
              color: palette.onPrimary,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 28,
            }}
          >
            <div style={{ minWidth: 0, flex: 1 }}>
              {v.documentType && (
                <p style={{ ...caps(palette, 14, '0.24em', data.documentType), margin: '0 0 12px', color: palette.onPrimary, overflowWrap: 'anywhere' }}>{data.documentType}</p>
              )}
              {v.universityName && (
                <h1
                  style={{
                    margin: 0,
                    color: palette.onPrimary,
                    ...textStyle(data.universityName, overrides.universityName, fonts, {
                      size: 38,
                      family: 'heading',
                      weight: 600,
                      width: CONTENT_WIDTH - (showLogo ? 130 : 0),
                      maxLines: 3,
                      charWidth: 0.58,
                    }),
                  }}
                >
                  {data.universityName}
                </h1>
              )}
            </div>
            {showLogo && (
              <div style={{ background: palette.paper, padding: 10, borderRadius: 6, flexShrink: 0 }}>
                <Logo logo={logo} visible={showLogo} maxSize={90} />
              </div>
            )}
          </header>
        )}

        {hasSlide && (
          <section
            style={{
              // Auto vertical margins centre the card in the space between the band and the footer.
              margin: `auto ${PAD_X}px`,
              boxSizing: 'border-box',
              minHeight: 430,
              padding: `${SLIDE_PAD}px`,
              background: palette.paperAlt,
              borderLeft: `${SLIDE_BAR}px solid ${palette.accent}`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 22,
            }}
          >
            {v.projectTitle && (
              <h2
                style={{
                  margin: 0,
                  color: palette.ink,
                  ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                    size: 52,
                    family: 'heading',
                    weight: 600,
                    width: textWidth,
                    maxLines: 7,
                    maxHeight: 290,
                    charWidth: 0.58,
                  }),
                }}
              >
                {data.projectTitle}
              </h2>
            )}
            {hasCourse && (
              <p style={{ margin: 0, fontSize: 17, color: palette.ink, overflowWrap: 'anywhere' }}>
                {v.courseCode && <span style={{ fontWeight: 700 }}>{data.courseCode}</span>}
                {v.courseCode && v.courseTitle && <span style={{ margin: '0 0.6em' }}>/</span>}
                {v.courseTitle && data.courseTitle}
              </p>
            )}
          </section>
        )}
      </div>

      {footerColumns > 0 && (
        <footer
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${footerColumns}, minmax(0, 1fr))`,
            padding: `0 ${PAD_X}px 56px`,
            marginTop: 8,
            flexShrink: 0,
            alignItems: 'start',
          }}
        >
          {cells.map((col, i) => (
            <div key={col.label} style={{ minWidth: 0, padding: i > 0 ? '0 0 0 20px' : '0 20px 0 0', borderLeft: i > 0 ? `1px solid ${palette.accent}` : undefined }}>
              <p style={{ ...caps(palette, 11.5, '0.18em'), margin: '0 0 8px', color: palette.primary }}>{col.label}</p>
              {person(col.items)}
            </div>
          ))}
          {v.submissionDate && (
            <div
              style={{
                minWidth: 0,
                paddingLeft: cells.length > 0 ? 20 : 0,
                borderLeft: cells.length > 0 ? `1px solid ${palette.accent}` : undefined,
              }}
            >
              <div style={options.dateBorder ? { borderTop: `2px solid ${palette.primary}`, paddingTop: 10 } : undefined}>
                <p style={{ ...caps(palette, 11.5, '0.18em'), margin: '0 0 8px', color: palette.primary }}>Date</p>
                <p style={{ margin: 0, fontSize: 16, fontWeight: 600, color: palette.ink }}>{data.submissionDate}</p>
              </div>
            </div>
          )}
        </footer>
      )}
    </div>
  );
};
