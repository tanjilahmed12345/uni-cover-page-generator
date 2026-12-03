import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { FieldList } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { Art, Course, DocType, Label, LOGO_MAX, ProjectTitle, UniName } from './parts';

const BAND = { x: 56, y: 60, w: 682, h: 184 };
const PAD = 12;
const GAP = 6;
const COLS = 12;
const ROWS = 5;
const CW_ = (BAND.w - 2 * PAD - (COLS - 1) * GAP) / COLS;
const RH = (BAND.h - 2 * PAD - (ROWS - 1) * GAP) / ROWS;
const W = 682;

/** Floorplan: [row, col, rowSpan, colSpan, heat 0-3]. Row 0-1 / cols 0-2 is the logo window. */
const CELLS: [number, number, number, number, number][] = [
  [0, 3, 1, 3, 1],
  [0, 6, 1, 3, 2],
  [0, 9, 1, 3, 0],
  [1, 3, 1, 2, 3],
  [1, 5, 1, 2, 1],
  [1, 7, 1, 2, 0],
  [1, 9, 1, 3, 2],
  [2, 0, 1, 3, 2],
  [2, 3, 1, 3, 0],
  [2, 6, 1, 3, 1],
  [2, 9, 1, 3, 3],
  [3, 0, 1, 4, 1],
  [3, 4, 1, 4, 2],
  [3, 8, 1, 4, 0],
  [4, 0, 1, 6, 0],
  [4, 6, 1, 2, 3],
  [4, 8, 1, 4, 1],
];

/** A CPU die floorplan across the top, then a datasheet-style layout: left-aligned text and a three-column spec table. */
export const CpuDie: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, data, logo, options } = p;
  const { showLogo } = layoutBits(v, logo);
  const heat = (h: number) => (h === 0 ? withAlpha(palette.primary, 0.1) : h === 1 ? withAlpha(palette.secondary, 0.3) : h === 2 ? withAlpha(palette.primary, 0.42) : withAlpha(palette.accent, 0.75));
  const cell = (r: number, c: number, rs: number, cs: number) => ({
    x: BAND.x + PAD + c * (CW_ + GAP),
    y: BAND.y + PAD + r * (RH + GAP),
    w: cs * CW_ + (cs - 1) * GAP,
    h: rs * RH + (rs - 1) * GAP,
  });
  const logoBox = cell(0, 0, 2, 3);
  const pins: number[] = Array.from({ length: 31 }, (_, i) => BAND.x + 16 + i * 21.8);
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const hair = withAlpha(palette.primary, 0.35);

  const cols: { key: string; label: string; body: React.ReactNode; w: string; rule?: boolean }[] = [];
  const list = (items: typeof by) => (
    <FieldList items={items} gap={3} nameStyle={{ fontSize: 16.5, fontWeight: 700, color: palette.ink, lineHeight: 1.3 }} rowStyle={{ fontSize: 13.5, color: palette.muted, lineHeight: 1.35 }} labelStyle={{ color: palette.ink }} />
  );
  if (by.length > 0) cols.push({ key: 'by', label: 'Submitted by', body: list(by), w: '1fr' });
  if (to.length > 0) cols.push({ key: 'to', label: 'Submitted to', body: list(to), w: '1fr' });
  if (v.submissionDate) {
    cols.push({
      key: 'date',
      label: 'Date',
      w: '0.62fr',
      rule: options.dateBorder,
      body: <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: palette.primary, lineHeight: 1.3, overflowWrap: 'anywhere' }}>{data.submissionDate}</p>,
    });
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        {pins.map((x) => (
          <g key={x}>
            <rect x={x - 2.5} y={BAND.y - 11} width={5} height={11} fill={palette.primary} />
            <rect x={x - 2.5} y={BAND.y + BAND.h} width={5} height={11} fill={palette.primary} />
          </g>
        ))}
        <rect x={BAND.x} y={BAND.y} width={BAND.w} height={BAND.h} rx={6} fill={palette.paperAlt} stroke={palette.primary} strokeWidth={2.5} />
        {CELLS.map(([r, c, rs, cs, h]) => {
          const b = cell(r, c, rs, cs);
          return <rect key={`${r}-${c}`} x={b.x} y={b.y} width={b.w} height={b.h} rx={2} fill={heat(h)} stroke={withAlpha(palette.primary, 0.55)} strokeWidth={1} />;
        })}
        <rect x={logoBox.x} y={logoBox.y} width={logoBox.w} height={logoBox.h} rx={2} fill={palette.paper} stroke={palette.primary} strokeWidth={1.5} />
        {!showLogo && (
          <g stroke={palette.primary} strokeWidth={1.5} fill="none">
            <rect x={logoBox.x + logoBox.w / 2 - 14} y={logoBox.y + logoBox.h / 2 - 14} width={28} height={28} />
            <rect x={logoBox.x + logoBox.w / 2 - 6} y={logoBox.y + logoBox.h / 2 - 6} width={12} height={12} fill={palette.accent} />
          </g>
        )}
        <path d={`M${BAND.x} ${BAND.y + 22} V${BAND.y} H${BAND.x + 22} Z`} fill={palette.accent} />
      </Art>
      {showLogo && (
        <div style={{ position: 'absolute', left: logoBox.x, top: logoBox.y, width: logoBox.w, height: logoBox.h, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Logo logo={logo} visible={v.logo} maxSize={Math.min(LOGO_MAX, logoBox.h - 10)} />
        </div>
      )}

      <div style={{ position: 'absolute', left: 56, top: 282, width: W, bottom: 56, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14, minHeight: 0 }}>
          <UniName p={p} width={W} size={32} maxLines={2} />
          <DocType p={p} variant="rules" maxWidth={W} size={13} style={{ alignSelf: 'stretch' }} />
          <div style={{ height: 4 }} />
          {v.projectTitle && <Label color={palette.muted}>Part no. / project</Label>}
          <ProjectTitle p={p} width={W - 4} size={42} maxHeight={200} maxLines={6} />
          <Course p={p} size={15} />
        </div>

        {cols.length > 0 && (
          <div style={{ borderTop: `2.5px solid ${palette.primary}`, display: 'grid', gridTemplateColumns: cols.map((c) => c.w).join(' ') }}>
            {cols.map((c, i) => (
              <div key={c.key} style={{ minWidth: 0, boxSizing: 'border-box', padding: i === 0 ? '12px 16px 4px 0' : '12px 16px 4px 16px', borderLeft: i > 0 ? `1px solid ${hair}` : undefined }}>
                <Label color={palette.primary} size={11.5} style={{ display: 'block', marginBottom: 8 }}>
                  {c.label}
                </Label>
                <div style={c.rule ? { borderTop: `2px solid ${palette.accent}`, paddingTop: 8 } : undefined}>{c.body}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
