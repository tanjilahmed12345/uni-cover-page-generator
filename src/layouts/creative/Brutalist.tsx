import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { fitFontSize, hasBengali, textStyle, trackingFor, upperFor } from '../shared/text';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { FieldList } from '../shared/fields';
import { displayWeight, headCw, outlinedText, readableOn } from './helpers';
import { PAGE_W, layoutBits } from '../shared/page';

const PAD = 34;
const BORDER = 6;
const INNER_W = PAGE_W - PAD * 2;
const LEFT_W = 470;

/** Brutalist blocks: thick black rules, oversized solid and outlined type, one loud accent colour. */
export const Brutalist: React.FC<LayoutProps> = ({ data, visibility: v, palette, fonts, overrides, logo, options }) => {
  const { showLogo } = layoutBits(v, logo);
  const weight = displayWeight(fonts, 800);
  const ink = palette.ink;
  const onAccent = readableOn(palette.accent, palette);
  const box = `${BORDER}px solid ${ink}`;
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const hasHeader = v.universityName || showLogo;
  const hasHero = v.courseCode || v.documentType || v.courseTitle;
  const heroRight = v.courseTitle;
  const heroLeftW = heroRight ? LEFT_W : INNER_W;

  // Sizes for the oversized texts, fitted by the same estimate textStyle uses.
  const codeCw = headCw(fonts, undefined, true) + 0.04;
  const codeSize = fitFontSize(data.courseCode, { maxSize: 150, minSize: 24, width: heroLeftW - 8, maxLines: 1, charWidth: hasBengali(data.courseCode) ? codeCw * 1.2 : codeCw });
  const typeSize = fitFontSize(data.documentType, { maxSize: 78, minSize: 20, width: heroLeftW - 8, maxLines: 3, charWidth: codeCw, lineHeight: 1.2, maxHeight: 160 });

  const courseTitleSize = fitFontSize(data.courseTitle, { maxSize: 26, minSize: 13, width: INNER_W - LEFT_W - 18 - 2 * BORDER - 32, maxLines: 5, charWidth: codeCw, lineHeight: 1.1 });

  const stripCss: React.CSSProperties = {
    background: ink,
    color: palette.paper,
    fontFamily: fonts.heading,
    fontWeight: weight === 400 ? 400 : 700,
    fontSize: 18,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    padding: '9px 14px',
    lineHeight: 1,
  };

  const partyCell = (title: string, items: typeof by, basis: string, last: boolean) => (
    <div style={{ flex: last ? 1 : `0 0 ${basis}`, minWidth: 0, boxSizing: 'border-box', border: box, marginLeft: last ? -BORDER : 0, background: palette.paper }}>
      <div style={stripCss}>{title}</div>
      <div style={{ padding: '12px 14px 14px' }}>
        <FieldList
          items={items}
          gap={4}
          nameStyle={{ fontSize: 18, fontWeight: 700, color: ink }}
          rowStyle={{ fontSize: 14, color: palette.muted }}
          labelStyle={{ color: ink }}
        />
      </div>
    </div>
  );

  const bothParties = by.length > 0 && to.length > 0;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: `${PAD}px ${PAD}px ${PAD}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 14,
        textAlign: 'left',
      }}
    >
      {/* Header strip: name block plus logo cell */}
      {hasHeader && (
        <header style={{ display: 'flex', alignItems: 'stretch' }}>
          {v.universityName && (
            <div style={{ flex: 1, minWidth: 0, border: box, borderBottomWidth: BORDER * 2, padding: '14px 18px', boxSizing: 'border-box', display: 'flex', alignItems: 'center' }}>
              <h1
                style={{
                  margin: 0,
                  color: ink,
                  ...trackingFor(data.universityName, '0.01em', true),
                  ...textStyle(data.universityName, overrides.universityName, fonts, {
                    size: 38,
                    minSize: 18,
                    family: 'heading',
                    weight,
                    width: INNER_W - 40 - (showLogo ? logo.width + 16 + BORDER * 2 : 0),
                    maxLines: 3,
                    lineHeight: 1.25,
                    charWidth: headCw(fonts, overrides.universityName, true) + 0.04,
                  }),
                }}
              >
                {data.universityName}
              </h1>
            </div>
          )}
          {showLogo && (
            <div style={{ border: box, borderLeftWidth: v.universityName ? 0 : BORDER, borderBottomWidth: BORDER * 2, padding: 8, background: palette.accent, display: 'flex', alignItems: 'center' }}>
              <Logo logo={logo} visible={v.logo} />
            </div>
          )}
        </header>
      )}

      {/* Hero: giant solid course code, outlined document type, accent block with the course title */}
      {hasHero && (
        <section style={{ display: 'flex', alignItems: 'stretch', gap: 0 }}>
          <div style={{ width: heroLeftW, flexShrink: 0, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 6 }}>
            {v.courseCode && (
              <span style={{ fontFamily: fonts.heading, fontWeight: weight === 400 ? 400 : 700, fontSize: 15, letterSpacing: '0.14em', textTransform: 'uppercase', color: palette.muted }}>
                Course Code
              </span>
            )}
            {v.courseCode && (
              <p
                style={{
                  margin: 0,
                  color: ink,
                  fontFamily: fonts.heading,
                  fontWeight: weight,
                  fontSize: codeSize,
                  lineHeight: 1.25,
                  ...trackingFor(data.courseCode, '-0.01em', true),
                  whiteSpace: 'nowrap',
                }}
              >
                {data.courseCode}
              </p>
            )}
            {v.documentType && (
              <h2
                style={{
                  margin: 0,
                  fontFamily: fonts.heading,
                  fontWeight: weight,
                  fontSize: typeSize,
                  lineHeight: 1.2,
                  ...trackingFor(data.documentType, '0.01em', true),
                  overflowWrap: 'anywhere',
                  padding: 3,
                  ...outlinedText(palette.paper, ink, typeSize > 60 ? 2.5 : 1.8),
                }}
              >
                {data.documentType}
              </h2>
            )}
          </div>
          {heroRight && (
            <div
              style={{
                flex: 1,
                minWidth: 0,
                marginLeft: 18,
                border: box,
                background: palette.accent,
                padding: '16px 16px 18px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                boxSizing: 'border-box',
              }}
            >
              <span style={{ fontFamily: fonts.heading, fontWeight: weight === 400 ? 400 : 700, fontSize: 15, letterSpacing: '0.14em', textTransform: 'uppercase', color: onAccent }}>
                Course Title
              </span>
              <span style={{ fontFamily: fonts.heading, fontWeight: weight, fontSize: courseTitleSize, lineHeight: 1.1, ...upperFor(data.courseTitle), color: onAccent, overflowWrap: 'anywhere' }}>
                {data.courseTitle}
              </span>
            </div>
          )}
        </section>
      )}

      {/* Title block */}
      {v.projectTitle && (
        <section style={{ background: palette.primary, borderBottom: `14px solid ${palette.accent}`, padding: '22px 24px 20px', boxSizing: 'border-box' }}>
          <h3
            style={{
              margin: 0,
              color: palette.onPrimary,
              ...upperFor(data.projectTitle),
              ...textStyle(data.projectTitle, overrides.projectTitle, fonts, {
                size: 56,
                minSize: 26,
                family: 'heading',
                weight,
                width: INNER_W - 48,
                maxLines: 5,
                maxHeight: 240,
                lineHeight: 1.25,
                charWidth: headCw(fonts, overrides.projectTitle, true) + 0.04,
              }),
            }}
          >
            {data.projectTitle}
          </h3>
        </section>
      )}

      {/* Parties, deliberately uneven widths */}
      {(by.length > 0 || to.length > 0) && (
        <section style={{ display: 'flex', alignItems: 'stretch' }}>
          {by.length > 0 && partyCell('Submitted by', by, bothParties ? '54%' : '100%', false)}
          {to.length > 0 && partyCell('Submitted to', to, bothParties ? '46%' : '100%', bothParties)}
        </section>
      )}

      {v.submissionDate && (
        <footer style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {options.dateBorder && <div style={{ height: 12, background: ink }} />}
          <div style={{ border: box, background: palette.accent, padding: '8px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, color: onAccent }}>
            <span style={{ fontFamily: fonts.heading, fontWeight: weight === 400 ? 400 : 700, fontSize: 18, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Submission Date</span>
            <span style={{ fontSize: 20, fontWeight: 700 }}>{data.submissionDate}</span>
          </div>
        </footer>
      )}
    </div>
  );
};
