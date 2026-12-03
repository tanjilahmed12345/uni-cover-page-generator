import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { Course, DateLine, DocType, Label, Party, Title, Uni, partiesOf } from './parts';

const M = 64;
const W = PAGE_W - M * 2;

const BAR_WIDTHS = [100, 96, 100, 92, 100, 98, 60, 100, 94, 100, 97, 100, 90, 100, 58, 100, 95, 100, 99, 100, 93, 100, 64, 100];

/** Journal article first page: running header, title and byline, an article-info column beside an abstract-style box, and greeked text columns. */
export const Journal: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const parties = partiesOf(p);
  const by = parties.find((x) => x.title === 'Submitted By');
  const to = parties.find((x) => x.title === 'Submitted To');
  const nameItem = by?.items.find((i) => i.isName);
  const rest = by ? by.items.filter((i) => !i.isName) : [];
  const bar = mix(palette.paper, palette.muted, 0.2);
  const hasInfo = !!to || v.submissionDate;

  const greek = (offset: number) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
      {BAR_WIDTHS.map((_w, i) => (
        <div key={i} style={{ height: 6, borderRadius: 3, background: bar, width: `${BAR_WIDTHS[(i + offset) % BAR_WIDTHS.length]}%`, flexShrink: 0 }} />
      ))}
    </div>
  );

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: `52px ${M}px 52px`, display: 'flex', flexDirection: 'column', gap: 26 }}>
      {(v.universityName || showLogo) && (
        <header style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, paddingBottom: 14, borderBottom: `3px solid ${palette.primary}` }}>
          <Uni p={p} width={W - 100} size={20} weight={700} maxLines={2} />
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={56} />}
        </header>
      )}

      <section style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {v.documentType && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 10, height: 10, background: palette.accent, flexShrink: 0 }} />
            <DocType p={p} size={13} />
          </div>
        )}
        <Title p={p} width={W - 40} size={42} weight={700} maxLines={5} maxHeight={250} lineHeight={1.15} color={palette.ink} />
        {(nameItem || rest.length > 0) && (
          <div>
            {nameItem && (
              <p style={{ margin: 0, fontSize: 20, fontWeight: 700, color: palette.primary, overflowWrap: 'anywhere', lineHeight: 1.3 }}>
                {nameItem.value}
                <sup style={{ fontSize: 12, marginLeft: 2 }}>1</sup>
              </p>
            )}
            {rest.length > 0 && (
              <div style={{ margin: '6px 0 0', fontSize: 13.5, color: palette.muted, lineHeight: 1.5, display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '2px 22px' }}>
                {nameItem && <sup style={{ fontSize: 10, marginRight: -14 }}>1</sup>}
                {rest.map((i) => (
                  <span key={i.key} style={{ overflowWrap: 'anywhere' }}>
                    {i.label}: {i.value}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {(hasInfo || hasCourse) && (
        <section style={{ flexShrink: 0, display: 'grid', gridTemplateColumns: hasInfo && hasCourse ? '210px minmax(0, 1fr)' : 'minmax(0, 1fr)', gap: 28, borderTop: `1px solid ${palette.muted}`, borderBottom: `1px solid ${palette.muted}`, padding: '20px 0' }}>
          {hasInfo && (
            <aside style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
              <Label color={palette.primary} style={{ paddingBottom: 6, borderBottom: `1px solid ${palette.muted}` }}>
                Article info
              </Label>
              {to && <Party p={p} party={to} nameSize={15} rowSize={13} />}
              <DateLine p={p} size={13} ruleWidth="100%" valueColor={palette.ink} />
            </aside>
          )}
          {hasCourse && (
            <div style={{ background: palette.paperAlt, borderLeft: `5px solid ${palette.primary}`, padding: '16px 20px 18px', minWidth: 0 }}>
              <Label color={palette.primary} style={{ marginBottom: 10 }}>
                Course details
              </Label>
              <Course p={p} size={15} gap={5} />
            </div>
          )}
        </section>
      )}

      <div data-allow-overflow aria-hidden="true" style={{ flex: 1, minHeight: 0, overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
        {greek(0)}
        {greek(7)}
      </div>    </div>
  );
};
