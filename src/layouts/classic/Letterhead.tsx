import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import type { FieldItem } from '../shared/party';
import { DateLine, DocType, PartyLines, ProjectTitle, UniName } from './parts';
import { courseRows, filled, labelStyle, partyBy, partyTo } from './helpers';
import { logoShown } from '../shared/page';
import { bengaliSafe } from '../shared/text';

const SIDE = 64;
const WIDTH = 794 - SIDE * 2;
const LOGO = 96;

/** Letterhead: logo and name strip with a bottom border, a letter-like body, signature-line parties. */
export const Letterhead: React.FC<LayoutProps> = (p) => {
  const { data, visibility: v, palette, fonts, logo } = p;
  const course = courseRows(p);
  const showLogo = logoShown(p);
  const hasDept = v.submittedToDepartment && filled(data.submittedTo.department);
  const showStrip = v.universityName || showLogo || hasDept;
  const hasTitle = v.projectTitle && filled(data.projectTitle);

  // The recipient's department moves into the letterhead; keep the remaining rows' punctuation tidy.
  const toRows: FieldItem[] = partyTo(p)
    .filter((i) => i.key !== 'submittedToDepartment')
    .map((i, idx, all) => (idx === all.length - 1 ? { ...i, suffix: undefined } : i));
  const parties = [
    { title: 'Submitted by', items: partyBy(p) },
    { title: 'Submitted to', items: toRows },
  ].filter((x) => x.items.length > 0);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: `54px ${SIDE}px 56px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {showStrip ? (
        <div>
          <header style={{ borderBottom: `3px solid ${palette.primary}`, paddingBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
              <Logo logo={logo} visible={v.logo} maxSize={LOGO} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0, flex: 1 }}>
                <UniName
                  p={p}
                  size={30}
                  width={showLogo ? WIDTH - LOGO - 22 : WIDTH}
                  charWidth={0.6}
                  style={{ letterSpacing: '0.01em' }}
                />
                {hasDept && (
                  <p style={{ ...bengaliSafe(data.submittedTo.department, labelStyle(p, 14, palette.secondary)), margin: 0, overflowWrap: 'anywhere', fontWeight: 600 }}>
                    {data.submittedTo.department.replace(/,\s*$/, '')}
                  </p>
                )}
              </div>
            </div>
          </header>
          <div aria-hidden="true" style={{ marginTop: 4, borderTop: `1px solid ${palette.accent}` }} />
        </div>
      ) : (
        <div />
      )}

      <main style={{ display: 'flex', flexDirection: 'column', gap: 24, minHeight: 0, flex: 1, justifyContent: 'center', paddingBottom: 30 }}>
          <DocType
            p={p}
            size={16}
            width={WIDTH}
            family="body"
            charWidth={0.85}
            style={{ textTransform: 'uppercase', letterSpacing: '0.22em', fontWeight: 600, color: palette.secondary }}
          />
          {hasTitle && <div aria-hidden="true" style={{ width: 56, height: 4, background: palette.accent }} />}
          <ProjectTitle p={p} size={40} width={WIDTH} maxLines={5} maxHeight={270} charWidth={0.56} style={{ lineHeight: 1.3 }} />
          {course.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: '130px minmax(0, 1fr)', rowGap: 8, columnGap: 14, alignItems: 'baseline', marginTop: 8 }}>
              {course.map((row) => (
                <React.Fragment key={row.key}>
                  <span style={labelStyle(p, 12.5, palette.primary)}>{row.label}</span>
                  <span style={{ fontFamily: fonts.body, fontSize: 19, color: palette.ink, lineHeight: 1.3, overflowWrap: 'anywhere' }}>{row.value}</span>
                </React.Fragment>
              ))}
            </div>
          )}
      </main>

      <footer style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
        {parties.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${parties.length}, minmax(0, 1fr))`, columnGap: 56 }}>
            {parties.map((x) => (
              <div key={x.title} style={{ minWidth: 0 }}>
                <div style={{ height: 40 }} />
                <div aria-hidden="true" style={{ borderTop: `1.5px solid ${palette.ink}` }} />
                <div style={{ paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span style={labelStyle(p, 11.5, palette.primary)}>{x.title}</span>
                  <PartyLines p={p} items={x.items} nameSize={19} rowSize={15.5} gap={2} />
                </div>
              </div>
            ))}
          </div>
        )}
        <DateLine p={p} align="left" size={17} width={320} />
      </footer>
    </div>
  );
};
