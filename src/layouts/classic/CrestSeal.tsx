import React from 'react';
import type { LayoutProps, Palette } from '../types';
import { Logo } from '../shared/Logo';
import { DateLine, DocType, PartyInline, ProjectTitle, UniName } from './parts';
import { courseRows, labelStyle, partyBy, partyTo } from './helpers';
import { DiamondRule } from '../shared/decor';
import { logoShown } from '../shared/page';
import { starPath } from '../shared/shapes';

const SEAL = 270;
const BODY_W = 560;

const SealRing: React.FC<{ palette: Palette; star: boolean }> = ({ palette, star }) => {
  const c = SEAL / 2;
  const beads = Array.from({ length: 72 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 72;
    return { x: c + 113 * Math.cos(a), y: c + 113 * Math.sin(a), big: i % 6 === 0 };
  });
  return (
    <svg aria-hidden="true" width={SEAL} height={SEAL} viewBox={`0 0 ${SEAL} ${SEAL}`} style={{ position: 'absolute', top: 0, left: 0 }}>
      <circle cx={c} cy={c} r={131} fill={palette.paper} stroke={palette.primary} strokeWidth={4} />
      <circle cx={c} cy={c} r={122} fill="none" stroke={palette.accent} strokeWidth={1.2} />
      {beads.map((b) => (
        <circle key={`${b.x}-${b.y}`} cx={b.x} cy={b.y} r={b.big ? 2.8 : 1.4} fill={b.big ? palette.primary : palette.accent} />
      ))}
      <circle cx={c} cy={c} r={103} fill={palette.paperAlt} stroke={palette.primary} strokeWidth={1.6} />
      <circle cx={c} cy={c} r={98} fill="none" stroke={palette.accent} strokeWidth={0.8} />
      {star && (
        <>
          <path d={starPath(c, c, 52, 21)} fill={palette.accent} stroke={palette.primary} strokeWidth={1.5} strokeLinejoin="round" />
          <circle cx={c} cy={c} r={7} fill={palette.primary} />
        </>
      )}
    </svg>
  );
};

/** Ribbon banner holding the project title; swallow-tailed ends sit behind the body. */
const Ribbon: React.FC<{ p: LayoutProps }> = ({ p }) => {
  const { palette } = p;
  const Tail: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 18,
        bottom: 0,
        width: 64,
        [side]: -52,
        transform: side === 'right' ? 'scaleX(-1)' : undefined,
      }}
    >
      <svg viewBox="0 0 64 100" preserveAspectRatio="none" width="100%" height="100%" style={{ display: 'block' }}>
        <path d="M0 0 H64 V100 H0 L24 50 Z" fill={palette.secondary} />
      </svg>
    </div>
  );
  const Fold: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
    <svg aria-hidden="true" width={12} height={18} viewBox="0 0 12 18" style={{ position: 'absolute', bottom: 0, [side]: 0, transform: side === 'right' ? 'scaleX(-1)' : undefined }}>
      <path d="M0 0 H12 V18 Z" fill={palette.isDark ? palette.paper : palette.ink} />
    </svg>
  );
  return (
    <div data-allow-overflow style={{ position: 'relative', width: BODY_W, paddingBottom: 18 }}>
      <Tail side="left" />
      <Tail side="right" />
      <Fold side="left" />
      <Fold side="right" />
      <div
        style={{
          position: 'relative',
          background: palette.primary,
          padding: '10px 14px',
        }}
      >
        <div style={{ borderTop: `1px solid ${palette.accent}`, borderBottom: `1px solid ${palette.accent}`, padding: '20px 26px', textAlign: 'center' }}>
          <ProjectTitle p={p} size={31} width={BODY_W - 80} maxLines={4} maxHeight={170} color={palette.onPrimary} />
        </div>
      </div>
    </div>
  );
};

/** Crest seal: a large medallion ring around the logo, the title on a ribbon banner below. */
export const CrestSeal: React.FC<LayoutProps> = (p) => {
  const { data, visibility: v, palette, fonts, logo } = p;
  const course = courseRows(p);
  const by = partyBy(p);
  const to = partyTo(p);
  const hasTitle = v.projectTitle && data.projectTitle.trim() !== '';
  const hasParty = by.length > 0 || to.length > 0;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: '56px 62px 54px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        textAlign: 'center',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, width: '100%' }}>
        <UniName p={p} size={34} width={670} charWidth={0.62} style={{ letterSpacing: '0.03em' }} />
        <div style={{ position: 'relative', width: SEAL, height: SEAL, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <SealRing palette={palette} star={!logoShown(p)} />
          <div style={{ position: 'relative' }}>
            <Logo logo={logo} visible={v.logo} maxSize={126} />
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%' }}>
        <DocType p={p} size={21} width={640} style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: palette.secondary }} charWidth={0.8} />
        {hasTitle && <Ribbon p={p} />}
        {course.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginTop: 4 }}>
            {course.map((row) => (
              <p key={row.key} style={{ margin: 0, fontFamily: fonts.body, fontSize: 18.5, color: palette.ink, lineHeight: 1.3, overflowWrap: 'anywhere' }}>
                <span style={{ ...labelStyle(p, 12), marginRight: 10 }}>{row.label}</span>
                {row.value}
              </p>
            ))}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%' }}>
        {hasParty && <DiamondRule line={palette.accent} gem={palette.primary} width={300} />}
        {by.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: 600 }}>
            <span style={labelStyle(p, 12, palette.primary)}>Submitted by</span>
            <PartyInline p={p} items={by} nameSize={20} rowSize={16} />
          </div>
        )}
        {to.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: 600 }}>
            <span style={labelStyle(p, 12, palette.primary)}>Submitted to</span>
            <PartyInline p={p} items={to} nameSize={20} rowSize={16} />
          </div>
        )}
        <DateLine p={p} width={320} style={{ marginTop: 4 }} />
      </div>
    </div>
  );
};
