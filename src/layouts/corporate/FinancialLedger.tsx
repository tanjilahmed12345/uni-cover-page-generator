import React from 'react';
import type { LayoutProps } from '../types';
import type { FieldItem } from '../shared/party';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Art, DocType, ProjectTitle, UniName, partyItems } from './parts';

const LEFT = 140;
const RIGHT = 56;
const W = PAGE_W - LEFT - RIGHT;
const LINES = Array.from({ length: 27 }, (_, i) => 200 + i * 32);

const LABELS: Partial<Record<FieldItem['key'], string>> = {
  submittedByName: 'Name',
  submittedById: 'ID',
  submittedBySection: 'Section',
  submittedBySession: 'Session',
  submittedByProgram: 'Department',
  submittedToName: 'Name',
  submittedToDesignation: 'Designation',
  submittedToDepartment: 'Department',
  submittedToUniversity: 'Institution',
};

/** One ledger line: label, dotted leader, right-aligned value. */
const Line: React.FC<{ p: LayoutProps; label: string; value: string; strong?: boolean; top?: string }> = ({ p, label, value, strong, top }) => {
  const { palette } = p;
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, padding: '7px 2px', borderTop: top, lineHeight: 1.4 }}>
      <span style={{ fontSize: 13.5, color: palette.muted, flexShrink: 0 }}>{label}</span>
      <span aria-hidden="true" style={{ flex: 1, minWidth: 16, borderBottom: `1.5px dotted ${withAlpha(palette.ink, 0.4)}`, alignSelf: 'flex-start', marginTop: 16 }} />
      <span style={{ fontSize: strong ? 16 : 14.5, fontWeight: strong ? 700 : 600, color: palette.ink, textAlign: 'right', maxWidth: '68%', overflowWrap: 'anywhere' }}>{value}</span>
    </div>
  );
};

const Table: React.FC<{ p: LayoutProps; title: string; children: React.ReactNode }> = ({ p, title, children }) => (
  <section style={{ flexShrink: 0 }}>
    <h4 style={{ margin: 0, padding: '7px 12px', background: p.palette.paperAlt, color: p.palette.ink, fontFamily: p.fonts.heading, fontSize: 12.5, fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
      {title}
    </h4>
    <div style={{ padding: '0 12px' }}>{children}</div>
  </section>
);

/** Financial statement header: ledger-ruled page with a double margin line, bar heading, double-underlined title and dotted-leader rows. */
export const FinancialLedger: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo, data } = p;
  const { showLogo } = layoutBits(v, logo);
  const by = partyItems(p, 'by');
  const to = partyItems(p, 'to');
  const hasCourse = v.courseCode || v.courseTitle;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        {LINES.map((y) => (
          <rect key={y} x={0} y={y} width={PAGE_W} height={1} fill={palette.ink} opacity={0.07} />
        ))}
        <rect x={118} y={0} width={1.5} height={PAGE_H} fill={palette.primary} opacity={0.6} />
        <rect x={123} y={0} width={1.5} height={PAGE_H} fill={palette.primary} opacity={0.6} />
      </Art>
      {showLogo && (
        <div style={{ position: 'absolute', left: 48, top: 58 }}>
          <Logo logo={logo} visible={v.logo} maxSize={60} />
        </div>
      )}

      <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', padding: `56px ${RIGHT}px 52px ${LEFT}px`, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <header style={{ display: 'flex', flexDirection: 'column', gap: 14, flexShrink: 0 }}>
          <UniName p={p} width={W} size={26} />
          <DocType p={p} variant="bar" size={13} />
        </header>

        {v.projectTitle && (
          <div style={{ flexShrink: 0, paddingBottom: 14, borderBottom: `6px double ${palette.primary}` }}>
            <ProjectTitle p={p} width={W} size={34} maxLines={5} maxHeight={210} color={palette.ink} />
          </div>
        )}

        {hasCourse && (
          <Table p={p} title="Reference">
            {v.courseCode && <Line p={p} label="Course Code" value={data.courseCode} strong />}
            {v.courseTitle && <Line p={p} label="Course Title" value={data.courseTitle} top={v.courseCode ? `1px solid ${withAlpha(palette.ink, 0.12)}` : undefined} />}
          </Table>
        )}

        {by.length > 0 && (
          <Table p={p} title="Submitted By">
            {by.map((it, i) => (
              <Line key={it.key} p={p} label={LABELS[it.key] ?? ''} value={it.value} strong={it.isName} top={i > 0 ? `1px solid ${withAlpha(palette.ink, 0.12)}` : undefined} />
            ))}
          </Table>
        )}

        {to.length > 0 && (
          <Table p={p} title="Submitted To">
            {to.map((it, i) => (
              <Line key={it.key} p={p} label={LABELS[it.key] ?? ''} value={it.value.replace(/,$/, '')} strong={it.isName} top={i > 0 ? `1px solid ${withAlpha(palette.ink, 0.12)}` : undefined} />
            ))}
          </Table>
        )}

        {v.submissionDate && (
          <div style={{ marginTop: 'auto', flexShrink: 0, padding: '0 12px 12px', borderBottom: `6px double ${palette.primary}`, ...(p.options.dateBorder ? { borderTop: `2px solid ${palette.accent}`, paddingTop: 10 } : {}) }}>
            <Line p={p} label="Date of Submission" value={data.submissionDate} strong />
          </div>
        )}
      </div>
    </div>
  );
};
