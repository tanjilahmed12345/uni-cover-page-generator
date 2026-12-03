import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import type { FieldItem } from '../shared/party';
import { DocType, Title, Uni } from './parts';

const M = 64;
const W = PAGE_W - M * 2;
const NUM_W = 58;

const LABELS: Record<string, string> = {
  submittedByName: 'Name',
  submittedById: 'ID',
  submittedBySection: 'Section',
  submittedBySession: 'Session',
  submittedByProgram: 'Department',
  submittedToName: 'Name',
  submittedToDesignation: 'Designation',
  submittedToDepartment: 'Department',
  submittedToUniversity: 'University',
};

interface Section {
  no: string;
  head: string;
  rows: { label: string; value: string }[];
}

/** A table-of-contents cover: numbered sections whose entries run to their values along dotted leaders. */
export const Contents: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, data, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const dots = mix(palette.paper, palette.muted, 0.6);
  const toRows = (items: FieldItem[]) => items.map((i) => ({ label: LABELS[i.key] ?? i.label ?? '', value: i.value }));

  const raw: Omit<Section, 'no'>[] = [];
  const course: { label: string; value: string }[] = [];
  if (v.courseCode && data.courseCode.trim()) course.push({ label: 'Course Code', value: data.courseCode });
  if (v.courseTitle && data.courseTitle.trim()) course.push({ label: 'Course Title', value: data.courseTitle });
  if (course.length) raw.push({ head: 'Course', rows: course });
  const by = buildSubmittedBy(data, v);
  if (by.length) raw.push({ head: 'Submitted By', rows: toRows(by) });
  const to = buildSubmittedTo(data, v);
  if (to.length) raw.push({ head: 'Submitted To', rows: toRows(to) });
  const sections: Section[] = raw.map((s, i) => ({ ...s, no: `0${i + 1}` }));

  const Leader: React.FC<{ label: string; value: string; size?: number; strong?: boolean }> = ({ label, value, size = 15, strong }) => (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, fontSize: size, lineHeight: 1.4 }}>
      <span style={{ flexShrink: 0, color: palette.muted }}>{label}</span>
      <span aria-hidden="true" style={{ flex: 1, minWidth: 18, borderBottom: `2px dotted ${dots}`, transform: 'translateY(-4px)' }} />
      <span style={{ maxWidth: '64%', textAlign: 'right', overflowWrap: 'anywhere', color: strong ? palette.primary : palette.ink, fontWeight: 700 }}>{value}</span>
    </div>
  );

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: `56px ${M}px 56px`, display: 'flex', flexDirection: 'column', gap: 24 }}>
      {(v.universityName || showLogo) && (
        <header style={{ flexShrink: 0, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24 }}>
          <Uni p={p} width={W - (showLogo ? 130 : 0)} size={26} weight={700} maxLines={2} color={palette.ink} />
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={80} />}
        </header>
      )}

      <div style={{ flexShrink: 0, borderTop: `6px solid ${palette.primary}`, paddingTop: 16 }}>
        <DocType p={p} size={44} weight={700} family="heading" track="0" maxWidth="100%" style={{ lineHeight: 1.1, textTransform: 'none', letterSpacing: 'normal' }} />
      </div>

      {v.projectTitle && (
        <div style={{ flexShrink: 0, display: 'flex', gap: 0, alignItems: 'flex-start', borderBottom: `1px solid ${dots}`, paddingBottom: 22 }}>
          <span style={{ width: NUM_W, flexShrink: 0, fontFamily: p.fonts.heading, fontSize: 18, fontWeight: 700, color: palette.accent, paddingTop: 6 }}>00</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Title p={p} width={W - NUM_W - 6} size={34} weight={600} maxLines={5} maxHeight={230} lineHeight={1.18} color={palette.primary} />
          </div>
        </div>
      )}

      <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly', gap: 18 }}>
        {sections.map((s) => (
          <section key={s.no} style={{ display: 'flex', alignItems: 'flex-start' }}>
            <span style={{ width: NUM_W, flexShrink: 0, fontFamily: p.fonts.heading, fontSize: 18, fontWeight: 700, color: palette.accent, paddingTop: 1 }}>{s.no}</span>
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <h4 style={{ margin: '0 0 4px', fontSize: 12, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: palette.primary }}>{s.head}</h4>
              {s.rows.map((r, i) => (
                <Leader key={`${r.label}${i}`} label={r.label} value={r.value} />
              ))}
            </div>
          </section>
        ))}
      </main>

      {v.submissionDate && (
        <footer style={{ flexShrink: 0, borderTop: `3px double ${palette.ink}`, paddingTop: 14, ...(p.options.dateBorder ? { borderTop: `4px solid ${palette.primary}` } : {}) }}>
          <Leader label="Submission Date" value={data.submissionDate} size={17} strong />
        </footer>
      )}
    </div>
  );
};
