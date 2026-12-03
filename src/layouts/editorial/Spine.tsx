import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Course, DocType, Label, Party, Title, Uni, partiesOf } from './parts';

const SPINE = 146;
const PAD_R = 60;
const MAIN_W = PAGE_W - SPINE - 70 - PAD_R;

/** Book-jacket cover: a full-height spine strip (logo, vertical name, date) beside a left-aligned front panel. */
export const Spine: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, data, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const parties = partiesOf(p);
  const onP = palette.onPrimary;
  const line = withAlpha(onP, 0.45);
  const hasSpine = v.universityName || showLogo || v.submissionDate;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {hasSpine && (
        <aside
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: SPINE,
            height: PAGE_H,
            boxSizing: 'border-box',
            background: palette.primary,
            padding: '52px 14px 48px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <div aria-hidden="true" style={{ position: 'absolute', top: 0, bottom: 0, right: 12, width: 1.5, background: line }} />
          <div aria-hidden="true" style={{ position: 'absolute', top: 0, bottom: 0, right: 17, width: 1, background: line }} />
          {showLogo && (
            <div style={{ background: palette.paper, borderRadius: '50%', padding: 12, flexShrink: 0 }}>
              <Logo logo={logo} visible={v.logo} maxSize={70} />
            </div>
          )}
          <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            {v.universityName && (
              <div style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', maxHeight: '100%' }}>
                <Uni p={p} width={640} size={28} weight={700} maxLines={2} align="center" color={onP} caps="0.1em" />
              </div>
            )}
          </div>
          {v.submissionDate && (
            <div style={{ textAlign: 'center', width: '100%', paddingRight: 8, boxSizing: 'border-box', ...(p.options.dateBorder ? { borderTop: `2px solid ${palette.accent}`, paddingTop: 10 } : {}) }}>
              <Label color={mix(onP, palette.primary, 0.2)} size={11} track="0.08em" style={{ marginBottom: 3 }}>
                Submission Date
              </Label>
              <span style={{ display: 'block', fontSize: 14, fontWeight: 700, color: onP, lineHeight: 1.3, overflowWrap: 'anywhere' }}>{data.submissionDate}</span>
            </div>
          )}
        </aside>
      )}

      <svg aria-hidden="true" data-allow-overflow width={260} height={260} viewBox="0 0 260 260" style={{ position: 'absolute', top: 0, right: 0 }}>
        {[70, 110, 150, 190, 230].map((r, i) => (
          <circle key={r} cx={260} cy={0} r={r} fill="none" stroke={withAlpha(i % 2 ? palette.accent : palette.primary, i % 2 ? 0.6 : 0.25)} strokeWidth={i % 2 ? 2 : 1.5} />
        ))}
      </svg>

      <div
        style={{
          position: 'relative',
          marginLeft: SPINE,
          width: PAGE_W - SPINE,
          height: '100%',
          boxSizing: 'border-box',
          padding: `64px ${PAD_R}px 56px 70px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 28,
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', gap: 12, width: Math.min(MAIN_W, 380) }}>
          {v.documentType && <div style={{ width: 44, height: 4, background: palette.accent }} />}
          <DocType p={p} size={14} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', gap: 22, minHeight: 0 }}>
          <Title p={p} width={MAIN_W} size={50} weight={700} maxLines={6} maxHeight={380} lineHeight={1.12} />
          {v.projectTitle && hasCourse && <div style={{ width: 70, height: 2, background: palette.primary }} />}
          <Course p={p} size={15} />
        </main>

        {parties.length > 0 && (
          <footer style={{ display: 'grid', gridTemplateColumns: `repeat(${parties.length}, minmax(0, 1fr))`, gap: 26, borderTop: `2px solid ${palette.primary}`, paddingTop: 16 }}>
            {parties.map((party) => (
              <Party key={party.title} p={p} party={party} nameSize={17} rowSize={13.5} />
            ))}
          </footer>
        )}
      </div>
    </div>
  );
};
