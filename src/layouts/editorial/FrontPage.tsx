import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { Course, DocType, Label, Party, Title, Uni, dateBorder, partiesOf } from './parts';

const M = 56;
const W = PAGE_W - M * 2;
const EAR = 124;

/** Newspaper front page: nameplate with two ears, a dateline strip, a big headline and ruled columns. */
export const FrontPage: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, data, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const parties = partiesOf(p);
  const ears = showLogo || v.submissionDate;
  const hair = mix(palette.paper, palette.ink, 0.35);
  const cols = [hasCourse ? 'course' : null, ...parties.map((x) => x.title)].filter(Boolean) as string[];
  const colHead = (t: string) => <Label color={palette.primary} style={{ paddingBottom: 6, marginBottom: 10, borderBottom: `1px solid ${hair}` }}>{t}</Label>;

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: `48px ${M}px 52px`, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <header style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ borderTop: `5px solid ${palette.ink}`, paddingTop: 3 }}>
          <div style={{ borderTop: `1px solid ${palette.ink}` }} />
        </div>
        {(v.universityName || ears) && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {ears && (
              <div style={{ width: EAR, flexShrink: 0, display: 'flex', justifyContent: 'center' }}>
                {showLogo && <Logo logo={logo} visible={v.logo} maxSize={92} />}
              </div>
            )}
            <div style={{ flex: 1, minWidth: 0 }}>
              <Uni p={p} width={ears ? W - (EAR + 16) * 2 : W} size={50} weight={800} maxLines={3} align="center" color={palette.ink} />
            </div>
            {ears && (
              <div style={{ width: EAR, flexShrink: 0 }}>
                {v.submissionDate && (
                  <div style={{ border: `1px solid ${palette.ink}`, padding: '8px 8px 9px', textAlign: 'center', ...(p.options.dateBorder ? { borderTop: `5px solid ${palette.primary}` } : {}) }}>
                    <Label color={palette.muted} size={11} track="0.1em" style={{ marginBottom: 3 }}>
                      Submission Date
                    </Label>
                    <span style={{ display: 'block', fontSize: 14, fontWeight: 700, color: palette.ink, lineHeight: 1.3, overflowWrap: 'anywhere' }}>{data.submissionDate}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        {v.documentType && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, borderTop: `3px double ${palette.ink}`, borderBottom: `1px solid ${palette.ink}`, padding: '8px 0' }}>
            <div style={{ flex: 1, height: 1, background: hair }} />
            <DocType p={p} size={13} align="center" color={palette.primary} maxWidth="76%" />
            <div style={{ flex: 1, height: 1, background: hair }} />
          </div>
        )}
      </header>

      <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '12px 0' }}>
        {v.projectTitle && (
          <div style={{ borderTop: `1px solid ${palette.ink}`, borderBottom: `1px solid ${palette.ink}`, padding: '26px 0 28px' }}>
            <Title p={p} width={W - 8} size={60} weight={800} maxLines={5} maxHeight={380} lineHeight={1.08} align="center" color={palette.ink} />
          </div>
        )}
      </main>

      {cols.length > 0 && (
        <section style={{ flexShrink: 0, display: 'grid', gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))`, borderTop: `3px double ${palette.ink}`, paddingTop: 16 }}>
          {hasCourse && (
            <div style={{ paddingRight: 16, minWidth: 0 }}>
              {colHead('Course')}
              <Course p={p} size={14} />
            </div>
          )}
          {parties.map((party, i) => {
            const idx = i + (hasCourse ? 1 : 0);
            return (
              <div key={party.title} style={{ minWidth: 0, padding: idx === 0 ? '0 16px 0 0' : '0 0 0 16px', borderLeft: idx > 0 ? `1px solid ${hair}` : undefined, ...(idx > 0 && idx < cols.length - 1 ? { paddingRight: 16 } : {}) }}>
                {colHead(party.title)}
                <Party p={p} party={party} showTitle={false} nameSize={17} rowSize={14} />
              </div>
            );
          })}
        </section>
      )}
      {p.options.dateBorder && !v.submissionDate && <div style={dateBorder(p, palette.ink)} />}
    </div>
  );
};
