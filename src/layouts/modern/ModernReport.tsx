import React from 'react';
import type { LayoutProps } from '../types';
import type { FieldItem } from '../shared/party';
import { Hair, Label, LogoTile, ProjectTitle, UniversityName, DocType } from './parts';
import { derive } from './helpers';

const PAD_X = 56;
const CONTENT_W = 794 - PAD_X * 2;
const LABEL_W = 170;

const TO_LABELS: Partial<Record<FieldItem['key'], string>> = {
  submittedToName: 'Submitted to',
  submittedToDesignation: 'Designation',
  submittedToDepartment: 'Department',
  submittedToUniversity: 'University',
};

/** Corporate report cover: accent bar, logo top right, big left-aligned title, striped info table, footer with university and date. */
export const ModernReport: React.FC<LayoutProps> = (p) => {
  const { palette, fonts, data } = p;
  const d = derive(p);

  const rows: { key: string; label: string; value: string; strong?: boolean }[] = [];
  if (d.hasCode) rows.push({ key: 'code', label: 'Course code', value: data.courseCode, strong: true });
  if (d.hasCourseTitle) rows.push({ key: 'ctitle', label: 'Course title', value: data.courseTitle });
  d.by.forEach((i) =>
    rows.push({ key: i.key, label: i.isName ? 'Submitted by' : i.label === 'Dept' ? 'Department' : (i.label ?? ''), value: i.value, strong: i.isName }),
  );
  d.to.forEach((i) => rows.push({ key: i.key, label: TO_LABELS[i.key] ?? '', value: i.value, strong: i.isName }));

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', position: 'relative', display: 'flex', flexDirection: 'column' }}>
      <div aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, width: 190, height: 10, background: palette.accent }} />
      <div aria-hidden="true" style={{ position: 'absolute', top: 0, left: 190, width: 56, height: 10, background: palette.primary }} />

      <div style={{ flex: 1, minHeight: 0, padding: `52px ${PAD_X}px 0`, display: 'flex', flexDirection: 'column', gap: 26 }}>
        <header style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24, minHeight: 78, flexShrink: 0 }}>
          <div style={{ paddingTop: 16, minWidth: 0, maxWidth: 520 }}>{d.hasDoc && <DocType p={p} color={palette.primary} size={13} />}</div>
          <LogoTile p={p} maxSize={84} pad={0} radius={0} style={{ background: 'transparent' }} />
        </header>

        {d.hasTitle && (
          <div style={{ flexShrink: 0 }}>
            <ProjectTitle p={p} color={palette.ink} size={52} width={CONTENT_W} maxLines={5} maxHeight={250} charWidth={0.62} tracking="-0.02em" />
            <div style={{ width: 72, height: 6, background: palette.accent, marginTop: 24 }} />
          </div>
        )}

        <div style={{ flex: 1 }} />

        {rows.length > 0 && (
          <div style={{ borderTop: `3px solid ${palette.primary}`, flexShrink: 0 }}>
            {rows.map((row, i) => (
              <div
                key={row.key}
                style={{
                  display: 'flex',
                  gap: 20,
                  padding: '8px 16px',
                  background: i % 2 === 0 ? palette.paperAlt : 'transparent',
                  alignItems: 'baseline',
                }}
              >
                <Label fonts={fonts} color={palette.muted} size={10.5} tracking="0.12em" style={{ width: LABEL_W, flexShrink: 0 }}>
                  {row.label}
                </Label>
                <p
                  style={{
                    margin: 0,
                    flex: 1,
                    minWidth: 0,
                    fontSize: row.strong ? 16 : 15,
                    fontWeight: row.strong ? 700 : 500,
                    lineHeight: 1.35,
                    color: palette.ink,
                    overflowWrap: 'anywhere',
                  }}
                >
                  {row.value}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {(d.hasUni || d.hasDate) && (
        <footer style={{ boxSizing: 'border-box', padding: `22px ${PAD_X}px 40px`, flexShrink: 0 }}>
          {p.options.dateBorder ? <Hair color={palette.primary} opacity={0.9} thickness={2} style={{ marginBottom: 18 }} /> : <div style={{ height: 3, marginBottom: 18 }} />}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 28 }}>
            {d.hasUni ? (
              <UniversityName p={p} color={palette.primary} size={19} width={d.hasDate ? 470 : CONTENT_W} maxLines={2} charWidth={0.6} style={{ maxWidth: d.hasDate ? 470 : undefined }} />
            ) : (
              <div />
            )}
            {d.hasDate && (
              <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: palette.ink, textAlign: 'right', flexShrink: 0 }}>{data.submissionDate}</p>
            )}
          </div>
        </footer>
      )}
    </div>
  );
};
