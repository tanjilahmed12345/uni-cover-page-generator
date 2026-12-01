import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { textStyle, trackingFor } from '../shared/text';
import { caps, formatMonthYear, headingRoom } from './common';
import { PAGE_W, logoShows } from '../shared/page';

const PAD_X = 84;
const CONTENT_WIDTH = PAGE_W - PAD_X * 2;

/** Formal thesis / project title page in strict centred typography (IEEE-style hierarchy). */
export const ThesisTitlePage: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const byName = by.find((i) => i.isName);
  const byRest = by.filter((i) => !i.isName);
  const supervisor = to.filter((i) => i.key === 'submittedToName' || i.key === 'submittedToDesignation');
  // The university under "Supervised by" often repeats the university name at the foot; show it once.
  const sameUniversity =
    v.universityName && data.submittedTo.university.trim().toLowerCase() === data.universityName.trim().toLowerCase();
  const affiliation = to.filter((i) => i.key === 'submittedToDepartment' || (i.key === 'submittedToUniversity' && !sameUniversity));
  const showLogo = logoShows(logo, v.logo);
  const hasCourse = v.courseCode || v.courseTitle;
  const hasTop = v.documentType || hasCourse || v.projectTitle || by.length > 0;
  const hasFoot = showLogo || v.universityName || affiliation.length > 0 || v.submissionDate;
  const monthYear = formatMonthYear(data.submissionDate);
  const text = (size: number, extra?: React.CSSProperties): React.CSSProperties => ({ margin: 0, fontSize: size, color: palette.ink, overflowWrap: 'anywhere', ...extra });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: `70px ${PAD_X}px 60px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        textAlign: 'center',
        gap: 24,
      }}
    >
      {hasTop ? (
        <header style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: 0 }}>
          {v.documentType && <p style={{ ...caps(palette, 14, '0.28em', data.documentType), margin: 0, color: palette.primary, overflowWrap: 'anywhere' }}>{data.documentType}</p>}
          {hasCourse && (
            <p style={text(15, { marginTop: 8, color: palette.muted })}>
              {v.courseCode && data.courseCode}
              {v.courseCode && v.courseTitle && ' – '}
              {v.courseTitle && data.courseTitle}
            </p>
          )}
          {(v.documentType || hasCourse) && v.projectTitle && (
            <div aria-hidden="true" style={{ width: 96, borderTop: `3px double ${palette.primary}`, margin: '26px 0 28px' }} />
          )}
          {v.projectTitle && (
            <h2
              style={{
                margin: 0,
                color: palette.primary,
                ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                  size: 36,
                  family: 'heading',
                  weight: 600,
                  width: CONTENT_WIDTH,
                  maxLines: 6,
                  maxHeight: 250,
                  charWidth: 0.58,
                }),
                ...headingRoom,
              }}
            >
              {data.projectTitle}
            </h2>
          )}
          {by.length > 0 && (
            <div style={{ marginTop: v.projectTitle ? 30 : 0 }}>
              <p style={text(16, { fontStyle: 'italic', color: palette.muted })}>by</p>
              {byName && <p style={text(23, { marginTop: 6, fontFamily: fonts.heading, fontWeight: 600 })}>{byName.value}</p>}
              {byRest.length > 0 && (
                <div style={{ marginTop: 6 }}>
                  {byRest.map((item) => (
                    <p key={item.key} style={text(15, { lineHeight: 1.55, color: palette.muted })}>
                      {item.label}: {item.value}
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}
        </header>
      ) : (
        <span />
      )}

      {supervisor.length > 0 && (
        <section style={{ minHeight: 0 }}>
          <p style={text(16, { fontStyle: 'italic', color: palette.muted })}>Supervised by</p>
          {supervisor.map((item) => (
            <p
              key={item.key}
              style={item.isName ? text(20, { marginTop: 6, fontFamily: fonts.heading, fontWeight: 600 }) : text(15, { marginTop: 2, color: palette.muted })}
            >
              {item.value}
            </p>
          ))}
        </section>
      )}

      {hasFoot && (
        <footer style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, minHeight: 0 }}>
          <Logo logo={logo} visible={showLogo} maxSize={96} />
          {v.universityName && (
            <h1
              style={{
                margin: 0,
                color: palette.primary,
                ...trackingFor(data.universityName, '0.1em', true),
                ...textStyle(data.universityName, overrides.universityName, fonts, {
                  size: 21,
                  family: 'heading',
                  weight: 600,
                  width: CONTENT_WIDTH,
                  maxLines: 3,
                  charWidth: 0.78,
                }),
                ...headingRoom,
              }}
            >
              {data.universityName}
            </h1>
          )}
          {affiliation.length > 0 && (
            <div>
              {affiliation.map((item) => (
                <p key={item.key} style={text(16, { lineHeight: 1.5 })}>
                  {item.value}
                </p>
              ))}
            </div>
          )}
          {v.submissionDate && (
            <div style={options.dateBorder ? { borderTop: `1px solid ${palette.primary}`, paddingTop: 12, minWidth: 200 } : undefined}>
              <p style={text(16, { fontWeight: 600 })}>{monthYear}</p>
              {/* The exact date stays visible (small) so no information typed by the user is lost. */}
              {monthYear !== data.submissionDate.trim() && <p style={text(13, { marginTop: 2, color: palette.muted })}>{data.submissionDate}</p>}
            </div>
          )}
        </footer>
      )}
    </div>
  );
};
