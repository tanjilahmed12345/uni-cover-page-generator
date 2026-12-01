import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { hasBengali, textStyle } from '../shared/text';
import { InitialCap } from './InitialCap';
import { DateLine, DocType, PartyLines, UniName } from './parts';
import { filled, labelStyle, partyBy, partyTo } from './helpers';
import { DiamondRule } from '../shared/decor';
import { PAGE_W, logoShown } from '../shared/page';

const SIDE = 70;
const WIDTH = PAGE_W - SIDE * 2;
/** Width reserved for the hanging initial plus its gap. */
const CAP_COL = 114;

/** Manuscript: paper-toned page, running header and footer, drop cap on the project title. */
export const Manuscript: React.FC<LayoutProps> = (p) => {
  const { data, visibility: v, palette, fonts, overrides, logo } = p;
  const hasCode = v.courseCode && filled(data.courseCode);
  const hasCourseTitle = v.courseTitle && filled(data.courseTitle);
  const hasDoc = v.documentType && filled(data.documentType);
  const hasTitle = v.projectTitle && filled(data.projectTitle);
  const showHeader = hasCode || hasDoc;
  const parties = [
    { title: 'Submitted by', items: partyBy(p) },
    { title: 'Submitted to', items: partyTo(p) },
  ].filter((x) => x.items.length > 0);

  const title = data.projectTitle.trim();
  const chars = Array.from(title);
  const first = chars[0] ?? '';
  const rest = chars.slice(1).join('');
  const ts = textStyle(title, overrides.projectTitle, fonts, {
    size: 42,
    family: 'heading',
    weight: 400,
    width: WIDTH - CAP_COL,
    maxLines: 5,
    maxHeight: 250,
    charWidth: 0.52,
  });
  const size = ts.fontSize as number;
  const lineH = Math.round(size * 1.25);
  const capBox = lineH * 2;

  const hairline = (
    <div aria-hidden="true" style={{ borderTop: `1px solid ${palette.primary}`, paddingTop: 3 }}>
      <div style={{ borderTop: `1px solid ${palette.accent}` }} />
    </div>
  );

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        background: `radial-gradient(ellipse at 50% 45%, ${palette.paper} 0%, ${palette.paperAlt} 100%)`,
        fontVariantNumeric: 'oldstyle-nums',
        fontFeatureSettings: '"onum" 1',
        padding: `54px ${SIDE}px 52px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <header style={{ display: 'flex', flexDirection: 'column', gap: 10, minHeight: 0 }}>
        {showHeader && (
          <>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 24 }}>
              {hasCode ? (
                <span style={{ ...labelStyle(p, 13, palette.primary), letterSpacing: '0.16em' }}>
                  Course Code <span style={{ color: palette.ink, ...(hasBengali(data.courseCode) ? { letterSpacing: 'normal', textTransform: 'none' } : { letterSpacing: '0.08em' }) }}>{data.courseCode}</span>
                </span>
              ) : (
                <span />
              )}
              <DocType
                p={p}
                size={17}
                width={380}
                family="body"
                charWidth={0.5}
                style={{ fontStyle: 'italic', fontWeight: 400, color: palette.muted, textAlign: 'right', maxWidth: 400 }}
              />
            </div>
            {hairline}
          </>
        )}
      </header>

      <main style={{ display: 'flex', flexDirection: 'column', gap: 34, minHeight: 0 }}>
        {(v.universityName || logoShown(p)) && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center' }}>
            <Logo logo={logo} visible={v.logo} maxSize={108} />
            <UniName
              p={p}
              size={29}
              width={WIDTH}
              charWidth={0.62}
              weight={400}
              style={{ fontVariant: 'small-caps', letterSpacing: '0.08em' }}
            />
            <div style={{ paddingTop: 6 }}>
              <DiamondRule line={palette.accent} gem={palette.primary} width={170} />
            </div>
          </div>
        )}

        {hasTitle && (
          <div style={{ position: 'relative', paddingLeft: CAP_COL, minHeight: capBox, textAlign: 'left' }}>
            <InitialCap
              char={first}
              family={String(ts.fontFamily)}
              color={palette.primary}
              textSize={size}
              lineHeight={lineH}
            />
            <h2 aria-label={title} style={{ margin: 0, color: palette.ink, ...ts, lineHeight: `${lineH}px` }}>
              <span aria-hidden="true" style={{ position: 'absolute', visibility: 'hidden' }}>
                {first}
              </span>
              {rest}
            </h2>
          </div>
        )}

        {parties.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${parties.length}, minmax(0, 1fr))`, columnGap: 40 }}>
            {parties.map((x) => (
              <div key={x.title} style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span style={{ fontFamily: fonts.body, fontStyle: 'italic', fontSize: 17, color: palette.primary, borderBottom: `1px solid ${palette.accent}`, paddingBottom: 5 }}>
                  {x.title}
                </span>
                <PartyLines p={p} items={x.items} nameSize={19} rowSize={16} gap={2} />
              </div>
            ))}
          </div>
        )}
        <DateLine p={p} align="left" size={17} width={300} />
      </main>

      <footer style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {hasCourseTitle && (
          <>
            {hairline}
            <p style={{ margin: 0, textAlign: 'center', fontFamily: fonts.body, fontStyle: 'italic', fontSize: 18, color: palette.muted, lineHeight: 1.3, overflowWrap: 'anywhere' }}>
              Course Title: <span style={{ fontStyle: 'normal', color: palette.ink }}>{data.courseTitle}</span>
            </p>
          </>
        )}
      </footer>
    </div>
  );
};
