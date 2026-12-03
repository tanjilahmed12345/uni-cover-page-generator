import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { withAlpha } from '../shared/color';
import { Course, DateLine, DocType, PartyList, ProjectTitle, UniName } from './parts';

const SIDE = 64;
const CONTENT_W = PAGE_W - SIDE * 2;
const LABEL_W = 88;
const VALUE_W = CONTENT_W - LABEL_W;

/** A typed memo: ribbon rules, a rotated stamp for the document type and RE / FROM / TO / DATE rows. */
export const TypewriterStamp: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, fonts, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const by = buildSubmittedBy(p.data, v);
  const to = buildSubmittedTo(p.data, v);
  const dash = `1.5px dashed ${withAlpha(palette.muted, 0.55)}`;
  const label: React.CSSProperties = { margin: 0, fontFamily: fonts.heading, fontSize: 14, fontWeight: 700, color: palette.muted, lineHeight: 1.7, paddingTop: 3 };

  const rows: { key: string; label: string; node: React.ReactNode }[] = [];
  if (v.projectTitle) {
    rows.push({ key: 're', label: 'RE:', node: <ProjectTitle p={p} width={VALUE_W - 8} size={32} maxLines={5} maxHeight={200} cw={0.6} lh={1.4} weight={700} family="heading" /> });
  }
  if (by.length > 0) {
    rows.push({ key: 'from', label: 'FROM:', node: <PartyList items={by} nameSize={18} rowSize={14} nameColor={palette.ink} rowColor={palette.muted} labelColor={palette.ink} gap={3} /> });
  }
  if (to.length > 0) {
    rows.push({ key: 'to', label: 'TO:', node: <PartyList items={to} nameSize={18} rowSize={14} nameColor={palette.ink} rowColor={palette.muted} labelColor={palette.ink} gap={3} /> });
  }
  if (v.submissionDate) {
    rows.push({ key: 'date', label: 'DATE:', node: <DateLine p={p} label="Submission Date" size={16} ruleWidth={380} /> });
  }

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: `${SIDE}px ${SIDE}px 56px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minHeight: 0 }}>
        <header style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <UniName p={p} width={showLogo ? CONTENT_W - 110 : CONTENT_W} size={25} cw={0.62} lh={1.4} weight={700} track="0.06em" upper />
          </div>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={84} />}
        </header>

        <div aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ height: 4, background: palette.primary }} />
          <div style={{ height: 2, background: palette.accent }} />
        </div>

        {(hasCourse || v.documentType) && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 28, minHeight: 0 }}>
            <Course p={p} size={15} style={{ flex: 1 }} />
            {v.documentType && (
              <div style={{ marginLeft: 'auto', flexShrink: 0, width: 280, display: 'flex', justifyContent: 'center', padding: '16px 0' }}>
                <DocType
                  p={p}
                  align="center"
                  size={17}
                  track="0.1em"
                  color={palette.primary}
                  style={{
                    transform: 'rotate(-5deg)',
                    border: `3px double ${palette.primary}`,
                    padding: '10px 16px',
                    boxSizing: 'border-box',
                    maxWidth: 270,
                    opacity: 0.92,
                    borderRadius: 3,
                  }}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {rows.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          {rows.map((r, i) => (
            <div
              key={r.key}
              style={{
                display: 'grid',
                gridTemplateColumns: `${LABEL_W}px minmax(0, 1fr)`,
                paddingTop: i === 0 ? 0 : 14,
                paddingBottom: i === rows.length - 1 ? 0 : 14,
                borderBottom: i === rows.length - 1 ? undefined : dash,
              }}
            >
              <p style={label}>{r.label}</p>
              <div style={{ minWidth: 0 }}>{r.node}</div>
            </div>
          ))}
        </div>
      )}

      <p aria-hidden="true" style={{ margin: 0, textAlign: 'center', fontFamily: fonts.heading, fontSize: 15, color: palette.muted, letterSpacing: '0.5em' }}>
        # # #
      </p>
    </div>
  );
};
