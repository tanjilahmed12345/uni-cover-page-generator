import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Course, DocType, Party, Title, Uni, partiesOf } from './parts';

const M = 60;
const W = PAGE_W - M * 2;

/** File-card index: tabbed cards stepped down the page (title, course, the two parties, the date). */
export const IndexCards: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, data, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const parties = partiesOf(p);
  const edge = mix(palette.primary, palette.paper, 0.15);

  const Card: React.FC<{ tab: string; children: React.ReactNode; style?: React.CSSProperties; inner?: React.CSSProperties }> = ({ tab, children, style, inner }) => (
    <div style={{ position: 'relative', marginTop: 28, minWidth: 0, ...style }}>
      <span
        data-allow-overflow
        style={{
          position: 'absolute',
          top: -28,
          left: 22,
          height: 28,
          lineHeight: '28px',
          padding: '0 16px',
          background: palette.primary,
          color: palette.onPrimary,
          fontSize: 11.5,
          fontWeight: 700,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          borderRadius: '7px 7px 0 0',
          whiteSpace: 'nowrap',
        }}
      >
        {tab}
      </span>
      <div style={{ background: palette.paperAlt, border: `1.5px solid ${edge}`, boxShadow: `6px 6px 0 ${withAlpha(palette.primary, 0.2)}`, padding: '20px 24px 22px', boxSizing: 'border-box', ...inner }}>{children}</div>
    </div>
  );

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: `52px ${M}px 56px`, display: 'flex', flexDirection: 'column', gap: 6 }}>
      {(v.universityName || showLogo || v.documentType) && (
        <header style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 20, paddingBottom: 14 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={84} />}
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Uni p={p} width={W - (showLogo ? 108 : 0)} size={30} weight={700} maxLines={2} />
            <DocType p={p} size={13} color={palette.muted} />
          </div>
        </header>
      )}

      <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {v.projectTitle && (
          <Card tab="Title" style={{ marginRight: 6 }}>
            <Title p={p} width={W - 60} size={38} weight={700} maxLines={5} maxHeight={230} lineHeight={1.18} />
          </Card>
        )}

        {hasCourse && (
          <Card tab="Course" style={{ width: '82%', marginLeft: 36 }}>
            <Course p={p} size={15} gap={5} />
          </Card>
        )}

        {parties.length > 0 && (
          <div style={{ display: 'flex', gap: 28, alignItems: 'flex-start', marginRight: 6 }}>
            {parties.map((party, i) => (
              <Card key={party.title} tab={party.title} style={{ flex: 1, marginTop: i === 0 ? 28 : 56 }}>
                <Party p={p} party={party} showTitle={false} nameSize={18} rowSize={14} />
              </Card>
            ))}
          </div>
        )}

        {v.submissionDate && (
          <Card tab="Submission Date" style={{ width: 330, alignSelf: 'flex-end', marginRight: 6 }}>
            <p style={{ margin: 0, fontSize: 20, fontWeight: 700, color: palette.primary, overflowWrap: 'anywhere', lineHeight: 1.3, ...(p.options.dateBorder ? { borderTop: `2px solid ${palette.accent}`, paddingTop: 10 } : {}) }}>
              {data.submissionDate}
            </p>
          </Card>
        )}
      </main>
    </div>
  );
};
