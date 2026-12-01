import React from 'react';
import type { LayoutProps } from '../types';
import { fitFontSize } from '../shared/text';
import { CourseBlock, DateBlock, DocType, Hair, LogoTile, Party, ProjectTitle, UniversityName } from './parts';
import { derive } from './helpers';

const PAD_X = 56;
const CONTENT_W = 794 - PAD_X * 2;

/** Oversized, faint course code as the typographic hero behind a bold title, with crisp details below. */
export const ModernBigNumber: React.FC<LayoutProps> = (p) => {
  const { palette, fonts, data } = p;
  const d = derive(p);
  const colors = { title: palette.primary, name: palette.ink, row: palette.muted, label: palette.ink };
  const codeSize = d.hasCode
    ? fitFontSize(data.courseCode, { maxSize: 150, minSize: 56, width: CONTENT_W + 10, maxLines: 2, charWidth: 0.7, maxHeight: 250, lineHeight: 0.86 })
    : 0;
  const hasDetails = d.hasCourse || d.by.length > 0 || d.to.length > 0;
  const cols = [
    d.hasCourse ? 'course' : null,
    d.by.length > 0 ? 'by' : null,
    d.to.length > 0 ? 'to' : null,
  ].filter(Boolean) as string[];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: `54px ${PAD_X}px 52px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 24,
      }}
    >
      {(d.hasLogo || d.hasUni) && (
        <header style={{ display: 'flex', alignItems: 'center', gap: 20, minHeight: 0 }}>
          <LogoTile p={p} maxSize={72} pad={0} radius={0} style={{ background: 'transparent' }} />
          {d.hasUni && (
            <div style={{ borderLeft: d.hasLogo ? `4px solid ${palette.accent}` : undefined, paddingLeft: d.hasLogo ? 20 : 0, minWidth: 0 }}>
              <UniversityName p={p} color={palette.ink} size={22} width={d.hasLogo ? 560 : CONTENT_W} maxLines={3} charWidth={0.6} />
            </div>
          )}
        </header>
      )}

      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ position: 'relative' }}>
          {d.hasDoc && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
              <div style={{ width: 40, height: 5, background: palette.accent, flexShrink: 0 }} />
              <DocType p={p} color={palette.primary} size={13} />
            </div>
          )}
          {d.hasCode && (
            <div
              aria-hidden="true"
              data-allow-overlap
              data-allow-overflow
              style={{
                fontFamily: fonts.heading,
                fontWeight: 800,
                fontSize: codeSize,
                lineHeight: 0.86,
                letterSpacing: '-0.03em',
                textTransform: 'uppercase',
                color: palette.primary,
                opacity: 0.11,
                marginLeft: -6,
                marginBottom: d.hasTitle ? -Math.round(codeSize * 0.3) : 0,
                overflowWrap: 'anywhere',
                userSelect: 'none',
              }}
            >
              {data.courseCode}
            </div>
          )}
          <div style={{ position: 'relative' }}>
            {d.hasTitle && <ProjectTitle p={p} color={palette.primary} size={46} width={CONTENT_W} maxLines={5} maxHeight={270} charWidth={0.6} />}
          </div>
        </div>
      </div>

      {(hasDetails || d.hasDate) && (
        <footer style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {hasDetails && (
            <div>
              <Hair color={palette.ink} opacity={0.9} thickness={2} />
              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))`, gap: 26, paddingTop: 20 }}>
                {d.hasCourse && (
                  <section style={{ minWidth: 0 }}>
                    <p style={{ margin: '0 0 9px', fontFamily: fonts.body, fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: palette.primary }}>
                      Course
                    </p>
                    <CourseBlock p={p} d={d} codeColor={palette.ink} titleColor={palette.muted} codeSize={19} titleSize={14.5} />
                  </section>
                )}
                <Party fonts={fonts} title="Submitted by" items={d.by} colors={colors} nameSize={17} rowSize={14} />
                <Party fonts={fonts} title="Submitted to" items={d.to} colors={colors} nameSize={17} rowSize={14} />
              </div>
            </div>
          )}
          <DateBlock p={p} d={d} labelColor={palette.primary} valueColor={palette.ink} ruleColor={palette.primary} size={17} />
        </footer>
      )}
    </div>
  );
};
