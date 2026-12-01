import React from 'react';
import type { LayoutProps } from '../types';
import { Field } from '../shared/fields';
import { Hair, Label, LogoTile, ProjectTitle, UniversityName } from './parts';
import { derive } from './helpers';

const PAD = 48;
const GAP = 16;
const COL = (794 - PAD * 2 - GAP * 11) / 12;
/** Width in px of `n` grid columns including the gutters between them. */
const span = (n: number) => COL * n + GAP * (n - 1);

/**
 * Strict 12-column Swiss grid. Labels sit in columns 1-3, values start at column 4. Thin rules run
 * across the full width between rows; hidden fields drop their whole row (and rule).
 */
export const ModernSwiss: React.FC<LayoutProps> = (p) => {
  const { palette, fonts, data } = p;
  const d = derive(p);

  const grid: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(12, minmax(0, 1fr))', columnGap: GAP };
  const partyRow = (label: string, items: typeof d.by) => (
    <div style={{ flexShrink: 0 }}>
      <Hair color={palette.ink} opacity={0.28} />
      <div style={{ ...grid, padding: '16px 0 18px' }}>
        <Label fonts={fonts} color={palette.muted} size={10.5} style={{ gridColumn: '1 / span 3', paddingTop: 3 }}>
          {label}
        </Label>
        <div style={{ gridColumn: '4 / span 7', display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
          {items.map((item) => (
            <Field
              key={item.key}
              label={item.label}
              value={item.value}
              style={
                item.isName
                  ? { fontFamily: fonts.heading, fontSize: 19, fontWeight: 700, lineHeight: 1.25, color: palette.ink, marginBottom: 2 }
                  : { fontSize: 14.5, fontWeight: 500, lineHeight: 1.4, color: palette.muted }
              }
              labelStyle={{ fontWeight: 700, color: palette.ink }}
            />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: `${PAD}px ${PAD}px 46px`, display: 'flex', flexDirection: 'column' }}>
      <div aria-hidden="true" style={{ height: 8, background: palette.primary, flexShrink: 0 }} />
      <div aria-hidden="true" style={{ width: span(3), height: 8, background: palette.accent, marginTop: -8, flexShrink: 0 }} />

      {(d.hasUni || d.hasLogo) && (
        <div style={{ ...grid, padding: '20px 0 24px', flexShrink: 0 }}>
          <Label fonts={fonts} color={palette.muted} size={10.5} style={{ gridColumn: '1 / span 3', paddingTop: 5 }}>
            {d.hasUni ? 'Institution' : ''}
          </Label>
          {d.hasUni && (
            <div style={{ gridColumn: d.hasLogo ? '4 / span 6' : '4 / span 9', minWidth: 0 }}>
              <UniversityName p={p} color={palette.ink} size={21} width={d.hasLogo ? span(6) : span(9)} maxLines={3} charWidth={0.6} />
            </div>
          )}
          {d.hasLogo && (
            <div style={{ gridColumn: '10 / span 3', display: 'flex', justifyContent: 'flex-end' }}>
              <LogoTile p={p} maxSize={84} pad={0} radius={0} style={{ background: 'transparent' }} />
            </div>
          )}
        </div>
      )}

      {d.hasDoc && (
        <div style={{ flexShrink: 0 }}>
          <Hair color={palette.ink} opacity={0.28} />
          <div style={{ ...grid, padding: '16px 0 18px' }}>
            <Label fonts={fonts} color={palette.muted} size={10.5} style={{ gridColumn: '1 / span 3', paddingTop: 3 }}>
              Document
            </Label>
            <p style={{ gridColumn: '4 / span 9', margin: 0, fontSize: 16, fontWeight: 700, lineHeight: 1.3, color: palette.primary, overflowWrap: 'anywhere' }}>
              {data.documentType}
            </p>
          </div>
        </div>
      )}

      {d.hasTitle && (
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          <Hair color={palette.ink} opacity={0.28} />
          <div style={{ ...grid, padding: '20px 0 24px', flex: 1, minHeight: 0, alignContent: 'start' }}>
            <Label fonts={fonts} color={palette.muted} size={10.5} style={{ gridColumn: '1 / span 3', paddingTop: 7 }}>
              Title
            </Label>
            <div style={{ gridColumn: '4 / span 9', minWidth: 0 }}>
              <ProjectTitle p={p} color={palette.ink} size={46} width={span(9)} maxLines={6} maxHeight={320} charWidth={0.6} />
            </div>
          </div>
        </div>
      )}
      {!d.hasTitle && <div style={{ flex: 1 }} />}

      {d.hasCourse && (
        <div style={{ flexShrink: 0 }}>
          <Hair color={palette.ink} opacity={0.28} />
          <div style={{ ...grid, padding: '16px 0 18px' }}>
            <Label fonts={fonts} color={palette.muted} size={10.5} style={{ gridColumn: '1 / span 3', paddingTop: 3 }}>
              Course
            </Label>
            {d.hasCode && (
              <p
                style={{
                  gridColumn: d.hasCourseTitle ? '4 / span 3' : '4 / span 9',
                  margin: 0,
                  fontFamily: fonts.heading,
                  fontSize: 19,
                  fontWeight: 700,
                  lineHeight: 1.25,
                  color: palette.primary,
                  overflowWrap: 'anywhere',
                }}
              >
                {data.courseCode}
              </p>
            )}
            {d.hasCourseTitle && (
              <p
                style={{
                  gridColumn: d.hasCode ? '7 / span 6' : '4 / span 9',
                  margin: 0,
                  fontSize: 15,
                  fontWeight: 500,
                  lineHeight: 1.4,
                  color: palette.ink,
                  overflowWrap: 'anywhere',
                }}
              >
                {data.courseTitle}
              </p>
            )}
          </div>
        </div>
      )}

      {d.by.length > 0 && partyRow('Submitted by', d.by)}
      {d.to.length > 0 && partyRow('Submitted to', d.to)}

      {d.hasDate && (
        <div style={{ flexShrink: 0 }}>
          {p.options.dateBorder && <Hair color={palette.primary} opacity={0.9} thickness={3} />}
          <div style={{ ...grid, padding: p.options.dateBorder ? '16px 0 0' : '4px 0 0' }}>
            <Label fonts={fonts} color={palette.muted} size={10.5} style={{ gridColumn: '1 / span 3', paddingTop: 4 }}>
              Date
            </Label>
            <p style={{ gridColumn: '4 / span 9', margin: 0, fontSize: 17, fontWeight: 700, lineHeight: 1.3, color: palette.ink }}>
              {data.submissionDate}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
