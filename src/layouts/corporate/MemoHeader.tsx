import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { trackingFor } from '../shared/text';
import { Course, DocType, LOGO_MAX, PartyCol, ProjectTitle, UniName, fitHeading, hasParty } from './parts';

const PAD = 64;
const W = 794 - PAD * 2;
const LABEL_W = 128;

const Row: React.FC<{ label: string; p: LayoutProps; children: React.ReactNode; top?: string }> = ({ label, p, children, top }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `${LABEL_W}px minmax(0, 1fr)`, gap: 12, padding: '16px 0', borderTop: top ?? `1px solid ${withAlpha(p.palette.ink, 0.22)}`, alignItems: 'start' }}>
    <span style={{ fontFamily: p.fonts.heading, fontSize: 12.5, fontWeight: 800, letterSpacing: '0.2em', color: p.palette.primary, paddingTop: 3 }}>{label}</span>
    <div style={{ minWidth: 0 }}>{children}</div>
  </div>
);

/** Memo header: university and logo on top, big document-type heading, then TO / FROM / DATE / SUBJECT / COURSE rows and ruled body lines. */
export const MemoHeader: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo, data } = p;
  const { showLogo } = layoutBits(v, logo);
  const hasHead = v.universityName || showLogo;
  const docSize = v.documentType ? fitHeading(data.documentType, W, 40, 22, 2) : 40;
  const hasCourse = v.courseCode || v.courseTitle;

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: `56px ${PAD}px 52px`, display: 'flex', flexDirection: 'column' }}>
      {hasHead && (
        <header style={{ flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <UniName p={p} width={W - 130} size={24} maxLines={2} />
            </div>
            {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX - 10} />}
          </div>
          <div style={{ marginTop: 16, height: 6, background: palette.primary }} />
          <div style={{ marginTop: 3, height: 2, background: palette.accent }} />
        </header>
      )}

      {v.documentType && (
        <DocType
          p={p}
          size={docSize}
          tracking="0.04em"
          maxWidth={W}
          style={{ marginTop: 28, marginBottom: 22, fontWeight: 800, lineHeight: 1.4, ...trackingFor(data.documentType, '0.04em', true) }}
        />
      )}

      <div style={{ flexShrink: 0, borderBottom: `2px solid ${palette.primary}`, marginTop: v.documentType ? 0 : 28 }}>
        {hasParty(p, 'to') && (
          <Row label="TO" p={p}>
            <PartyCol p={p} who="to" hideTitle nameSize={18} rowSize={14} />
          </Row>
        )}
        {hasParty(p, 'by') && (
          <Row label="FROM" p={p}>
            <PartyCol p={p} who="by" hideTitle nameSize={18} rowSize={14} />
          </Row>
        )}
        {v.submissionDate && (
          <Row label="DATE" p={p} top={p.options.dateBorder ? `2px solid ${palette.accent}` : undefined}>
            <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: palette.ink, lineHeight: 1.4, overflowWrap: 'anywhere' }}>{data.submissionDate}</p>
          </Row>
        )}
        {v.projectTitle && (
          <Row label="SUBJECT" p={p}>
            <ProjectTitle p={p} width={W - LABEL_W - 12} size={28} maxLines={6} maxHeight={230} color={palette.ink} style={{ lineHeight: '39px' }} />
          </Row>
        )}
        {hasCourse && (
          <Row label="COURSE" p={p}>
            <Course p={p} size={15} />
          </Row>
        )}
      </div>

      <div aria-hidden="true" data-allow-overflow style={{ flex: 1, minHeight: 0, marginTop: 4, position: 'relative', overflow: 'hidden' }}>
        <svg width="100%" height="100%" style={{ position: 'absolute', left: 0, top: 0, display: 'block' }}>
          {Array.from({ length: 24 }, (_, i) => (
            <line key={i} x1={0} x2="100%" y1={43.5 + i * 36} y2={43.5 + i * 36} stroke={palette.ink} strokeOpacity={0.16} strokeWidth={1} />
          ))}
        </svg>
      </div>
    </div>
  );
};
