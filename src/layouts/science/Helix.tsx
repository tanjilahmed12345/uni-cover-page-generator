import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { FieldList } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { Art, Course, DateLine, DocType, LOGO_MAX, ProjectTitle, UniName } from './parts';

const LEFT = 56;
const COL_W = 480;
const CX = 672;
const AMP = 58;
const LAMBDA = 208;

const strandX = (y: number, phase: number) => CX + AMP * Math.sin((2 * Math.PI * y) / LAMBDA + phase);

/** Path along one strand between y0 and y1. */
function strandPath(y0: number, y1: number, phase: number): string {
  let d = '';
  for (let y = y0; y <= y1 + 0.01; y += 4) d += `${d ? 'L' : 'M'}${strandX(y, phase).toFixed(1)} ${y.toFixed(1)} `;
  return d;
}

/** A double helix running down the right edge: back strands, base-pair rungs, then front strands. */
const HelixArt: React.FC<{ a: string; b: string; rung: string; node: string }> = ({ a, b, rung, node }) => {
  const half = LAMBDA / 2;
  const back: React.ReactNode[] = [];
  const front: React.ReactNode[] = [];
  for (let i = -1; i * half < PAGE_H + half; i += 1) {
    const y0 = i * half;
    const y1 = y0 + half;
    // In even half-periods strand A (phase 0) swings right and is in front.
    const aFront = i % 2 === 0;
    back.push(<path key={`b${i}`} d={strandPath(y0, y1, aFront ? Math.PI : 0)} fill="none" stroke={aFront ? b : a} strokeOpacity={0.55} strokeWidth={5} strokeLinecap="round" />);
    front.push(<path key={`f${i}`} d={strandPath(y0, y1, aFront ? 0 : Math.PI)} fill="none" stroke={aFront ? a : b} strokeWidth={6} strokeLinecap="round" />);
  }
  const rungs: React.ReactNode[] = [];
  for (let y = 10; y < PAGE_H; y += 26) {
    const x1 = strandX(y, 0);
    const x2 = strandX(y, Math.PI);
    if (Math.abs(x1 - x2) < 26) continue;
    const mid = (x1 + x2) / 2;
    rungs.push(
      <g key={y}>
        <line x1={x1} y1={y} x2={mid} y2={y} stroke={rung} strokeWidth={3.2} strokeLinecap="round" />
        <line x1={mid} y1={y} x2={x2} y2={y} stroke={node} strokeWidth={3.2} strokeLinecap="round" />
      </g>,
    );
  }
  return (
    <>
      {back}
      {rungs}
      {front}
    </>
  );
};

/** Left-aligned text column beside a full-height DNA double helix; parties are a ruled definition list. */
export const Helix: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, fonts, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const by = buildSubmittedBy(p.data, v);
  const to = buildSubmittedTo(p.data, v);
  const groups = [
    { title: 'Submitted By', items: by },
    { title: 'Submitted To', items: to },
  ].filter((g) => g.items.length > 0);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <HelixArt a={palette.primary} b={palette.secondary} rung={withAlpha(palette.accent, 0.95)} node={withAlpha(palette.secondary, 0.8)} />
      </Art>

      <div style={{ position: 'relative', width: COL_W + LEFT, height: '100%', boxSizing: 'border-box', padding: `56px 0 60px ${LEFT}px`, display: 'flex', flexDirection: 'column' }}>
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={84} />}
          <UniName p={p} width={COL_W} size={32} align="left" maxLines={3} />
          <DocType p={p} variant="plain" align="left" maxWidth={COL_W} color={palette.muted} size={14} />
        </header>

        <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 20 }}>
          {v.projectTitle && <div style={{ width: 64, height: 7, background: palette.accent }} />}
          <ProjectTitle p={p} width={COL_W - 6} size={36} align="left" maxLines={6} maxHeight={250} />
          <Course p={p} align="left" size={16} style={{ paddingLeft: 14, borderLeft: `3px solid ${palette.secondary}` }} />
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {groups.length > 0 && (
            <div style={{ borderTop: `2px solid ${palette.primary}` }}>
              {groups.map((g) => (
                <div key={g.title} style={{ display: 'grid', gridTemplateColumns: '140px minmax(0, 1fr)', gap: 14, padding: '10px 0', borderBottom: `1px solid ${palette.secondary}` }}>
                  <h4
                    style={{ margin: 0, fontFamily: fonts.heading, fontSize: 12.5, fontWeight: 700, lineHeight: 1.6, letterSpacing: '0.16em', textTransform: 'uppercase', color: palette.primary }}
                  >
                    {g.title}
                  </h4>
                  <FieldList
                    items={g.items}
                    gap={3}
                    nameStyle={{ fontSize: 18, fontWeight: 700, color: palette.ink, lineHeight: 1.35 }}
                    rowStyle={{ fontSize: 14, color: palette.muted, lineHeight: 1.4 }}
                    labelStyle={{ color: palette.ink }}
                  />
                </div>
              ))}
            </div>
          )}
          {v.submissionDate && <DateLine p={p} align="left" ruleWidth={COL_W} />}
        </footer>
      </div>
    </div>
  );
};
