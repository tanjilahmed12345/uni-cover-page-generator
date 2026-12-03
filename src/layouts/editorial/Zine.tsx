import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Course, DocType, Label, Party, Title, Uni, partiesOf } from './parts';

const M = 62;
const W = PAGE_W - M * 2;

/** Zigzag-ended strip of translucent tape. */
const Tape: React.FC<{ color: string; w?: number; rot?: number; style: React.CSSProperties }> = ({ color, w = 96, rot = -6, style }) => {
  const h = 26;
  const teeth: string[] = [];
  for (let y = 0; y <= h; y += 5) teeth.push(`${y % 10 === 0 ? 0 : 3},${y}`);
  const right: string[] = [];
  for (let y = h; y >= 0; y -= 5) right.push(`${y % 10 === 0 ? w : w - 3},${y}`);
  return (
    <svg aria-hidden="true" data-allow-overflow width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: 'absolute', transform: `rotate(${rot}deg)`, pointerEvents: 'none', ...style }}>
      <polygon points={[...teeth, ...right].join(' ')} fill={withAlpha(color, 0.6)} />
    </svg>
  );
};

/** Cut-and-paste zine: paper scraps at slight angles, a marker-highlighted title, tape, a cut line and a date stamp. */
export const Zine: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, data, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const parties = partiesOf(p);
  const shadow = `4px 4px 0 ${withAlpha(palette.ink, 0.22)}`;
  const scrap: React.CSSProperties = { position: 'relative', background: palette.paperAlt, boxShadow: shadow, padding: '20px 22px 22px', boxSizing: 'border-box' };

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: `60px ${M}px 56px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
      <header data-allow-overflow style={{ flexShrink: 0, display: 'flex', alignItems: 'flex-start', gap: 26 }}>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {v.universityName && (
            <div style={{ transform: 'rotate(-1.6deg)', transformOrigin: 'left top', alignSelf: 'flex-start', maxWidth: '100%' }}>
              <div style={{ background: palette.primary, padding: '14px 24px 16px' }}>
                <Uni p={p} width={W - (showLogo ? 190 : 80)} size={30} weight={700} maxLines={3} color={palette.onPrimary} />
              </div>
              <svg aria-hidden="true" data-allow-overflow width="100%" height={9} viewBox="0 0 200 9" preserveAspectRatio="none" style={{ display: 'block' }}>
                <polygon points={Array.from({ length: 41 }, (_, i) => `${i * 5},${i % 2 ? 9 : 0}`).concat(['200,0']).join(' ')} fill={palette.primary} />
              </svg>
            </div>
          )}
          {v.documentType && (
            <div style={{ transform: 'rotate(1.4deg)', alignSelf: 'flex-start', maxWidth: '70%', background: palette.accent, border: `2px solid ${palette.ink}`, padding: '5px 14px' }}>
              <DocType p={p} size={14} color={palette.ink} track="0.12em" family="heading" weight={400} />
            </div>
          )}
        </div>
        {showLogo && (
          <div style={{ position: 'relative', flexShrink: 0, transform: 'rotate(3.5deg)', background: '#ffffff', padding: '10px 10px 22px', boxShadow: shadow, marginTop: 6 }}>
            <Logo logo={logo} visible={v.logo} maxSize={84} />
            <Tape color={palette.accent} w={64} rot={-9} style={{ top: -14, left: 14 }} />
          </div>
        )}
      </header>

      {(v.projectTitle || hasCourse) && (
        <main data-allow-overflow style={{ flexShrink: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 22 }}>
          {v.projectTitle && (
            <div style={{ transform: 'rotate(-1deg)', paddingLeft: 6 }}>
              <Title p={p} width={W - 112} size={42} weight={400} maxLines={5} maxHeight={290} lineHeight={1.62} color={palette.paper} style={{ width: W - 80 }}>
                {(text) => (
                  <span style={{ background: palette.ink, padding: '3px 12px', WebkitBoxDecorationBreak: 'clone', boxDecorationBreak: 'clone' }}>{text}</span>
                )}
              </Title>
            </div>
          )}
          {hasCourse && (
            <div style={{ ...scrap, alignSelf: 'flex-end', width: 330, transform: 'rotate(1.6deg)', padding: '16px 20px 18px' }}>
              <Tape color={palette.accent} w={72} rot={5} style={{ top: -14, right: 30 }} />
              <Label color={palette.primary} size={11} style={{ marginBottom: 8 }}>
                Course
              </Label>
              <Course p={p} size={14} gap={4} />
            </div>
          )}
        </main>
      )}

      <footer data-allow-overflow style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {parties.length > 0 && (
          <div style={{ display: 'flex', gap: 26, alignItems: 'flex-start' }}>
            {parties.map((party, i) => (
              <div key={party.title} style={{ ...scrap, flex: 1, minWidth: 0, transform: `rotate(${i === 0 ? -1.8 : 1.4}deg)`, marginTop: i === 0 ? 0 : 20 }}>
                <Tape color={palette.accent} w={70} rot={i === 0 ? -5 : 6} style={{ top: -15, left: i === 0 ? 24 : 'auto', right: i === 0 ? 'auto' : 24 }} />
                <Party p={p} party={party} nameSize={17} rowSize={13.5} />
              </div>
            ))}
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <svg aria-hidden="true" width={W - (v.submissionDate ? 250 : 0)} height={22} style={{ flex: 1, minWidth: 0, display: 'block' }} data-allow-overflow>
            <g fill="none" stroke={palette.muted} strokeWidth={1.6}>
              <line x1={34} y1={11} x2="100%" y2={11} strokeDasharray="7 6" />
              <circle cx={7} cy={5} r={4.2} />
              <circle cx={7} cy={17} r={4.2} />
              <path d="M10.5 7 L28 15 M10.5 15 L28 7" />
            </g>
          </svg>
          {v.submissionDate && (
            <div style={{ transform: 'rotate(-4deg)', border: `3px double ${palette.primary}`, padding: '8px 14px 9px', textAlign: 'center', maxWidth: 230, flexShrink: 0 }}>
              <Label color={palette.primary} size={11} track="0.14em" style={{ marginBottom: 3 }}>
                Submission Date
              </Label>
              <span style={{ display: 'block', fontFamily: p.fonts.heading, fontSize: 18, color: palette.ink, overflowWrap: 'anywhere', lineHeight: 1.3, ...(p.options.dateBorder ? { borderTop: `2px solid ${palette.primary}`, paddingTop: 6, marginTop: 4 } : {}) }}>
                {data.submissionDate}
              </span>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
};
