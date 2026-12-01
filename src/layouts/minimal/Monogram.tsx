import React from 'react';
import type { LayoutProps } from '../types';
import type { FieldItem } from '../shared/party';
import { Logo } from '../shared/Logo';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { textStyle, trackingFor } from '../shared/text';
import { caps, itemText, monogramOf } from './common';
import { PAGE_W, logoShows } from '../shared/page';

const PAD_X = 80;
const CONTENT_WIDTH = PAGE_W - PAD_X * 2;
const DISC = 212;

/** Size of the initials so 1-5 letters always sit comfortably inside the disc. */
const initialsSize = (n: number) => (n <= 2 ? 88 : n === 3 ? 72 : n === 4 ? 58 : 48);

/** A large monogram disc (or the logo in a ring) anchors a centred, calm cover. */
export const Monogram: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const hasCourse = v.courseCode || v.courseTitle;
  const showLogo = logoShows(logo, v.logo);
  // The monogram is derived from the university name, so it follows that field's visibility.
  const initials = v.universityName ? monogramOf(data.universityName) : '';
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
            ? { margin: '0 0 3px', fontSize: 19, fontWeight: 600, color: palette.ink, overflowWrap: 'anywhere' }
            : { margin: 0, fontSize: 14, lineHeight: 1.5, color: palette.muted, overflowWrap: 'anywhere' }
        }
      >
        {item.isName ? item.value : itemText(item)}
      </p>
    ));

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: `64px ${PAD_X}px 60px`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, minHeight: 0, width: '100%' }}>
        {showLogo ? (
          <div
            style={{
              width: DISC,
              height: DISC,
              boxSizing: 'border-box',
              borderRadius: '50%',
              border: `2px solid ${palette.primary}`,
              background: palette.paperAlt,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Logo logo={logo} visible={v.logo} maxSize={132} />
          </div>
        ) : (
          initials !== '' && (
            <div
              style={{
                position: 'relative',
                width: DISC,
                height: DISC,
                borderRadius: '50%',
                background: palette.primary,
                color: palette.onPrimary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <div
                aria-hidden="true"
                style={{ position: 'absolute', top: 10, left: 10, right: 10, bottom: 10, borderRadius: '50%', border: `1px solid ${palette.onPrimary}`, opacity: 0.55 }}
              />
              <span
                aria-hidden="true"
                style={{
                  fontFamily: fonts.heading,
                  fontSize: initialsSize(Array.from(initials).length),
                  fontWeight: 400,
                  ...trackingFor(initials, '0.02em'),
                  lineHeight: 1,
                  paddingLeft: '0.02em',
                }}
              >
                {initials}
              </span>
            </div>
          )
        )}
        {v.universityName && (
          <h1
            style={{
              margin: 0,
              color: palette.primary,
              ...trackingFor(data.universityName, '0.01em'),
              ...textStyle(data.universityName, overrides.universityName, fonts, {
                size: 30,
                family: 'heading',
                weight: 400,
                width: CONTENT_WIDTH,
                maxLines: 3,
                charWidth: 0.52,
              }),
            }}
          >
            {data.universityName}
          </h1>
        )}
      </header>

      <main
        style={{
          flex: 1,
          minHeight: 0,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 22,
        }}
      >
        {v.documentType && (
          <p style={{ ...caps(palette, 12.5, '0.26em', data.documentType), margin: 0, color: palette.primary, overflowWrap: 'anywhere' }}>{data.documentType}</p>
        )}
        {v.projectTitle && (
          <h2
            style={{
              margin: 0,
              color: palette.ink,
              ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                size: 38,
                family: 'heading',
                weight: 400,
                width: CONTENT_WIDTH,
                maxLines: 6,
                maxHeight: 330,
                charWidth: 0.5,
              }),
            }}
          >
            {data.projectTitle}
          </h2>
        )}
        {hasCourse && (
          <p style={{ margin: 0, fontSize: 15, color: palette.muted, overflowWrap: 'anywhere' }}>
            {v.courseCode && <span style={{ fontWeight: 600, color: palette.ink }}>{data.courseCode}</span>}
            {v.courseCode && v.courseTitle && <span style={{ margin: '0 0.7em' }}>·</span>}
            {v.courseTitle && data.courseTitle}
          </p>
        )}
      </main>

      <footer style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 24, minHeight: 0, textAlign: 'left' }}>
        {columns.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
              columnGap: 48,
              borderTop: `1px solid ${palette.accent}`,
              paddingTop: 22,
            }}
          >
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
      </footer>
    </div>
  );
};
