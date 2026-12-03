import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { withAlpha } from '../shared/color';
import { DateLine, DocType, PartyList, ProjectTitle, UniName } from './parts';

const SIDE = 64;
const CONTENT_W = PAGE_W - SIDE * 2;
const LABEL_W = 132;
const VALUE_W = CONTENT_W - LABEL_W;

/** A station timetable board: coloured header with a plain clock face, then ruled rows (course, title, from, to, date). */
export const TimetableBoard: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, fonts, logo, data } = p;
  const { showLogo } = layoutBits(v, logo);
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const pt = (angle: number, len: number) => ({ x: 58 + len * Math.sin((angle * Math.PI) / 180), y: 58 - len * Math.cos((angle * Math.PI) / 180) });
  const hour = pt(305, 28);
  const minute = pt(60, 40);
  const second = pt(190, 44);
  const label: React.CSSProperties = {
    margin: 0,
    fontFamily: fonts.heading,
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: palette.muted,
    paddingLeft: 12,
    borderLeft: `5px solid ${palette.accent}`,
    lineHeight: 1.3,
  };

  const rows: { key: string; label: string; node: React.ReactNode }[] = [];
  if (v.courseCode || v.courseTitle) {
    rows.push({
      key: 'course',
      label: 'Course',
      node: (
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          {v.courseCode && (
            <span style={{ fontFamily: fonts.heading, fontSize: 16, fontWeight: 800, background: palette.primary, color: palette.onPrimary, padding: '4px 12px', borderRadius: 4, overflowWrap: 'anywhere', lineHeight: 1.4 }}>{data.courseCode}</span>
          )}
          {v.courseTitle && <span style={{ fontFamily: fonts.body, fontSize: 16, fontWeight: 600, color: palette.ink, lineHeight: 1.4, overflowWrap: 'anywhere', flex: 1, minWidth: 180 }}>{data.courseTitle}</span>}
        </div>
      ),
    });
  }
  if (v.projectTitle) {
    rows.push({ key: 'title', label: 'Title', node: <ProjectTitle p={p} width={VALUE_W - 8} size={34} maxLines={5} maxHeight={200} cw={0.58} lh={1.3} weight={800} color={palette.ink} /> });
  }
  if (by.length > 0) {
    rows.push({ key: 'from', label: 'Submitted by', node: <PartyList items={by} nameSize={18} rowSize={14} nameColor={palette.ink} rowColor={palette.muted} labelColor={palette.ink} gap={3} /> });
  }
  if (to.length > 0) {
    rows.push({ key: 'to', label: 'Submitted to', node: <PartyList items={to} nameSize={18} rowSize={14} nameColor={palette.ink} rowColor={palette.muted} labelColor={palette.ink} gap={3} /> });
  }
  if (v.submissionDate) {
    rows.push({ key: 'date', label: 'Date', node: <DateLine p={p} label="Submission Date" size={20} ruleWidth={460} labelColor={palette.muted} valueColor={palette.ink} family="heading" /> });
  }

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <header style={{ position: 'relative', background: palette.primary, borderBottom: `8px solid ${palette.accent}`, padding: `${SIDE - 8}px ${SIDE}px 30px`, display: 'flex', flexDirection: 'column', gap: 12, flexShrink: 0 }}>
        {showLogo && <Logo logo={logo} visible={v.logo} maxSize={72} />}
        <UniName p={p} width={500} size={31} maxLines={3} cw={0.58} lh={1.3} weight={800} color={palette.onPrimary} style={{ maxWidth: 500 }} />
        <svg aria-hidden="true" width={116} height={116} viewBox="0 0 116 116" style={{ position: 'absolute', right: SIDE, top: SIDE - 8, display: 'block' }}>
          <circle cx={58} cy={58} r={56} fill={palette.paper} stroke={palette.accent} strokeWidth={4} />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            const r1 = i % 3 === 0 ? 40 : 46;
            return <line key={i} x1={58 + Math.sin(a) * r1} y1={58 - Math.cos(a) * r1} x2={58 + Math.sin(a) * 51} y2={58 - Math.cos(a) * 51} stroke={palette.ink} strokeWidth={i % 3 === 0 ? 4 : 2} />;
          })}
          <line x1={58} y1={58} x2={hour.x} y2={hour.y} stroke={palette.ink} strokeWidth={5} strokeLinecap="round" />
          <line x1={58} y1={58} x2={minute.x} y2={minute.y} stroke={palette.ink} strokeWidth={3.5} strokeLinecap="round" />
          <line x1={58} y1={58} x2={second.x} y2={second.y} stroke={palette.secondary} strokeWidth={2} strokeLinecap="round" />
          <circle cx={58} cy={58} r={4} fill={palette.secondary} />
        </svg>
      </header>

      {v.documentType && (
        <div style={{ background: palette.paperAlt, padding: `14px ${SIDE}px`, flexShrink: 0 }}>
          <DocType p={p} size={16} track="0.16em" color={palette.ink} family="heading" weight={700} />
        </div>
      )}

      <div style={{ flex: 1, minHeight: 0, boxSizing: 'border-box', padding: `10px ${SIDE}px 52px`, display: 'flex', flexDirection: 'column' }}>
        {rows.map((r, i) => (
          <div
            key={r.key}
            style={{
              flex: '1 1 auto',
              display: 'grid',
              gridTemplateColumns: `${LABEL_W}px minmax(0, 1fr)`,
              alignItems: 'center',
              columnGap: 0,
              padding: '14px 0',
              borderTop: i === 0 ? undefined : `1.5px solid ${withAlpha(palette.muted, 0.5)}`,
            }}
          >
            <p style={label}>{r.label}</p>
            <div style={{ minWidth: 0 }}>{r.node}</div>
          </div>
        ))}
      </div>
      <div aria-hidden="true" style={{ height: 14, flexShrink: 0, background: `repeating-linear-gradient(90deg, ${palette.primary} 0 28px, ${palette.paper} 28px 40px)` }} />
    </div>
  );
};
