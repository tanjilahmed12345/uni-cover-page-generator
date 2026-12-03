import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { Art, Course, DateLine, DocType, LOGO_MAX, Parties, ProjectTitle, UniName } from './parts';

const LEFT = 136;
const RIGHT = 48;
const W = PAGE_W - LEFT - RIGHT;
const GRID = 24;

/** Erlenmeyer flask doodle with a liquid level and bubbles. Local box 160 x 200. */
const Flask: React.FC<{ line: string; liquid: string; accent: string }> = ({ line, liquid, accent }) => (
  <svg aria-hidden="true" width={132} height={165} viewBox="-4 -8 168 208" style={{ display: 'block', flexShrink: 0 }}>
    <path d="M35 120 L125 120 L148 178 Q152 190 140 190 L20 190 Q8 190 12 178 Z" fill={liquid} />
    <path d="M60 0 L100 0 L100 60 L150 180 Q154 192 140 192 L20 192 Q6 192 10 180 L60 60 Z" fill="none" stroke={line} strokeWidth={2.4} strokeLinejoin="round" />
    <path d="M54 -2 H106" stroke={line} strokeWidth={3} strokeLinecap="round" />
    <path d="M35 120 L125 120" stroke={line} strokeWidth={1.6} strokeDasharray="4 4" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${64 + (i % 2) * 10} ${78 + i * 8} h${i % 2 ? 12 : 8}`} stroke={line} strokeWidth={1.4} strokeLinecap="round" opacity={0.7} />
    ))}
    <circle cx={72} cy={150} r={6} fill="none" stroke={line} strokeWidth={1.6} />
    <circle cx={96} cy={162} r={4} fill="none" stroke={line} strokeWidth={1.6} />
    <circle cx={88} cy={136} r={3} fill={accent} />
    <circle cx={110} cy={145} r={2.5} fill={accent} />
  </svg>
);

/** Squared lab notebook page: grid paper, margin rule, binder holes, a taped logo label and an index card for the parties. */
export const Notebook: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const grid = withAlpha(palette.secondary, 0.22);
  const gridMajor = withAlpha(palette.secondary, 0.38);
  const plate: React.CSSProperties = { background: withAlpha(palette.paper, 0.94), padding: '6px 12px', margin: '0 -12px' };
  const hasParties = buildSubmittedBy(p.data, v).length + buildSubmittedTo(p.data, v).length > 0;
  const tape: React.CSSProperties = { position: 'absolute', width: 64, height: 22, background: withAlpha(palette.accent, 0.5), border: `1px solid ${withAlpha(palette.accent, 0.7)}` };

  const lines: React.ReactNode[] = [];
  for (let x = LEFT - GRID * 4; x < PAGE_W; x += GRID) {
    if (x > 0) lines.push(<line key={`v${x}`} x1={x} y1={0} x2={x} y2={PAGE_H} stroke={((x - LEFT) / GRID) % 5 === 0 ? gridMajor : grid} strokeWidth={1} />);
  }
  for (let y = 0; y < PAGE_H; y += GRID) {
    lines.push(<line key={`h${y}`} x1={0} y1={y} x2={PAGE_W} y2={y} stroke={(y / GRID) % 5 === 0 ? gridMajor : grid} strokeWidth={1} />);
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        {lines}
        <line x1={LEFT - 22} y1={0} x2={LEFT - 22} y2={PAGE_H} stroke={palette.accent} strokeWidth={2} />
        {[190, 561, 932].map((y) => (
          <g key={y}>
            <circle cx={50} cy={y} r={13} fill={palette.paperAlt} stroke={withAlpha(palette.ink, 0.35)} strokeWidth={1.5} />
            <circle cx={50} cy={y} r={7} fill={palette.paper} />
          </g>
        ))}
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `60px ${RIGHT}px 64px ${LEFT}px`,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <header style={{ display: 'flex', alignItems: 'flex-start', gap: 28, justifyContent: 'space-between' }}>
          {v.universityName ? (
            <div style={{ ...plate, flex: 1, minWidth: 0 }}>
              <UniName p={p} width={showLogo ? W - LOGO_MAX - 70 : W} size={34} align="left" maxLines={3} />
              <div style={{ marginTop: 8, height: 2, background: palette.primary, width: '100%' }} />
              <div style={{ marginTop: 3, height: 1, background: palette.primary, width: '100%' }} />
            </div>
          ) : (
            <div style={{ flex: 1 }} />
          )}
          {showLogo && (
            <div style={{ position: 'relative', padding: 12, background: palette.paper, border: `1.5px solid ${palette.primary}`, marginTop: 4 }}>
              <span aria-hidden="true" style={{ ...tape, left: '50%', top: -12, marginLeft: -32, transform: 'rotate(-3deg)' }} />
              <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />
            </div>
          )}
        </header>

        {(v.documentType || v.submissionDate) && (
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
            <div style={{ ...plate, minWidth: 0, flex: 1 }}>
              <DocType p={p} variant="plain" align="left" maxWidth={W - (v.submissionDate ? 360 : 0)} size={16} />
            </div>
            {v.submissionDate && (
              <div style={{ ...plate, width: 330, flexShrink: 0, margin: 0 }}>
                <DateLine p={p} align="right" ruleWidth={300} />
              </div>
            )}
          </div>
        )}

        <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {(v.projectTitle || v.courseCode || v.courseTitle) && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, background: palette.paper, border: `1.5px solid ${palette.primary}`, borderLeft: `8px solid ${palette.primary}`, padding: '20px 28px 22px' }}>
              <ProjectTitle p={p} width={W - 90} size={34} align="left" maxLines={6} maxHeight={170} />
              <Course p={p} align="left" size={16} style={{ paddingTop: 14, borderTop: `1.5px dashed ${palette.secondary}` }} />
            </div>
          )}
        </main>

        {hasParties && (
          <footer style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
            <div style={{ position: 'relative', width: 400, flexShrink: 0, boxSizing: 'border-box', background: palette.paper, border: `1.5px solid ${palette.muted}`, borderTop: `1.5px solid ${palette.muted}`, padding: '24px 24px 20px', boxShadow: `4px 4px 0 ${withAlpha(palette.primary, 0.14)}` }}>
              <span aria-hidden="true" style={{ ...tape, left: -18, top: 14, transform: 'rotate(-38deg)', width: 56 }} />
              <Parties
                p={p}
                direction="column"
                gap={0}
                columnStyle={(i) => ({ paddingTop: i > 0 ? 14 : 0, marginTop: i > 0 ? 14 : 0, borderTop: i > 0 ? `1.5px dashed ${palette.secondary}` : undefined })}
              />
            </div>
            <Flask line={palette.primary} liquid={withAlpha(palette.secondary, 0.3)} accent={palette.accent} />
          </footer>
        )}
        {!hasParties && (
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Flask line={palette.primary} liquid={withAlpha(palette.secondary, 0.3)} accent={palette.accent} />
          </div>
        )}
      </div>
    </div>
  );
};
