import React from 'react';

/** Decorative SVG primitives. All sizes are px; colours are hex strings. */

type Corner = 'tl' | 'tr' | 'bl' | 'br';

const CORNER_TRANSFORM: Record<Corner, string> = {
  tl: '',
  tr: 'scale(-1,1) translate(-100,0)',
  bl: 'scale(1,-1) translate(0,-100)',
  br: 'scale(-1,-1) translate(-100,-100)',
};

const CORNER_POSITION: Record<Corner, React.CSSProperties> = {
  tl: { top: 0, left: 0 },
  tr: { top: 0, right: 0 },
  bl: { bottom: 0, left: 0 },
  br: { bottom: 0, right: 0 },
};

interface CornerProps {
  corner: Corner;
  size?: number;
  color: string;
  /** 'bracket' = L-shaped frame corner, 'flourish' = curled ornament, 'triangle' = solid wedge. */
  variant?: 'bracket' | 'flourish' | 'triangle';
  /** Offset from the parent's edge in px. Parent must be position: relative/absolute. */
  inset?: number;
  strokeWidth?: number;
}

/** Corner ornament positioned absolutely in the nearest positioned ancestor. */
export const CornerOrnament: React.FC<CornerProps> = ({
  corner,
  size = 80,
  color,
  variant = 'bracket',
  inset = 0,
  strokeWidth = 3,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    aria-hidden="true"
    style={{ position: 'absolute', margin: inset, ...CORNER_POSITION[corner] }}
  >
    <g transform={CORNER_TRANSFORM[corner]} fill="none" stroke={color} strokeWidth={strokeWidth * (100 / size)} strokeLinecap="round">
      {variant === 'bracket' && (
        <>
          <path d="M4 96 V4 H96" />
          <path d="M16 96 V16 H96" strokeWidth={(strokeWidth * (100 / size)) / 2} />
        </>
      )}
      {variant === 'flourish' && (
        <>
          <path d="M4 96 V30 C4 14 14 4 30 4 H96" />
          <path d="M18 96 V40 C18 28 28 18 40 18 H96" strokeWidth={(strokeWidth * (100 / size)) / 2} />
          <circle cx="30" cy="30" r="4" fill={color} stroke="none" />
        </>
      )}
      {variant === 'triangle' && <path d="M0 0 H100 L0 100 Z" fill={color} stroke="none" />}
    </g>
  </svg>
);

interface RuleProps {
  color: string;
  thickness?: number;
  variant?: 'solid' | 'double' | 'dotted' | 'dashed';
  width?: number | string;
  style?: React.CSSProperties;
}

/** Horizontal rule. */
export const Rule: React.FC<RuleProps> = ({ color, thickness = 1, variant = 'solid', width = '100%', style }) => {
  if (variant === 'double') {
    return (
      <div aria-hidden="true" style={{ width, borderTop: `${thickness * 3}px double ${color}`, ...style }} />
    );
  }
  return (
    <div
      aria-hidden="true"
      style={{
        width,
        height: 0,
        borderTop: `${thickness}px ${variant === 'solid' ? 'solid' : variant} ${color}`,
        ...style,
      }}
    />
  );
};

interface DotRuleProps {
  color: string;
  dotColor?: string;
  thickness?: number;
  dotSize?: number;
  style?: React.CSSProperties;
}

/** Line - dot - line divider. */
export const DotRule: React.FC<DotRuleProps> = ({ color, dotColor, thickness = 1, dotSize = 8, style }) => (
  <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', ...style }}>
    <div style={{ flex: 1, height: thickness, background: color }} />
    <div style={{ width: dotSize, height: dotSize, borderRadius: '50%', background: dotColor ?? color }} />
    <div style={{ flex: 1, height: thickness, background: color }} />
  </div>
);

interface WaveProps {
  color: string;
  /** Rendered height in px; width always fills the parent. */
  height?: number;
  /** Mirror vertically so the wave hangs from the top edge. */
  flip?: boolean;
  /** Number of crests across the width. */
  crests?: number;
  style?: React.CSSProperties;
}

/** Full-width wave band, intended for the top or bottom of the page. */
export const Wave: React.FC<WaveProps> = ({ color, height = 120, flip = false, crests = 3, style }) => {
  const w = 1200;
  const step = w / crests;
  // Sine-like crest line built from one quadratic curve plus smooth reflections.
  let d = `M0 60 Q${step / 4} 0 ${step / 2} 60`;
  for (let i = 0; i < crests * 2 - 1; i += 1) d += ` T${(i + 2) * (step / 2)} 60`;
  d += ` V120 H0 Z`;
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${w} 120`}
      preserveAspectRatio="none"
      width="100%"
      height={height}
      style={{ display: 'block', transform: flip ? 'scaleY(-1)' : undefined, ...style }}
    >
      <path d={d} fill={color} />
    </svg>
  );
};

interface DotsProps {
  color: string;
  rows?: number;
  cols?: number;
  gap?: number;
  size?: number;
  style?: React.CSSProperties;
}

/** Grid of dots, positioned by the caller through `style`. */
export const Dots: React.FC<DotsProps> = ({ color, rows = 5, cols = 5, gap = 14, size = 4, style }) => {
  const width = (cols - 1) * gap + size;
  const height = (rows - 1) * gap + size;
  return (
    <svg aria-hidden="true" width={width} height={height} style={{ display: 'block', ...style }}>
      {Array.from({ length: rows * cols }, (_, i) => (
        <circle key={i} cx={(i % cols) * gap + size / 2} cy={Math.floor(i / cols) * gap + size / 2} r={size / 2} fill={color} />
      ))}
    </svg>
  );
};

/** Line - diamond - line ornament. */
export const DiamondRule: React.FC<{ line: string; gem: string; width?: number; style?: React.CSSProperties }> = ({
  line,
  gem,
  width = 200,
  style,
}) => (
  <svg aria-hidden="true" width={width} height={14} viewBox={`0 0 ${width} 14`} style={{ display: 'block', flexShrink: 0, ...style }}>
    <line x1={0} y1={7} x2={width / 2 - 14} y2={7} stroke={line} strokeWidth={1} />
    <line x1={width / 2 + 14} y1={7} x2={width} y2={7} stroke={line} strokeWidth={1} />
    <rect x={width / 2 - 5} y={2} width={10} height={10} transform={`rotate(45 ${width / 2} 7)`} fill={gem} />
    <circle cx={width / 2 - 14} cy={7} r={1.8} fill={gem} />
    <circle cx={width / 2 + 14} cy={7} r={1.8} fill={gem} />
  </svg>
);
