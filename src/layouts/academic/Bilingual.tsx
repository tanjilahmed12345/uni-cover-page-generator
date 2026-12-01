import React from 'react';
import type { LayoutProps } from '../types';
import type { FieldItem } from '../shared/party';
import { Logo } from '../shared/Logo';
import { DotRule } from '../shared/decor';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { textStyle } from '../shared/text';
import { caps } from './common';
import { PAGE_W, logoShows } from '../shared/page';

const PAD_X = 88;
const CONTENT_WIDTH = PAGE_W - PAD_X * 2;
const BENGALI_SERIF = "'Noto Serif Bengali'";
const BENGALI_SANS = "'Hind Siliguri'";

/** Inserts a Bengali family right after the first (Latin) family unless the stack already has one. */
function withBengali(stack: string, bengali: string): string {
  if (/Bengali|Siliguri/.test(stack)) return stack;
  const comma = stack.indexOf(',');
  return comma === -1 ? `${stack}, ${bengali}` : `${stack.slice(0, comma)}, ${bengali}${stack.slice(comma)}`;
}

/**
 * Balanced, Bangla-friendly cover: the university name is set Bangla-first (Noto Serif Bengali), every
 * other text keeps the Latin face with a Bengali fallback, and line heights leave room for Bangla marks.
 */
export const Bilingual: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const showLogo = logoShows(logo, v.logo);
  const hasCourse = v.courseCode || v.courseTitle;
  const hasHeader = showLogo || v.universityName;
  const hasMiddle = v.documentType || v.projectTitle || hasCourse;
  const columns = [
    { label: 'Submitted by', items: by },
    { label: 'Submitted to', items: to },
  ].filter((c) => c.items.length > 0);

  const bodyFont = withBengali(fonts.body, BENGALI_SANS);
  const headingFont = withBengali(fonts.heading, BENGALI_SERIF);
  const titleFonts = { ...fonts, heading: headingFont };
  const nameFonts = { ...fonts, heading: `${BENGALI_SERIF}, ${headingFont}` };

  const person = (items: FieldItem[]) =>
    items.map((item) => (
      <p
        key={item.key}
        style={
          item.isName
            ? { margin: '0 0 3px', fontFamily: headingFont, fontSize: 19, fontWeight: 600, lineHeight: 1.5, color: palette.ink, overflowWrap: 'anywhere' }
            : { margin: 0, fontSize: 14.5, lineHeight: 1.6, color: palette.muted, overflowWrap: 'anywhere' }
        }
      >
        {item.label ? `${item.label}: ` : ''}
        {item.value}
      </p>
    ));

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', fontFamily: bodyFont, textAlign: 'center' }}>
      <div
        aria-hidden="true"
        style={{ position: 'absolute', top: 28, left: 28, right: 28, bottom: 28, boxSizing: 'border-box', border: `4px double ${palette.primary}` }}
      />
      <div
        style={{
          position: 'absolute',
          top: 28,
          left: 28,
          right: 28,
          bottom: 28,
          boxSizing: 'border-box',
          padding: `46px ${PAD_X - 28}px 44px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 24,
        }}
      >
        {hasHeader ? (
          <header style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, minHeight: 0 }}>
            <Logo logo={logo} visible={showLogo} maxSize={92} />
            {v.universityName && (
              <h1
                style={{
                  margin: 0,
                  color: palette.primary,
                  ...textStyle(data.universityName, overrides.universityName, nameFonts, {
                    size: 34,
                    family: 'heading',
                    weight: 700,
                    width: CONTENT_WIDTH - 56,
                    maxLines: 3,
                    maxHeight: 118,
                    lineHeight: 1.45,
                    charWidth: 0.62,
                  }),
                  lineHeight: 1.45,
                  paddingBottom: '0.2em',
                }}
              >
                {data.universityName}
              </h1>
            )}
            <div style={{ width: 220 }}>
              <DotRule color={palette.accent} dotColor={palette.primary} thickness={1.5} dotSize={7} />
            </div>
          </header>
        ) : (
          <span />
        )}

        {hasMiddle && (
          <main style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, minHeight: 0 }}>
            {v.documentType && (
              <p
                style={{
                  ...caps(palette, 14, '0.2em', data.documentType),
                  margin: 0,
                  padding: '8px 24px',
                  lineHeight: 1.5,
                  border: `1px solid ${palette.primary}`,
                  borderRadius: 28,
                  color: palette.primary,
                  overflowWrap: 'anywhere',
                }}
              >
                {data.documentType}
              </p>
            )}
            {v.projectTitle && (
              <h2
                style={{
                  margin: 0,
                  color: palette.ink,
                  ...textStyle(data.projectTitle, overrides.projectTitle, titleFonts, {
                    size: 34,
                    family: 'heading',
                    weight: 600,
                    width: CONTENT_WIDTH - 20,
                    maxLines: 6,
                    maxHeight: 250,
                    charWidth: 0.6,
                    lineHeight: 1.4,
                  }),
                  lineHeight: 1.4,
                  paddingBottom: '0.15em',
                }}
              >
                {data.projectTitle}
              </h2>
            )}
            {hasCourse && (
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: palette.muted, overflowWrap: 'anywhere' }}>
                {v.courseCode && <span style={{ fontWeight: 600, color: palette.ink }}>{data.courseCode}</span>}
                {v.courseCode && v.courseTitle && <span style={{ margin: '0 0.6em' }}>|</span>}
                {v.courseTitle && data.courseTitle}
              </p>
            )}
          </main>
        )}

        <footer style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, minHeight: 0 }}>
          {columns.length > 0 && (
            <div style={{ width: '100%', display: 'grid', gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}>
              {columns.map((col, i) => (
                <div key={col.label} style={{ minWidth: 0, padding: '0 20px', borderLeft: i > 0 ? `1px solid ${palette.accent}` : undefined }}>
                  <p style={{ ...caps(palette, 12, '0.18em'), margin: '0 0 8px', color: palette.primary }}>{col.label}</p>
                  {person(col.items)}
                </div>
              ))}
            </div>
          )}
          {v.submissionDate && (
            <div style={options.dateBorder ? { borderTop: `1px solid ${palette.primary}`, paddingTop: 12, minWidth: 220 } : undefined}>
              <p style={{ margin: 0, fontSize: 16, fontWeight: 600, lineHeight: 1.6, color: palette.ink }}>{data.submissionDate}</p>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
};
