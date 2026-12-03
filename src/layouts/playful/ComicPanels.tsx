import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Course, DBlobby, DSpark, DStar, DateLine, DocType, PartyBlock, ProjectTitle, Spot, UniName, partyColumns, tint } from './parts';

const SIDE = 56;
const GAP = 12;
const W = PAGE_W - SIDE * 2;
const BORDER = 4;
const IN_W = W - 2 * BORDER - 40;

/** Comic page: a grid of inked panels, a speech-bubble title answered by a doodle creature, caption boxes for course and parties. */
export const ComicPanels: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const ink = palette.ink;
  const cols = partyColumns(p);
  const panel: React.CSSProperties = { border: `${BORDER}px solid ${ink}`, borderRadius: 4, boxSizing: 'border-box', position: 'relative', minWidth: 0 };
  const topUni = v.universityName || showLogo;
  const topW = Math.round((W - GAP) * 0.62);
  const sideW = W - GAP - topW;
  const bubbleW = W - 2 * 28 - 2 * BORDER;
  const dots = `radial-gradient(${withAlpha(palette.primary, 0.22)} 2.2px, transparent 2.6px)`;
  const caption: React.CSSProperties = {
    alignSelf: 'flex-start',
    background: tint(palette.accent, palette, 0.35),
    border: `3px solid ${ink}`,
    padding: '6px 12px',
    boxShadow: `3px 3px 0 ${ink}`,
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', padding: `${SIDE}px`, display: 'flex', flexDirection: 'column', gap: GAP }}>
      {(topUni || v.documentType) && (
        <div style={{ display: 'flex', gap: GAP, alignItems: 'stretch' }}>
          {topUni && (
            <div style={{ ...panel, width: v.documentType ? topW : W, background: tint(palette.secondary, palette, 0.75), padding: 18, display: 'flex', alignItems: 'center', gap: 16 }}>
              {showLogo && <Logo logo={logo} visible={v.logo} maxSize={78} />}
              <UniName p={p} width={(v.documentType ? topW : W) - 36 - 2 * BORDER - (showLogo ? 94 : 0)} size={30} align="left" color={ink} />
            </div>
          )}
          {v.documentType && (
            <div style={{ ...panel, width: topUni ? sideW : W, background: palette.primary, padding: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <DocType p={p} size={21} color={palette.onPrimary} />
            </div>
          )}
        </div>
      )}

      {(v.projectTitle || hasCourse) && (
        <div style={{ ...panel, flex: 1, minHeight: 0, background: tint(palette.accent, palette, 0.75), padding: 20, display: 'flex', flexDirection: 'column', gap: 12, overflow: 'hidden' }}>
          <div aria-hidden="true" data-allow-overflow style={{ position: 'absolute', inset: 0, backgroundImage: dots, backgroundSize: '18px 18px', pointerEvents: 'none' }} />
          {hasCourse && (
            <div style={{ ...caption, position: 'relative' }}>
              <Course p={p} align="left" size={15} color={ink} valueColor={ink} />
            </div>
          )}
          {v.projectTitle && (
            <div style={{ position: 'relative', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ position: 'relative', background: palette.paper, border: `${BORDER}px solid ${ink}`, borderRadius: 40, padding: '20px 28px', boxSizing: 'border-box' }}>
                <ProjectTitle p={p} width={bubbleW - 2 * 28 - 12} size={40} maxHeight={190} />
              </div>
              <div aria-hidden="true" style={{ height: 34, marginTop: -BORDER, paddingLeft: 70 }}>
                <svg width={46} height={34} viewBox="0 0 46 34" style={{ display: 'block' }}>
                  <polygon points="0,0 12,32 44,0" fill={palette.paper} />
                  <polyline points="0,0 12,32 44,0" fill="none" stroke={ink} strokeWidth={BORDER} strokeLinejoin="round" />
                  <line x1={3} y1={1} x2={41} y2={1} stroke={palette.paper} strokeWidth={BORDER + 2} />
                </svg>
              </div>
            </div>
          )}
          <div style={{ position: 'relative', height: 72, flexShrink: 0 }}>
            <Spot style={{ left: 0, top: 0 }} w={IN_W} h={72}>
              <DBlobby x={72} y={40} c1={palette.primary} ink={ink} body={tint(palette.secondary, palette, 0.25)} s={0.95} />
              <DStar x={IN_W - 150} y={36} c1={palette.accent} c2={ink} s={1} w={3} rot={10} />
              <DSpark x={IN_W - 100} y={22} c1={palette.secondary} c2={ink} s={0.8} w={2} />
              <DStar x={IN_W - 106} y={60} c1={palette.paper} c2={ink} s={0.55} w={3} rot={-14} />
            </Spot>
          </div>
        </div>
      )}

      {cols.length > 0 && (
        <div style={{ display: 'flex', gap: GAP, alignItems: 'stretch' }}>
          {cols.map((c, i) => (
            <div key={c.key} style={{ ...panel, flex: 1, background: i === 0 ? tint(palette.secondary, palette, 0.75) : tint(palette.primary, palette, 0.82), padding: '38px 18px 16px' }}>
              <div
                style={{
                  position: 'absolute',
                  top: -BORDER,
                  left: -BORDER,
                  background: palette.primary,
                  color: palette.onPrimary,
                  fontFamily: p.fonts.heading,
                  fontSize: 19,
                  fontWeight: 700,
                  lineHeight: 1.4,
                  padding: '1px 14px',
                  border: `${BORDER}px solid ${ink}`,
                  borderRadius: '4px 0 8px 0',
                }}
              >
                {c.title}
              </div>
              <PartyBlock p={p} col={c} noTitle rowColor={ink} />
            </div>
          ))}
        </div>
      )}

      {v.submissionDate && (
        <div style={{ ...panel, background: palette.primary, padding: '8px 18px' }}>
          <DateLine p={p} align="center" size={17} valueColor={palette.onPrimary} labelColor={palette.onPrimary} ruleWidth="100%" style={p.options.dateBorder ? { borderTopColor: palette.onPrimary } : undefined} />
        </div>
      )}
    </div>
  );
};
