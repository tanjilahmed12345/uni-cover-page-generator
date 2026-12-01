import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { DateLine, DocType, PartyLines, ProjectTitle, UniName } from './parts';
import { filled, labelStyle, partyBy, partyTo } from './helpers';
import { PAGE_W } from '../shared/page';

const SIDE = 76;
const WIDTH = PAGE_W - SIDE * 2;

/** Thesis title page: title in the upper third, submission statement, logo mid-page, names at the foot. */
export const Thesis: React.FC<LayoutProps> = (p) => {
  const { data, visibility: v, palette, fonts, logo } = p;
  const hasTitle = v.projectTitle && filled(data.projectTitle);
  const hasDoc = v.documentType && filled(data.documentType);
  const hasCode = v.courseCode && filled(data.courseCode);
  const hasCourseTitle = v.courseTitle && filled(data.courseTitle);
  const hasCourse = hasCode || hasCourseTitle;
  const hasStatement = hasDoc || hasCourse;
  const parties = [
    { title: 'Submitted by', items: partyBy(p), align: 'left' as const },
    { title: 'Submitted to', items: partyTo(p), align: 'left' as const },
  ].filter((x) => x.items.length > 0);
  const stmt: React.CSSProperties = { margin: 0, fontFamily: fonts.body, color: palette.muted, fontStyle: 'italic', fontSize: 19, lineHeight: 1.4 };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: `96px ${SIDE}px 62px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        textAlign: 'center',
        alignItems: 'center',
      }}
    >
      <section style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30, width: '100%' }}>
        {hasTitle && (
          <>
            <ProjectTitle p={p} size={40} width={WIDTH - 40} maxLines={5} maxHeight={240} charWidth={0.56} style={{ lineHeight: 1.3 }} />
            <div aria-hidden="true" style={{ width: 150, borderTop: `3px solid ${palette.primary}`, paddingTop: 3 }}>
              <div style={{ borderTop: `1px solid ${palette.primary}` }} />
            </div>
          </>
        )}
        {hasStatement && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, width: WIDTH }}>
            <DocType
              p={p}
              size={23}
              width={WIDTH - 60}
              charWidth={0.82}
              style={{ fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', lineHeight: 1.3, marginBottom: 4 }}
            />
            <p style={stmt}>
              {hasDoc ? 'submitted' : 'Submitted'} in partial fulfilment of the requirements{hasCourse ? ' of the course' : ''}
            </p>
            {hasCourse && (
              <p style={{ margin: 0, fontFamily: fonts.body, fontSize: 21, lineHeight: 1.35, color: palette.ink, overflowWrap: 'anywhere' }}>
                {hasCode && <span style={{ fontWeight: 700, color: palette.primary }}>{data.courseCode}</span>}
                {hasCode && hasCourseTitle && <span style={{ color: palette.muted }}>{'  —  '}</span>}
                {hasCourseTitle && <span>{data.courseTitle}</span>}
              </p>
            )}
          </div>
        )}
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%' }}>
        <Logo logo={logo} visible={v.logo} maxSize={132} />
        <UniName
          p={p}
          size={25}
          width={WIDTH - 60}
          charWidth={0.78}
          style={{ textTransform: 'uppercase', letterSpacing: '0.12em', lineHeight: 1.3, fontWeight: 600 }}
        />
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%' }}>
        {parties.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${parties.length}, minmax(0, 1fr))`, columnGap: 44, textAlign: 'left' }}>
            {parties.map((x) => (
              <div key={x.title} style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
                <span style={{ ...labelStyle(p, 12, palette.primary), paddingBottom: 7, borderBottom: `1px solid ${palette.primary}` }}>{x.title}</span>
                <PartyLines p={p} items={x.items} align={x.align} nameSize={19} rowSize={16} gap={2} />
              </div>
            ))}
          </div>
        )}
        <DateLine p={p} size={17} style={{ alignSelf: 'center', minWidth: 300 }} />
      </section>
    </div>
  );
};
