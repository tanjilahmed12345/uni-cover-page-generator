import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { textStyle } from '../shared/text';
import { buildSubmittedBy, buildSubmittedTo, type FieldItem } from '../shared/party';
import { Decor } from './common';
import { headCw, labelFont } from './helpers';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';

const FRAME = 22;
const PAD = 58;
const CONTENT_W = PAGE_W - PAD * 2;
const BLOCK_W = 500;
const LABEL_W = 112;
const PARTY_LABELS: Record<string, string> = {
  submittedByName: 'Name',
  submittedToName: 'Name',
  submittedToDesignation: 'Designation',
  submittedToDepartment: 'Department',
  submittedToUniversity: 'University',
};

/** Blueprint sheet: fine grid, drawing frame with zone ticks and an engineering-style title block. */
export const Blueprint: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const { showLogo } = layoutBits(v, logo);
  const mono = labelFont(fonts);
  const minor = mix(palette.paper, palette.ink, 0.1);
  const major = mix(palette.paper, palette.ink, 0.22);
  const line = mix(palette.paper, palette.ink, 0.85);
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const hasCourse = v.courseCode || v.courseTitle;
  const hasBlock = v.documentType || hasCourse || by.length > 0 || to.length > 0 || v.submissionDate;
  const hasHeader = v.universityName || showLogo;

  const cell: React.CSSProperties = { padding: '6px 10px', minWidth: 0, overflowWrap: 'anywhere' };
  const labelCss: React.CSSProperties = {
    ...cell,
    width: LABEL_W,
    flexShrink: 0,
    boxSizing: 'border-box',
    borderRight: `1px solid ${line}`,
    fontFamily: mono,
    fontSize: 10.5,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: palette.muted,
    display: 'flex',
    alignItems: 'center',
  };
  const rowCss: React.CSSProperties = { display: 'flex', borderTop: `1px solid ${line}` };
  const valueCss: React.CSSProperties = { ...cell, flex: 1, fontSize: 13.5, color: palette.ink, display: 'flex', alignItems: 'center' };

  const partyRows = (items: FieldItem[]) =>
    items.map((item) => (
      <div key={item.key} style={rowCss}>
        <div style={labelCss}>{PARTY_LABELS[item.key] ?? item.label ?? 'Name'}</div>
        <div style={{ ...valueCss, fontWeight: item.isName ? 700 : 400 }}>
          {item.value}
        </div>
      </div>
    ));

  const strip = (text: string, first: boolean) => (
    <div
      style={{
        ...rowCss,
        borderTop: first ? 'none' : rowCss.borderTop,
        padding: '4px 10px',
        background: palette.primary,
        color: palette.onPrimary,
        fontFamily: mono,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
      }}
    >
      {text}
    </div>
  );

  // Zone ticks along the frame edges, like the margin marks on a drawing sheet.
  const ticks: React.ReactNode[] = [];
  for (let i = 1; i < 8; i += 1) {
    const x = (PAGE_W / 8) * i;
    ticks.push(<line key={`tx${i}`} x1={x} y1={FRAME} x2={x} y2={FRAME + 10} stroke={line} strokeWidth={1.5} />);
    ticks.push(<line key={`bx${i}`} x1={x} y1={PAGE_H - FRAME} x2={x} y2={PAGE_H - FRAME - 10} stroke={line} strokeWidth={1.5} />);
  }
  for (let i = 1; i < 11; i += 1) {
    const y = (PAGE_H / 11) * i;
    ticks.push(<line key={`ly${i}`} x1={FRAME} y1={y} x2={FRAME + 10} y2={y} stroke={line} strokeWidth={1.5} />);
    ticks.push(<line key={`ry${i}`} x1={PAGE_W - FRAME} y1={y} x2={PAGE_W - FRAME - 10} y2={y} stroke={line} strokeWidth={1.5} />);
  }
  const gridLines: React.ReactNode[] = [];
  for (let x = 0; x <= PAGE_W; x += 20) gridLines.push(<line key={`gx${x}`} x1={x} y1={0} x2={x} y2={PAGE_H} stroke={x % 100 === 0 ? major : minor} strokeWidth={1} />);
  for (let y = 0; y <= PAGE_H; y += 20) gridLines.push(<line key={`gy${y}`} x1={0} y1={y} x2={PAGE_W} y2={y} stroke={y % 100 === 0 ? major : minor} strokeWidth={1} />);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Decor>
        <svg width={PAGE_W} height={PAGE_H} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} style={{ display: 'block' }}>
          {gridLines}
          <rect x={FRAME} y={FRAME} width={PAGE_W - FRAME * 2} height={PAGE_H - FRAME * 2} fill="none" stroke={line} strokeWidth={2.5} />
          <rect x={FRAME + 8} y={FRAME + 8} width={PAGE_W - FRAME * 2 - 16} height={PAGE_H - FRAME * 2 - 16} fill="none" stroke={line} strokeWidth={1} />
          {ticks}
          {/* Orthographic-style figure: square, circle, centre lines and a dimension line (bottom left). */}
          <g fill="none" stroke={line} strokeWidth={1.5} transform={`translate(${PAD + 14} ${PAGE_H - 300})`}>
            <rect x={0} y={0} width={150} height={150} />
            <circle cx={75} cy={75} r={50} />
            <circle cx={75} cy={75} r={20} />
            <line x1={-14} y1={75} x2={164} y2={75} strokeDasharray="14 4 3 4" stroke={palette.secondary} />
            <line x1={75} y1={-14} x2={75} y2={164} strokeDasharray="14 4 3 4" stroke={palette.secondary} />
            <path d="M0 178 H150 M0 170 V186 M150 170 V186" />
            <path d="M0 178 l10 -4 v8 z M150 178 l-10 -4 v8 z" fill={line} />
          </g>
        </svg>
      </Decor>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `${PAD}px ${PAD}px ${PAD - 8}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 18,
          textAlign: 'left',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          {hasHeader && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, borderBottom: `2px solid ${line}`, paddingBottom: 16 }}>
              {v.universityName && (
                <h1
                  style={{
                    margin: 0,
                    minWidth: 0,
                    color: palette.primary,
                    textTransform: 'uppercase',
                    letterSpacing: '0.02em',
                    ...textStyle(data.universityName, overrides.universityName, fonts, {
                      size: 28,
                      family: 'heading',
                      weight: 700,
                      width: showLogo ? CONTENT_W - 24 - 140 : CONTENT_W,
                      maxLines: 3,
                      charWidth: headCw(fonts, overrides.universityName, true),
                    }),
                  }}
                >
                  {data.universityName}
                </h1>
              )}
              <Logo logo={logo} visible={v.logo} />
            </div>
          )}

          {v.projectTitle && (
            <div style={{ position: 'relative', border: `2px solid ${line}`, padding: '34px 28px 28px', marginTop: 4 }}>
              <span
                style={{
                  position: 'absolute',
                  top: -11,
                  left: 20,
                  padding: '0 8px',
                  background: palette.paper,
                  fontFamily: mono,
                  fontSize: 11,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: palette.secondary,
                }}
              >
                Project title
              </span>
              <h3
                style={{
                  margin: 0,
                  color: palette.primary,
                  ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                    size: 32,
                    family: 'heading',
                    weight: 700,
                    width: CONTENT_W - 60,
                    maxLines: 5,
                    maxHeight: 220,
                    charWidth: headCw(fonts, overrides.projectTitle),
                  }),
                }}
              >
                {data.projectTitle}
              </h3>
            </div>
          )}
        </header>

        {hasBlock && (
          <div style={{ alignSelf: 'flex-end', width: BLOCK_W, border: `2px solid ${line}`, background: palette.paper }}>
            {v.documentType && (
              <div style={{ ...cell, padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: palette.muted }}>Document</span>
                <span
                  style={{
                    fontFamily: fonts.heading,
                    fontSize: 20,
                    fontWeight: 700,
                    color: palette.primary,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    lineHeight: 1.2,
                    overflowWrap: 'anywhere',
                  }}
                >
                  {data.documentType}
                </span>
              </div>
            )}
            {v.courseCode && (
              <div style={{ ...rowCss, borderTop: v.documentType ? rowCss.borderTop : 'none' }}>
                <div style={labelCss}>Course Code</div>
                <div style={{ ...valueCss, fontWeight: 700 }}>{data.courseCode}</div>
              </div>
            )}
            {v.courseTitle && (
              <div style={{ ...rowCss, borderTop: v.documentType || v.courseCode ? rowCss.borderTop : 'none' }}>
                <div style={labelCss}>Course Title</div>
                <div style={valueCss}>{data.courseTitle}</div>
              </div>
            )}
            {by.length > 0 && (
              <>
                {strip('Submitted by', !(v.documentType || hasCourse))}
                {partyRows(by)}
              </>
            )}
            {to.length > 0 && (
              <>
                {strip('Submitted to', !(v.documentType || hasCourse || by.length > 0))}
                {partyRows(to)}
              </>
            )}
            {v.submissionDate && (
              <div style={{ ...rowCss, ...(options.dateBorder ? { borderTop: `3px double ${line}` } : {}), ...(!(v.documentType || hasCourse || by.length || to.length) ? { borderTop: 'none' } : {}) }}>
                <div style={labelCss}>Date</div>
                <div style={{ ...valueCss, fontWeight: 700 }}>{data.submissionDate}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
