import React from 'react';
import type { LayoutProps } from '../types';
import { DocType, Hair, Label, LogoTile, Party, ProjectTitle, UniversityName } from './parts';
import { derive } from './helpers';
import { withAlpha } from '../shared/color';

const PAD_X = 48;
const CONTENT_W = 794 - PAD_X * 2;

/** Soft rounded cards (project, course, submitted by, submitted to) on a tinted background. */
export const ModernCards: React.FC<LayoutProps> = (p) => {
  const { palette, fonts, data } = p;
  const d = derive(p);
  const card: React.CSSProperties = {
    background: palette.paper,
    borderRadius: 20,
    // html2canvas paints large box-shadows over the box itself, so elevation is a crisp lower edge instead.
    border: `1px solid ${withAlpha(palette.ink, 0.08)}`,
    borderBottom: `4px solid ${withAlpha(palette.ink, 0.12)}`,
    boxSizing: 'border-box',
    minWidth: 0,
  };
  const colors = { title: palette.muted, name: palette.ink, row: palette.muted, label: palette.ink };
  const parties = [
    { key: 'by', title: 'Submitted by', items: d.by },
    { key: 'to', title: 'Submitted to', items: d.to },
  ].filter((c) => c.items.length > 0);
  const hasHeader = d.hasLogo || d.hasUni || d.hasDoc;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        background: palette.paperAlt,
        padding: `46px ${PAD_X}px 44px`,
        display: 'flex',
        flexDirection: 'column',
        gap: 22,
      }}
    >
      {hasHeader && (
        <header style={{ display: 'flex', alignItems: 'center', gap: 22, minHeight: 0 }}>
          <LogoTile p={p} maxSize={80} pad={12} radius={20} style={{ border: `1px solid ${withAlpha(palette.ink, 0.08)}`, borderBottom: `4px solid ${withAlpha(palette.ink, 0.12)}` }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start', minWidth: 0 }}>
            {d.hasUni && <UniversityName p={p} color={palette.primary} size={25} width={d.hasLogo ? 540 : CONTENT_W} maxLines={3} charWidth={0.6} />}
            {d.hasDoc && (
              <div style={{ background: palette.primary, borderRadius: 14, padding: '6px 14px' }}>
                <DocType p={p} color={palette.onPrimary} size={11.5} />
              </div>
            )}
          </div>
        </header>
      )}

      {d.hasTitle && (
        <section
          style={{
            ...card,
            background: palette.primary,
            padding: '34px 40px 40px 50px',
            position: 'relative',
            overflow: 'hidden',
            flex: '1 1 auto',
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <div aria-hidden="true" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: 12, background: palette.accent }} />
          <Label fonts={fonts} color={palette.onPrimary} opacity={0.75}>
            Project
          </Label>
          <ProjectTitle p={p} color={palette.onPrimary} size={42} width={CONTENT_W - 90} maxLines={5} maxHeight={240} charWidth={0.6} />
        </section>
      )}

      {d.hasCourse && (
        <section style={{ ...card, padding: '20px 30px', display: 'flex', alignItems: 'center', gap: 28 }}>
          <div style={{ flexShrink: 0, maxWidth: 300 }}>
            <Label fonts={fonts} color={palette.muted} style={{ marginBottom: 6 }}>
              Course
            </Label>
            {d.hasCode && (
              <p style={{ margin: 0, fontFamily: fonts.heading, fontSize: 28, fontWeight: 800, lineHeight: 1.1, color: palette.primary, overflowWrap: 'anywhere' }}>
                {data.courseCode}
              </p>
            )}
          </div>
          {d.hasCourseTitle && (
            <p
              style={{
                margin: 0,
                flex: 1,
                minWidth: 0,
                fontSize: 17,
                fontWeight: 600,
                lineHeight: 1.35,
                color: palette.ink,
                overflowWrap: 'anywhere',
                borderLeft: d.hasCode ? `4px solid ${palette.accent}` : undefined,
                paddingLeft: d.hasCode ? 24 : 0,
              }}
            >
              {data.courseTitle}
            </p>
          )}
        </section>
      )}

      {parties.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${parties.length}, minmax(0, 1fr))`, gap: 20 }}>
          {parties.map((c) => (
            <section key={c.key} style={{ ...card, padding: '24px 26px 26px' }}>
              <div aria-hidden="true" style={{ width: 28, height: 5, borderRadius: 3, background: palette.accent, marginBottom: 14 }} />
              <Party fonts={fonts} title={c.title} items={c.items} colors={{ ...colors, title: palette.primary }} nameSize={19} rowSize={14.5} />
            </section>
          ))}
        </div>
      )}

      {d.hasDate && (
        <footer style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          {p.options.dateBorder && <Hair color={palette.primary} opacity={0.5} thickness={2} style={{ marginBottom: 16, alignSelf: 'stretch' }} />}
          <div style={{ ...card, borderRadius: 999, padding: '11px 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
            <Label fonts={fonts} color={palette.primary}>
              Submitted
            </Label>
            <span style={{ fontSize: 17, fontWeight: 700, color: palette.ink }}>{data.submissionDate}</span>
          </div>
        </footer>
      )}
    </div>
  );
};
