import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, PartyBlock, ProjectTitle, UniName, partyColumns, tint } from './parts';

const SIDE = 60;
const W = PAGE_W - SIDE * 2;

/** A glossy jelly bubble: translucent disc with a rim and two shine marks. */
const Bubble: React.FC<{ cx: number; cy: number; r: number; fill: string; line: string; shine: string }> = ({ cx, cy, r, fill, line, shine }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={fill} stroke={line} strokeWidth={2.5} />
    <path d={`M${cx - r * 0.62} ${cy - r * 0.1} A${r * 0.66} ${r * 0.66} 0 0 1 ${cx - r * 0.1} ${cy - r * 0.62}`} fill="none" stroke={shine} strokeWidth={Math.max(2.5, r * 0.11)} strokeLinecap="round" />
    <circle cx={cx + r * 0.45} cy={cy + r * 0.42} r={Math.max(2, r * 0.07)} fill={shine} />
  </g>
);

/** Soft gloss highlight laid on a blob (kept to the corner so text never sits on it). */
const Gloss: React.FC<{ w: number; h: number; color: string; style?: React.CSSProperties }> = ({ w, h, color, style }) => (
  <div aria-hidden="true" data-allow-overflow style={{ position: 'absolute', width: w, height: h, borderRadius: '50%', background: color, transform: 'rotate(-24deg)', pointerEvents: 'none', ...style }} />
);

/** Jelly bubble blobs: organic CSS blob shapes hold the title and parties; floating glossy bubbles fill the gaps. */
export const Jelly: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const cols = partyColumns(p);
  const shine = withAlpha(palette.paper, 0.9);
  const rim = (c: string) => withAlpha(c, 0.9);
  const hasUni = v.universityName || showLogo;
  const blobShadow = (c: string) => `0 10px 0 ${withAlpha(c, 0.35)}`;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <Bubble cx={700} cy={130} r={70} fill={withAlpha(palette.secondary, 0.3)} line={rim(palette.secondary)} shine={shine} />
        <Bubble cx={744} cy={228} r={26} fill={withAlpha(palette.accent, 0.4)} line={rim(palette.accent)} shine={shine} />
        <Bubble cx={52} cy={360} r={34} fill={withAlpha(palette.primary, 0.18)} line={rim(palette.primary)} shine={shine} />
        <Bubble cx={742} cy={700} r={38} fill={withAlpha(palette.accent, 0.4)} line={rim(palette.accent)} shine={shine} />
        <Bubble cx={36} cy={1040} r={64} fill={withAlpha(palette.secondary, 0.3)} line={rim(palette.secondary)} shine={shine} />
        <Bubble cx={96} cy={1096} r={22} fill={withAlpha(palette.primary, 0.2)} line={rim(palette.primary)} shine={shine} />
        <Bubble cx={730} cy={1062} r={46} fill={withAlpha(palette.primary, 0.18)} line={rim(palette.primary)} shine={shine} />
      </Art>

      <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', padding: `62px ${SIDE}px 66px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <header style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start' }}>
          {hasUni && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, width: W - 70 }}>
              {showLogo && (
                <div style={{ width: 108, height: 108, flexShrink: 0, borderRadius: '50%', background: palette.paperAlt, border: `3px solid ${palette.secondary}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', boxShadow: blobShadow(palette.secondary) }}>
                  <Logo logo={logo} visible={v.logo} maxSize={64} />
                </div>
              )}
              {v.universityName && (
                <div style={{ flex: 1, minWidth: 0, position: 'relative', background: palette.primary, borderRadius: '44px 60px 48px 64px / 52px 46px 56px 44px', padding: '16px 34px', boxShadow: blobShadow(palette.primary) }}>
                  <UniName p={p} width={W - 70 - 68 - (showLogo ? 122 : 0)} size={31} align="left" color={palette.onPrimary} />
                </div>
              )}
            </div>
          )}
          <DocType
            p={p}
            size={21}
            color={palette.ink}
            align="left"
            style={{ background: tint(palette.accent, palette, 0.4), borderRadius: '30px 22px 34px 20px / 24px 30px 20px 32px', padding: '6px 26px', marginLeft: hasUni ? 28 : 0, maxWidth: W - 100, boxShadow: blobShadow(palette.accent) }}
          />
        </header>

        {(v.projectTitle || hasCourse) && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'stretch', minHeight: 0 }}>
            {v.projectTitle && (
              <div style={{ position: 'relative', background: `linear-gradient(150deg, ${tint(palette.secondary, palette, 0.45)}, ${tint(palette.accent, palette, 0.55)})`, borderRadius: '58% 42% 46% 54% / 38% 40% 60% 62%', padding: '58px 74px', boxShadow: blobShadow(palette.secondary), border: `3px solid ${withAlpha(palette.secondary, 0.9)}` }}>
                <Gloss w={110} h={34} color={withAlpha(palette.paper, 0.55)} style={{ left: 54, top: 22 }} />
                <ProjectTitle p={p} width={W - 2 * 74 - 8} size={42} maxHeight={210} color={palette.ink} style={{ position: 'relative' }} />
              </div>
            )}
            {hasCourse && (
              <div style={{ alignSelf: 'flex-end', background: palette.paperAlt, borderRadius: '30px 36px 24px 38px / 32px 24px 36px 26px', padding: '10px 30px', boxShadow: blobShadow(palette.primary), maxWidth: W - 120 }}>
                <Course p={p} align="right" size={16} />
              </div>
            )}
          </div>
        )}

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {cols.length > 0 && (
            <div style={{ display: 'flex', gap: 24, alignItems: 'stretch' }}>
              {cols.map((c, i) => (
                <div
                  key={c.key}
                  style={{
                    position: 'relative',
                    flex: 1,
                    minWidth: 0,
                    boxSizing: 'border-box',
                    background: i === 0 ? tint(palette.primary, palette, 0.8) : tint(palette.accent, palette, 0.6),
                    borderRadius: i === 0 ? '48px 34px 54px 30px / 40px 44px 36px 50px' : '34px 52px 30px 56px / 46px 36px 50px 40px',
                    padding: '24px 30px 22px',
                    border: `3px solid ${withAlpha(i === 0 ? palette.primary : palette.accent, 0.85)}`,
                    boxShadow: blobShadow(i === 0 ? palette.primary : palette.accent),
                  }}
                >
                  <PartyBlock p={p} col={c} rowColor={palette.ink} />
                </div>
              ))}
            </div>
          )}
          {v.submissionDate && (
            <div style={{ alignSelf: 'center', background: palette.primary, borderRadius: '40px 30px 44px 28px / 28px 38px 30px 40px', padding: '8px 34px', maxWidth: W - 120, boxShadow: blobShadow(palette.primary) }}>
              <DateLine p={p} size={17} valueColor={palette.onPrimary} labelColor={palette.onPrimary} ruleWidth="100%" style={p.options.dateBorder ? { borderTopColor: palette.onPrimary } : undefined} />
            </div>
          )}
        </footer>
      </div>
    </div>
  );
};
