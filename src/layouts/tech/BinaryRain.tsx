import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { buildSubmittedBy, buildSubmittedTo, type FieldItem } from '../shared/party';
import { FieldList } from '../shared/fields';
import { Art, Course, DocType, Label, LOGO_MAX, ProjectTitle, UniName } from './parts';

const STRIP = 148;
const LEFT = 188;
const CONTENT_W = 794 - LEFT - 56;
const PITCH = 15;
const COLS = 9;

/** Small deterministic generator so the rain never changes between renders. */
function rng(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/** Falling bits drawn as shapes (rings and bars), so there is no font dependence and export is exact. */
function rain(ink: string, head: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const rand = rng(41);
  const rows = Math.floor(PAGE_H / PITCH);
  for (let c = 0; c < COLS; c += 1) {
    const x = 24 + c * 13.5;
    for (let stream = 0; stream < 2; stream += 1) {
      const h = Math.floor(rand() * 30) + (stream === 0 ? 14 : 50);
      const len = 16 + Math.floor(rand() * 28);
      for (let r = Math.max(0, h - len); r <= h && r < rows; r += 1) {
        const t = 1 - (h - r) / len;
        const y = r * PITCH + 12;
        const bit = rand() > 0.5;
        const op = Math.max(0.1, t * 0.85);
        const color = r === h ? head : withAlpha(ink, op);
        out.push(
          bit ? (
            <path key={`${c}-${stream}-${r}`} d={`M${x - 2} ${y - 3} L${x + 0.8} ${y - 6} V${y + 4}`} fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <ellipse key={`${c}-${stream}-${r}`} cx={x} cy={y - 1} rx={3} ry={4.3} fill="none" stroke={color} strokeWidth={1.4} />
          ),
        );
      }
    }
  }
  return out;
}

/** Left margin of falling binary on a tinted strip; content sits right of it, parties and date in a ruled table. */
export const BinaryRain: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, data, logo, options } = p;
  const { showLogo } = layoutBits(v, logo);
  const hair = withAlpha(palette.primary, 0.3);

  const rowsList: { label: string; body: React.ReactNode; accent?: boolean }[] = [];
  const addParty = (label: string, items: FieldItem[]) => {
    if (items.length === 0) return;
    rowsList.push({
      label,
      body: (
        <FieldList
          items={items}
          gap={3}
          nameStyle={{ fontSize: 17, fontWeight: 700, color: palette.ink, lineHeight: 1.3 }}
          rowStyle={{ fontSize: 14, color: palette.muted, lineHeight: 1.4 }}
          labelStyle={{ color: palette.ink }}
        />
      ),
    });
  };
  addParty('Submitted by', buildSubmittedBy(data, v));
  addParty('Submitted to', buildSubmittedTo(data, v));
  if (v.submissionDate) {
    rowsList.push({ label: 'Date', accent: options.dateBorder, body: <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: palette.primary, overflowWrap: 'anywhere' }}>{data.submissionDate}</p> });
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={0} y={0} width={STRIP} height={PAGE_H} fill={palette.paperAlt} />
        {rain(palette.secondary, palette.accent)}
        <rect x={STRIP} y={0} width={4} height={PAGE_H} fill={palette.primary} />
        {Array.from({ length: 24 }, (_, i) => (
          <line key={i} x1={STRIP + 4} y1={30 + i * 46} x2={STRIP + 12} y2={30 + i * 46} stroke={hair} strokeWidth={1.4} />
        ))}
      </Art>

      <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', padding: `56px 56px 56px ${LEFT}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={Math.min(LOGO_MAX, 88)} />}
          <UniName p={p} width={CONTENT_W} size={30} maxLines={2} style={{ paddingBottom: 4 }} />
          <DocType p={p} variant="tag" maxWidth={CONTENT_W} size={13} />
        </header>

        {(v.projectTitle || v.courseCode || v.courseTitle) && (
          <main style={{ display: 'flex', flexDirection: 'column', gap: 16, minHeight: 0 }}>
            {v.projectTitle && (
              <>
                <Label color={palette.muted} style={{ textTransform: 'none' }}>{'0x01 // project'}</Label>
                <ProjectTitle p={p} width={CONTENT_W - 4} size={36} maxHeight={225} maxLines={6} style={{ paddingBottom: 4 }} />
              </>
            )}
            <Course p={p} size={15} />
          </main>
        )}

        {rowsList.length > 0 && (
          <footer style={{ borderTop: `2px solid ${palette.primary}` }}>
            {rowsList.map((r, i) => (
              <div
                key={r.label}
                style={{
                  display: 'flex',
                  gap: 18,
                  padding: '13px 0',
                  borderTop: i > 0 ? (r.accent ? `2px solid ${palette.accent}` : `1px solid ${hair}`) : undefined,
                }}
              >
                <div style={{ width: 96, flexShrink: 0 }}>
                  <Label color={palette.primary} size={11.5}>{r.label}</Label>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>{r.body}</div>
              </div>
            ))}
          </footer>
        )}
      </div>
    </div>
  );
};
