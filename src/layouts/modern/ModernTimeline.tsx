import React from 'react';
import type { LayoutProps } from '../types';
import { Field } from '../shared/fields';
import { DocType, Hair, Label, LogoTile, ProjectTitle, UniversityName } from './parts';
import { derive } from './helpers';

const PAD_X = 56;
const RAIL_W = 36;
const CONTENT_W = 794 - PAD_X * 2 - RAIL_W;

/** Details as a vertical stepper: course, project, submitted by, submitted to, date, joined by an accent line. */
export const ModernTimeline: React.FC<LayoutProps> = (p) => {
  const { palette, fonts, data } = p;
  const d = derive(p);

  const byName = d.by.find((i) => i.isName);
  const byRest = d.by.filter((i) => !i.isName);
  const toName = d.to.find((i) => i.isName);
  const toRest = d.to.filter((i) => !i.isName);
  const nameStyle: React.CSSProperties = { fontFamily: fonts.heading, fontSize: 20, fontWeight: 700, lineHeight: 1.25, color: palette.ink };

  const steps: { key: string; label: string; body: React.ReactNode }[] = [];
  if (d.hasCourse) {
    steps.push({
      key: 'course',
      label: 'Course',
      body: (
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 18, rowGap: 2 }}>
          {d.hasCode && <span style={{ fontFamily: fonts.heading, fontSize: 22, fontWeight: 700, color: palette.primary, overflowWrap: 'anywhere' }}>{data.courseCode}</span>}
          {d.hasCourseTitle && <span style={{ fontSize: 17, fontWeight: 500, color: palette.ink, overflowWrap: 'anywhere' }}>{data.courseTitle}</span>}
        </div>
      ),
    });
  }
  if (d.hasTitle) {
    steps.push({
      key: 'project',
      label: 'Project',
      body: <ProjectTitle p={p} color={palette.primary} size={42} width={CONTENT_W} maxLines={5} maxHeight={230} charWidth={0.6} />,
    });
  }
  if (d.by.length > 0) {
    steps.push({
      key: 'by',
      label: 'Submitted by',
      body: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {byName && <Field value={byName.value} style={nameStyle} />}
          {byRest.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', columnGap: 22, rowGap: 3 }}>
              {byRest.map((i) => (
                <Field key={i.key} label={i.label} value={i.value} style={{ fontSize: 14.5, fontWeight: 500, color: palette.muted }} labelStyle={{ fontWeight: 700, color: palette.ink }} />
              ))}
            </div>
          )}
        </div>
      ),
    });
  }
  if (d.to.length > 0) {
    steps.push({
      key: 'to',
      label: 'Submitted to',
      body: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {toName && <Field value={toName.value} style={nameStyle} />}
          {toRest.length > 0 && (
            <p style={{ margin: 0, fontSize: 14.5, fontWeight: 500, lineHeight: 1.45, color: palette.muted, overflowWrap: 'anywhere' }}>
              {toRest.map((i) => `${i.value}${i.suffix ?? ''}`).join(' ')}
            </p>
          )}
        </div>
      ),
    });
  }
  if (d.hasDate) {
    steps.push({
      key: 'date',
      label: 'Submission date',
      body: (
        <div>
          {p.options.dateBorder && <Hair color={palette.primary} opacity={0.5} thickness={2} style={{ marginBottom: 12 }} />}
          <p style={{ margin: 0, fontSize: 19, fontWeight: 700, color: palette.ink }}>{data.submissionDate}</p>
        </div>
      ),
    });
  }

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: `52px ${PAD_X}px 48px`, display: 'flex', flexDirection: 'column', gap: 30 }}>
      {(d.hasLogo || d.hasUni || d.hasDoc) && (
        <header style={{ display: 'flex', alignItems: 'center', gap: 22, flexShrink: 0 }}>
          <LogoTile p={p} maxSize={76} pad={0} radius={0} style={{ background: 'transparent' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
            {d.hasUni && <UniversityName p={p} color={palette.ink} size={23} width={d.hasLogo ? CONTENT_W + RAIL_W - 98 : CONTENT_W + RAIL_W} maxLines={3} charWidth={0.6} />}
            {d.hasDoc && <DocType p={p} color={palette.primary} size={12.5} />}
          </div>
        </header>
      )}

      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <div key={step.key} style={{ display: 'flex', gap: 0 }}>
              <div style={{ width: RAIL_W, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <div
                  aria-hidden="true"
                  style={{
                    width: 20,
                    height: 20,
                    boxSizing: 'border-box',
                    borderRadius: '50%',
                    background: palette.primary,
                    border: `5px solid ${palette.accent}`,
                    marginTop: 1,
                    flexShrink: 0,
                  }}
                />
                {!last && <div aria-hidden="true" style={{ width: 4, marginLeft: 8, flex: 1, background: palette.accent, borderRadius: 2 }} />}
              </div>
              <div style={{ flex: 1, minWidth: 0, paddingBottom: last ? 0 : 34 }}>
                <Label fonts={fonts} color={palette.muted} size={11} style={{ marginBottom: 7, paddingTop: 3 }}>
                  {step.label}
                </Label>
                {step.body}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
