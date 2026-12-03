import React from 'react';
import type { LayoutProps, Palette } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { FieldList } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { Course, DateLine, DocType, LOGO_MAX, ProjectTitle, UniName } from './parts';

const SIDE = 56;
const W = 794 - SIDE * 2;
const FH = 250;
const AX = 54; // y-axis x
const AY = FH - 38; // x-axis y
const PW = W - AX - 24; // plot width
const PH = AY - 22;

/** Logistic curve, a familiar S-shaped growth/response plot. */
const curve = (t: number) => 1 / (1 + Math.exp(-9 * (t - 0.5)));
const px = (t: number) => AX + t * PW;
const py = (v: number) => AY - 8 - v * (PH - 20);

/** Graph-paper figure: gridded plot area, axes with ticks and arrows, a fitted curve and scatter points with error bars. */
const Figure: React.FC<{ palette: Palette; font: string }> = ({ palette, font }) => {
  const minor = withAlpha(palette.secondary, 0.22);
  const major = withAlpha(palette.secondary, 0.45);
  const grid: React.ReactNode[] = [];
  for (let i = 0; i <= 30; i += 1) {
    const x = AX + (i * PW) / 30;
    grid.push(<line key={`v${i}`} x1={x} y1={AY - PH} x2={x} y2={AY} stroke={i % 5 === 0 ? major : minor} strokeWidth={1} />);
  }
  for (let j = 0; j <= 12; j += 1) {
    const y = AY - (j * PH) / 12;
    grid.push(<line key={`h${j}`} x1={AX} y1={y} x2={AX + PW} y2={y} stroke={j % 4 === 0 ? major : minor} strokeWidth={1} />);
  }
  let d = '';
  for (let i = 0; i <= 60; i += 1) {
    const t = i / 60;
    d += `${i ? 'L' : 'M'}${px(t).toFixed(1)} ${py(curve(t)).toFixed(1)} `;
  }
  const dots = [0.06, 0.15, 0.24, 0.33, 0.41, 0.49, 0.57, 0.65, 0.74, 0.83, 0.92];
  const ticks = [0, 1, 2, 3, 4, 5, 6];
  return (
    <svg aria-hidden="true" width={W} height={FH} viewBox={`0 0 ${W} ${FH}`} style={{ display: 'block', flexShrink: 0 }}>
      <rect x={AX} y={AY - PH} width={PW} height={PH} fill={withAlpha(palette.paperAlt, 0.55)} />
      {grid}
      <path d={d} fill="none" stroke={palette.primary} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
      {dots.map((t, i) => {
        const wob = Math.sin(i * 2.3 + 1) * 0.045;
        const y = py(curve(t) + wob);
        return (
          <g key={t}>
            <line x1={px(t)} y1={y - 11} x2={px(t)} y2={y + 11} stroke={palette.accent} strokeWidth={1.6} />
            <line x1={px(t) - 4} y1={y - 11} x2={px(t) + 4} y2={y - 11} stroke={palette.accent} strokeWidth={1.6} />
            <line x1={px(t) - 4} y1={y + 11} x2={px(t) + 4} y2={y + 11} stroke={palette.accent} strokeWidth={1.6} />
            <circle cx={px(t)} cy={y} r={4.6} fill={palette.paper} stroke={palette.accent} strokeWidth={2.4} />
          </g>
        );
      })}
      {/* axes with arrow heads */}
      <path d={`M${AX} ${AY} V${AY - PH - 6} M${AX} ${AY} H${AX + PW + 14}`} stroke={palette.ink} strokeWidth={2} fill="none" />
      <path d={`M${AX - 5} ${AY - PH + 2} L${AX} ${AY - PH - 10} L${AX + 5} ${AY - PH + 2} Z`} fill={palette.ink} />
      <path d={`M${AX + PW + 4} ${AY - 5} L${AX + PW + 16} ${AY} L${AX + PW + 4} ${AY + 5} Z`} fill={palette.ink} />
      {ticks.map((i) => {
        const x = AX + (i * PW) / 6;
        return (
          <g key={i}>
            <line x1={x} y1={AY} x2={x} y2={AY + 6} stroke={palette.ink} strokeWidth={1.6} />
            <text x={x} y={AY + 22} fontSize={12} fontFamily={font} textAnchor="middle" fill={palette.muted}>{i}</text>
          </g>
        );
      })}
      {[0, 0.5, 1].map((val) => (
        <g key={val}>
          <line x1={AX - 6} y1={py(val)} x2={AX} y2={py(val)} stroke={palette.ink} strokeWidth={1.6} />
          <text x={AX - 10} y={py(val) + 4} fontSize={12} fontFamily={font} textAnchor="end" fill={palette.muted}>{val}</text>
        </g>
      ))}
      <text x={AX + PW / 2} y={FH - 2} fontSize={13} fontStyle="italic" fontFamily={font} textAnchor="middle" fill={palette.muted}>t</text>
      <text x={AX + 12} y={AY - PH + 8} fontSize={13} fontStyle="italic" fontFamily={font} fill={palette.muted}>y</text>
    </svg>
  );
};

/** Journal-figure cover: ornament is a gridded plot with a fitted curve; the title is its caption and the parties a three-rule table. */
export const Graph: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, fonts, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const by = buildSubmittedBy(p.data, v);
  const to = buildSubmittedTo(p.data, v);
  const cols = [
    { title: 'Submitted By', items: by },
    { title: 'Submitted To', items: to },
  ].filter((c) => c.items.length > 0);
  const label: React.CSSProperties = { fontFamily: fonts.heading, fontSize: 13, fontWeight: 700, lineHeight: 1.6, letterSpacing: '0.14em', textTransform: 'uppercase', color: palette.primary };
  const hasCaption = v.projectTitle || v.courseCode || v.courseTitle;

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: `52px ${SIDE}px 56px`, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 28 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12, minWidth: 0, flex: 1 }}>
          <UniName p={p} width={showLogo ? W - LOGO_MAX - 30 : W} size={30} align="left" maxLines={2} />
          <DocType p={p} variant="plain" align="left" maxWidth={W - (showLogo ? LOGO_MAX + 30 : 0)} color={palette.muted} size={14} />
        </div>
        {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
      </header>

      <Figure palette={palette} font={fonts.body} />

      {hasCaption && (
        <section style={{ display: 'flex', gap: 18, alignItems: 'flex-start', borderTop: `2px solid ${palette.primary}`, paddingTop: 16 }}>
          <span style={{ ...label, flexShrink: 0, width: 80, whiteSpace: 'nowrap', paddingTop: 12, color: palette.primary }}>Fig. 1</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0, flex: 1 }}>
            <ProjectTitle p={p} width={W - 100} size={34} align="left" maxLines={5} maxHeight={150} />
            <Course p={p} align="left" size={16} />
          </div>
        </section>
      )}

      <div style={{ flex: 1, minHeight: 0 }} />

      {cols.length > 0 && (
        <section style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
          <span style={{ ...label, flexShrink: 0, width: 80, whiteSpace: 'nowrap', paddingTop: 14 }}>Table 1</span>
          <div style={{ flex: 1, minWidth: 0, borderTop: `2px solid ${palette.primary}`, borderBottom: `2px solid ${palette.primary}`, display: 'grid', gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))` }}>
            {cols.map((c, i) => (
              <div key={c.title} style={{ minWidth: 0, padding: i === 0 ? '12px 18px 14px 0' : '12px 0 14px 18px', borderLeft: i > 0 ? `1px solid ${palette.secondary}` : undefined }}>
                <h4 style={{ ...label, margin: '0 0 8px', paddingBottom: 6, borderBottom: `1px solid ${palette.secondary}`, fontSize: 12.5 }}>{c.title}</h4>
                <FieldList
                  items={c.items}
                  gap={3}
                  nameStyle={{ fontSize: 18, fontWeight: 700, color: palette.ink, lineHeight: 1.35 }}
                  rowStyle={{ fontSize: 14, color: palette.muted, lineHeight: 1.4 }}
                  labelStyle={{ color: palette.ink }}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {v.submissionDate && (
        <footer style={{ paddingLeft: 98 }}>
          <DateLine p={p} align="left" ruleWidth={W - 98} />
        </footer>
      )}
    </div>
  );
};
