import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { DSpark, DStar, Course, DateLine, DocType, PartyBlock, ProjectTitle, UniName, partyColumns, r1, tint } from './parts';

type Knob = { pos: number; dir: 1 | -1 };
interface Edges {
  top?: Knob[];
  right?: Knob[];
  bottom?: Knob[];
  left?: Knob[];
}

const DEPTH = 17;
const NECK = 7;
const HEAD = 12;

/** Closed path of a w x h puzzle piece. `pos` is measured left-to-right / top-to-bottom; dir 1 = knob out, -1 = notch. */
function puzzlePath(w: number, h: number, e: Edges): string {
  const edge = (len: number, knobs: Knob[], map: (u: number, v: number) => [number, number], reversed: boolean): string => {
    const list = knobs.map((k) => ({ c: (reversed ? 1 - k.pos : k.pos) * len, dir: k.dir })).sort((a, b) => a.c - b.c);
    const pt = (u: number, v: number) => {
      const [x, y] = map(u, v);
      return `${r1(x)} ${r1(y)}`;
    };
    let d = '';
    for (const { c, dir } of list) {
      const q = dir * DEPTH;
      d += ` L${pt(c - NECK, 0)}`;
      d += ` C${pt(c - NECK, q * 0.5)} ${pt(c - HEAD, q * 0.35)} ${pt(c - HEAD, q * 0.7)}`;
      d += ` C${pt(c - HEAD, q * 1.15)} ${pt(c + HEAD, q * 1.15)} ${pt(c + HEAD, q * 0.7)}`;
      d += ` C${pt(c + HEAD, q * 0.35)} ${pt(c + NECK, q * 0.5)} ${pt(c + NECK, 0)}`;
    }
    return `${d} L${pt(len, 0)}`;
  };
  let d = 'M0 0';
  d += edge(w, e.top ?? [], (u, v) => [u, -v], false);
  d += edge(h, e.right ?? [], (u, v) => [w + v, u], false);
  d += edge(w, e.bottom ?? [], (u, v) => [w - u, h + v], true);
  d += edge(h, e.left ?? [], (u, v) => [-v, h - u], true);
  return `${d} Z`;
}

interface PieceProps {
  w: number;
  h: number;
  edges: Edges;
  fill: string;
  stroke: string;
  children?: React.ReactNode;
  pad?: number;
  style?: React.CSSProperties;
}

const Piece: React.FC<PieceProps> = ({ w, h, edges, fill, stroke, children, pad = 28, style }) => {
  return (
    <div style={{ position: 'relative', width: w, height: h, flexShrink: 0, boxSizing: 'border-box', padding: pad, ...style }}>
      <svg aria-hidden="true" data-allow-overflow width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }}>
        <path d={puzzlePath(w, h, edges)} fill={fill} stroke={stroke} strokeWidth={2.5} strokeLinejoin="round" />
      </svg>
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0 }}>{children}</div>
    </div>
  );
};

const X = 56;
const W = PAGE_W - 2 * X;
const GAP = 12;
const HALF = (W - GAP) / 2;

/** Interlocking jigsaw pieces in a grid, each holding one group of fields. */
export const Puzzle: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const stroke = palette.ink;
  const cols = partyColumns(p);
  const byCol = cols.find((c) => c.key === 'by');
  const toCol = cols.find((c) => c.key === 'to');
  const posLeft = HALF / 2 / W;
  const posRight = (HALF + GAP + HALF / 2) / W;

  const fills = {
    uni: tint(palette.secondary, palette, 0.7),
    title: tint(palette.accent, palette, 0.65),
    by: tint(palette.primary, palette, 0.82),
    to: tint(palette.secondary, palette, 0.55),
    date: tint(palette.accent, palette, 0.45),
    deco: palette.primary,
  };

  const partyPiece = (col: typeof byCol, fill: string, edges: Edges) => (
    <Piece w={HALF} h={290} edges={edges} fill={fill} stroke={stroke} pad={26}>
      {col && <PartyBlock p={p} col={col} nameSize={17} rowSize={14} rowColor={palette.ink} labelSize={22} />}
    </Piece>
  );

  const uniW = W - 2 * 30 - (showLogo ? 96 : 0);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', padding: `60px ${X}px 57px`, display: 'flex', flexDirection: 'column', gap: GAP }}>
      <Piece
        w={W}
        h={210}
        edges={{ bottom: [{ pos: 0.5, dir: 1 }] }}
        fill={fills.uni}
        stroke={stroke}
        pad={30}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '100%', justifyContent: 'center' }}>
          {(v.universityName || showLogo) && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              {showLogo && <Logo logo={logo} visible={v.logo} maxSize={80} />}
              <UniName p={p} width={uniW} size={32} align="left" color={palette.primary} />
            </div>
          )}
          <DocType p={p} align="left" size={20} color={palette.ink} style={{ alignSelf: 'flex-start', background: palette.paper, padding: '2px 16px', borderRadius: 20, border: `2px solid ${stroke}` }} />
        </div>
      </Piece>

      <Piece w={W} h={360} edges={{ top: [{ pos: 0.5, dir: -1 }], bottom: [{ pos: posLeft, dir: -1 }, { pos: posRight, dir: 1 }] }} fill={fills.title} stroke={stroke} pad={36}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, height: '100%', justifyContent: 'center', alignItems: 'center' }}>
          <ProjectTitle p={p} width={W - 72} size={44} maxHeight={200} color={palette.primary} />
          {v.projectTitle && hasCourse && <div style={{ width: 80, borderTop: `4px dotted ${palette.primary}` }} />}
          <Course p={p} size={17} />
        </div>
      </Piece>

      <div style={{ display: 'flex', gap: GAP }}>
        {partyPiece(byCol, fills.by, { top: [{ pos: 0.5, dir: 1 }], right: [{ pos: 0.5, dir: 1 }], bottom: [{ pos: 0.5, dir: -1 }] })}
        {partyPiece(toCol, fills.to, { top: [{ pos: 0.5, dir: -1 }], left: [{ pos: 0.5, dir: -1 }], bottom: [{ pos: 0.5, dir: 1 }] })}
      </div>

      <div style={{ display: 'flex', gap: GAP }}>
        <Piece w={HALF} h={110} edges={{ top: [{ pos: 0.5, dir: 1 }], right: [{ pos: 0.5, dir: 1 }] }} fill={fills.date} stroke={stroke} pad={16}>
          <div style={{ display: 'flex', height: '100%', alignItems: 'center' }}>
            <DateLine p={p} align="left" size={17} ruleWidth="100%" style={{ flex: 1 }} />
          </div>
        </Piece>
        <Piece w={HALF} h={110} edges={{ top: [{ pos: 0.5, dir: -1 }], left: [{ pos: 0.5, dir: -1 }] }} fill={fills.deco} stroke={stroke} pad={0}>
          <svg aria-hidden="true" width="100%" height="100%" viewBox="0 0 335 110" style={{ display: 'block' }}>
            <DStar x={120} y={56} c1={palette.accent} c2={palette.onPrimary} s={1.4} w={3} rot={-10} />
            <DSpark x={190} y={34} c1={palette.onPrimary} s={0.9} />
            <DStar x={226} y={70} c1="none" c2={palette.onPrimary} s={0.8} w={3} rot={14} />
          </svg>
        </Piece>
      </div>
    </div>
  );
};
