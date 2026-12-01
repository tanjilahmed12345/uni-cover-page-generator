import React from 'react';
import type { FieldItem } from './party';

interface FieldProps {
  label?: string;
  value: string;
  /** Style for the whole row. */
  style?: React.CSSProperties;
  /** Style for the label span (colour, weight). */
  labelStyle?: React.CSSProperties;
  /** Label/value separator. Default ": ". */
  separator?: string;
  suffix?: string;
}

/** One "Label: value" row. Renders nothing when the value is empty. */
export const Field: React.FC<FieldProps> = ({ label, value, style, labelStyle, separator = ': ', suffix }) => {
  if (!value || value.trim() === '') return null;
  return (
    <p style={{ margin: 0, overflowWrap: 'anywhere', ...style }}>
      {label && <span style={{ fontWeight: 600, ...labelStyle }}>{label}{separator}</span>}
      {value}
      {suffix}
    </p>
  );
};

interface FieldListProps {
  items: FieldItem[];
  nameStyle?: React.CSSProperties;
  rowStyle?: React.CSSProperties;
  labelStyle?: React.CSSProperties;
  gap?: number;
}

/** Vertical list of FieldItems; names use `nameStyle`, other rows `rowStyle`. */
export const FieldList: React.FC<FieldListProps> = ({ items, nameStyle, rowStyle, labelStyle, gap = 4 }) => {
  if (items.length === 0) return null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap }}>
      {items.map((item) => (
        <Field
          key={item.key}
          label={item.label}
          value={item.value}
          suffix={item.suffix}
          style={item.isName ? nameStyle : rowStyle}
          labelStyle={labelStyle}
        />
      ))}
    </div>
  );
};
