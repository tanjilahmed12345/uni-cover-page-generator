import React from 'react';
import type { CoverPageData, VisibilityState } from '@/types/cover-page';
import type { Palette } from '../types';
import { FieldList } from './fields';
import { buildSubmittedBy, buildSubmittedTo } from './party';

interface Props {
  data: CoverPageData;
  visibility: VisibilityState;
  palette: Palette;
  /** Base font size in px for names and headings. Detail rows use 0.85x. */
  size?: number;
  borderColor?: string;
  style?: React.CSSProperties;
}

/**
 * Boxed two-column "Submitted By / Submitted To" block. Hides empty columns (and itself when both
 * are empty). Layouts that want a different structure can use buildSubmittedBy/To directly.
 */
export const PartyGrid: React.FC<Props> = ({ data, visibility, palette, size = 19, borderColor, style }) => {
  const by = buildSubmittedBy(data, visibility);
  const to = buildSubmittedTo(data, visibility);
  if (by.length === 0 && to.length === 0) return null;

  const border = borderColor ?? palette.accent;
  const columns = [
    { title: 'Submitted By:', items: by },
    { title: 'Submitted To:', items: to },
  ].filter((c) => c.items.length > 0);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
        border: `1px solid ${border}`,
        textAlign: 'left',
        ...style,
      }}
    >
      {columns.map((col, i) => (
        <div
          key={col.title}
          style={{ padding: 16, borderLeft: i > 0 ? `1px solid ${border}` : undefined, minWidth: 0 }}
        >
          <h4
            style={{
              margin: '0 0 10px',
              paddingBottom: 6,
              borderBottom: `1px solid ${border}`,
              fontSize: size,
              fontWeight: 700,
              color: palette.primary,
            }}
          >
            {col.title}
          </h4>
          <FieldList
            items={col.items}
            gap={5}
            nameStyle={{ fontSize: size, fontWeight: 600, color: palette.ink }}
            rowStyle={{ fontSize: Math.round(size * 0.85), color: palette.muted }}
            labelStyle={{ fontSize: Math.round(size * 0.8) }}
          />
        </div>
      ))}
    </div>
  );
};
