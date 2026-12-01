import React from 'react';
import type { CoverPageData, VisibilityState } from '@/types/cover-page';
import { FieldList } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { PAGE_H, PAGE_W } from '../shared/page';

/** Wrapper for purely decorative SVG layers: ignored by the overflow checker because they may bleed. */
export const Decor: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    aria-hidden="true"
    data-allow-overflow
    style={{ position: 'absolute', top: 0, left: 0, width: PAGE_W, height: PAGE_H, overflow: 'hidden', pointerEvents: 'none', ...style }}
  >
    {children}
  </div>
);

interface PartiesProps {
  data: CoverPageData;
  visibility: VisibilityState;
  direction?: 'row' | 'column';
  gap?: number;
  titles?: [string, string];
  titleStyle?: React.CSSProperties;
  nameStyle?: React.CSSProperties;
  rowStyle?: React.CSSProperties;
  labelStyle?: React.CSSProperties;
  itemGap?: number;
  /** Style for each column, given its index and the number of visible columns. */
  columnStyle?: (index: number, count: number) => React.CSSProperties;
  style?: React.CSSProperties;
}

/** Submitted By / Submitted To columns with fully custom styling. Renders nothing when both are empty. */
export const Parties: React.FC<PartiesProps> = ({
  data,
  visibility,
  direction = 'row',
  gap = 24,
  titles = ['Submitted By', 'Submitted To'],
  titleStyle,
  nameStyle,
  rowStyle,
  labelStyle,
  itemGap = 4,
  columnStyle,
  style,
}) => {
  const columns = [
    { title: titles[0], items: buildSubmittedBy(data, visibility) },
    { title: titles[1], items: buildSubmittedTo(data, visibility) },
  ].filter((c) => c.items.length > 0);
  if (columns.length === 0) return null;
  return (
    <div style={{ display: 'flex', flexDirection: direction, gap, textAlign: 'left', ...style }}>
      {columns.map((col, i) => (
        <div key={col.title} style={{ flex: direction === 'row' ? 1 : undefined, minWidth: 0, ...columnStyle?.(i, columns.length) }}>
          <h4 style={{ margin: '0 0 8px', ...titleStyle }}>{col.title}</h4>
          <FieldList items={col.items} gap={itemGap} nameStyle={nameStyle} rowStyle={rowStyle} labelStyle={labelStyle} />
        </div>
      ))}
    </div>
  );
};

