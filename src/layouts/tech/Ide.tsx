import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { buildSubmittedBy, buildSubmittedTo, type FieldItem } from '../shared/party';
import { textStyle, trackingFor } from '../shared/text';
import { CW, MONO } from './parts';

const EDITOR_W = 698 - 134 - 2; // window minus sidebar and border
const TEXT_W = EDITOR_W - 36 - 44 - 12; // minus padding, gutter and gap

/** Code editor window: sidebar with the logo, line-numbered code whose string tokens hold the fields. */
export const Ide: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, data, logo, fonts, overrides, options } = p;
  const { showLogo } = layoutBits(v, logo);
  const kw = palette.primary;
  const str = palette.ink;
  const com = palette.muted;
  const punct = palette.secondary;

  /** One code line. The number is injected by `Lines` (so React double-renders cannot skip numbers). */
  const Row: React.FC<{ children: React.ReactNode; num?: number; active?: boolean; indent?: number; style?: React.CSSProperties }> = ({ children, num, active, indent = 0, style }) => {
    return (
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', background: active ? withAlpha(palette.accent, 0.14) : undefined, padding: '0 18px', ...style }}>
        <span style={{ width: 32, flexShrink: 0, textAlign: 'right', fontFamily: MONO, fontSize: 12, lineHeight: '21px', color: com }}>{num}</span>
        <div style={{ flex: 1, minWidth: 0, paddingLeft: indent * 18, fontFamily: MONO, fontSize: 13.5, lineHeight: '21px', color: str }}>{children}</div>
      </div>
    );
  };
  const flatten = (nodes: React.ReactNode): React.ReactElement[] => {
    const out: React.ReactElement[] = [];
    React.Children.forEach(nodes, (c) => {
      if (!React.isValidElement(c)) return;
      if (c.type === React.Fragment) out.push(...flatten((c.props as { children?: React.ReactNode }).children));
      else out.push(c);
    });
    return out;
  };
  const Lines: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    let count = 0;
    return (
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        {flatten(children).map((c, i) => (c.type === Row ? React.cloneElement(c as React.ReactElement<{ num?: number }>, { key: i, num: ++count }) : React.cloneElement(c, { key: i })))}
      </div>
    );
  };
  const K: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: kw, fontWeight: 700 }}>{children}</span>;
  const P: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: punct }}>{children}</span>;
  const Comment: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: com }}>{children}</span>;
  const gap = <div style={{ flex: '1 1 6px', minHeight: 3, maxHeight: 30 }} />;
  const KV: React.FC<{ k: string; value: string; comma?: boolean; strong?: boolean }> = ({ k, value, comma, strong }) => (
    <div style={{ display: 'flex' }}>
      <span style={{ color: kw, flexShrink: 0, whiteSpace: 'pre' }}>{k}</span>
      <span style={{ color: punct, flexShrink: 0, whiteSpace: 'pre' }}>{': '}</span>
      <span style={{ minWidth: 0, overflowWrap: 'anywhere', ...(strong ? { fontWeight: 700, fontSize: 16 } : {}) }}>{`"${value}"${comma ? ',' : ''}`}</span>
    </div>
  );
  const keyOf = (i: FieldItem) => i.key.replace(/^submitted(By|To)/, '').replace(/^./, (c) => c.toLowerCase());
  const objectRows = (name: string, items: FieldItem[]) => (
    <>
      <Row>
        <K>const</K> {name} <P>= {'{'}</P>
      </Row>
      {items.map((it, i) => (
        <Row key={it.key} indent={1}>
          <KV k={keyOf(it)} value={it.value} comma={i < items.length - 1} strong={it.isName} />
        </Row>
      ))}
      <Row>
        <P>{'};'}</P>
      </Row>
    </>
  );
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: 48, background: palette.paper }}>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', border: `1.5px solid ${palette.primary}`, borderRadius: 10, overflow: 'hidden', boxShadow: `7px 7px 0 ${withAlpha(palette.primary, 0.16)}` }}>
        <div style={{ height: 34, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 7, padding: '0 14px', background: palette.primary }}>
          {[0.9, 0.6, 0.35].map((a) => (
            <span key={a} style={{ width: 11, height: 11, borderRadius: 6, background: withAlpha(palette.onPrimary, a) }} />
          ))}
          <span style={{ flex: 1, textAlign: 'center', marginRight: 40, fontFamily: MONO, fontSize: 12, color: palette.onPrimary, fontWeight: 600 }}>cover.tsx - workspace</span>
        </div>
        <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>
          <aside style={{ width: 134, flexShrink: 0, boxSizing: 'border-box', background: palette.paperAlt, borderRight: `1.5px solid ${withAlpha(palette.primary, 0.4)}`, padding: '20px 14px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {showLogo && <Logo logo={logo} visible={v.logo} maxSize={72} />}
            <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: '0.14em', color: palette.muted, fontWeight: 700 }}>EXPLORER</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontFamily: MONO, fontSize: 12, color: palette.muted }}>
              <span>v src</span>
              <span style={{ marginLeft: 12, color: palette.ink, fontWeight: 700, background: withAlpha(palette.accent, 0.3), padding: '1px 5px', borderRadius: 3 }}>cover.tsx</span>
              <span style={{ marginLeft: 12 }}>refs.bib</span>
              <span style={{ marginLeft: 12 }}>notes.md</span>
              <span>&gt; assets</span>
            </div>
          </aside>
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
            <div style={{ height: 34, flexShrink: 0, background: palette.paperAlt, display: 'flex', alignItems: 'flex-end' }}>
              <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 600, color: palette.ink, background: palette.paper, padding: '8px 16px', borderTop: `3px solid ${palette.accent}` }}>cover.tsx</span>
            </div>
            <div style={{ flex: 1, minHeight: 0, boxSizing: 'border-box', background: palette.paper, padding: '18px 0 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <Lines>
                <Row>
                  <Comment>{'// cover page, generated'}</Comment>
                </Row>
                {v.universityName && (
                  <>
                    {gap}
                    <Row>
                      <K>const</K> university <P>=</P>
                    </Row>
                    <Row indent={1}>
                      <h1 style={{ margin: 0, color: kw, ...textStyle(data.universityName, overrides.universityName, fonts, { size: 24, family: 'heading', weight: 700, width: TEXT_W - 18, maxLines: 2, charWidth: CW }), lineHeight: 1.3, overflowWrap: 'anywhere' }}>
                        &quot;{data.universityName}&quot;
                      </h1>
                    </Row>
                  </>
                )}
                {v.documentType && (
                  <>
                    {gap}
                    <Row>
                      <K>export default</K> <P>(</P>
                    </Row>
                    <Row indent={1}>
                      <h2 style={{ margin: 0, fontFamily: fonts.heading, fontSize: 14.5, fontWeight: 700, lineHeight: 1.45, color: str, overflowWrap: 'anywhere', ...trackingFor(data.documentType, '0.1em', true) }}>{data.documentType}</h2>
                    </Row>
                    <Row>
                      <P>)</P>
                    </Row>
                  </>
                )}
                {(v.courseCode || v.courseTitle) && (
                  <>
                    {gap}
                    <Row>
                      <K>const</K> course <P>= {'{'}</P>
                    </Row>
                    {v.courseCode && (
                      <Row indent={1}>
                        <KV k="code" value={data.courseCode} comma />
                      </Row>
                    )}
                    {v.courseTitle && (
                      <Row indent={1}>
                        <KV k="title" value={data.courseTitle} />
                      </Row>
                    )}
                    <Row>
                      <P>{'};'}</P>
                    </Row>
                  </>
                )}
                {v.projectTitle && (
                  <>
                    {gap}
                    <Row>
                      <Comment>{'/** project title */'}</Comment>
                    </Row>
                    <Row>
                      <K>const</K> title <P>=</P>
                    </Row>
                    <Row indent={1} active>
                      <h3 style={{ margin: 0, color: kw, ...textStyle(data.projectTitle, overrides.projectTitle, fonts, { size: 25, family: 'heading', weight: 700, width: TEXT_W - 18 - 4, maxLines: 6, maxHeight: 190, lineHeight: 1.3, charWidth: CW }), lineHeight: 1.3, overflowWrap: 'anywhere' }}>
                        &quot;{data.projectTitle}&quot;
                      </h3>
                    </Row>
                  </>
                )}
                {by.length > 0 && (
                  <>
                    {gap}
                    {objectRows('submittedBy', by)}
                  </>
                )}
                {to.length > 0 && (
                  <>
                    {gap}
                    {objectRows('submittedTo', to)}
                  </>
                )}
                {v.submissionDate && (
                  <>
                    {gap}
                    <Row style={{ marginTop: 'auto', ...(options.dateBorder ? { borderTop: `1.5px dashed ${withAlpha(palette.primary, 0.5)}`, paddingTop: 8 } : {}) }}>
                      <Comment>{'// '}</Comment>
                      <span style={{ color: palette.ink, fontWeight: 600 }}>Submission Date: </span>
                      <span style={{ color: kw, fontWeight: 700 }}>{data.submissionDate}</span>
                    </Row>
                  </>
                )}
              </Lines>
            </div>
            <div style={{ height: 26, flexShrink: 0, background: palette.primary, color: palette.onPrimary, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px', fontFamily: MONO, fontSize: 11.5, fontWeight: 600 }}>
              <span>main - 0 errors</span>
              <span>UTF-8 - TSX</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
