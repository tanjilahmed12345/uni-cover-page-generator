import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Course, DocType, LOGO_MAX, MONO, Parties, ProjectTitle, UniName, hasParties } from './parts';

const FRAME_W = 794 - 96;
const BODY_W = FRAME_W - 3 - 2 * 44;

/** Generic browser window: tab strip, address bar, a page with a site header, a centred hero, cards and a footer band. */
export const Browser: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo, options, data } = p;
  const { showLogo } = layoutBits(v, logo);
  const line = withAlpha(palette.primary, 0.4);

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: 48, background: palette.paper }}>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', border: `1.5px solid ${palette.primary}`, borderRadius: 12, overflow: 'hidden', boxShadow: `7px 7px 0 ${withAlpha(palette.primary, 0.16)}` }}>
        <div style={{ height: 38, flexShrink: 0, background: palette.paperAlt, display: 'flex', alignItems: 'flex-end', gap: 14, padding: '0 14px' }}>
          <div style={{ display: 'flex', gap: 7, alignSelf: 'center' }}>
            {[0.9, 0.6, 0.35].map((a) => (
              <span key={a} style={{ width: 11, height: 11, borderRadius: 6, background: withAlpha(palette.primary, a) }} />
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: palette.paper, borderRadius: '9px 9px 0 0', padding: '8px 18px 7px 12px', fontFamily: MONO, fontSize: 12, fontWeight: 600, color: palette.ink }}>
            <span style={{ width: 11, height: 11, borderRadius: 3, background: palette.accent }} />
            cover
          </div>
        </div>
        <div style={{ height: 46, flexShrink: 0, background: palette.paper, borderBottom: `1.5px solid ${line}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px' }}>
          <svg aria-hidden="true" width={46} height={16} viewBox="0 0 46 16" style={{ flexShrink: 0 }}>
            <path d="M10 3 L4 8 L10 13 M5 8 H17" fill="none" stroke={palette.muted} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M36 3 L42 8 L36 13 M41 8 H29" fill="none" stroke={palette.muted} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ flex: 1, height: 28, borderRadius: 14, background: palette.paperAlt, display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: MONO, fontSize: 12, color: palette.muted, fontWeight: 600 }}>university.example / cover</div>
          <span style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {[0, 1, 2].map((i) => (
              <span key={i} style={{ width: 4, height: 4, borderRadius: 2, background: palette.muted }} />
            ))}
          </span>
        </div>

        <div style={{ flex: 1, minHeight: 0, position: 'relative', display: 'flex', flexDirection: 'column', background: palette.paper }}>
          <div aria-hidden="true" style={{ position: 'absolute', right: 6, top: 10, bottom: 10, width: 8, borderRadius: 4, background: withAlpha(palette.primary, 0.08) }}>
            <div style={{ height: 150, borderRadius: 4, background: withAlpha(palette.primary, 0.35) }} />
          </div>

          <header style={{ boxSizing: 'border-box', padding: '16px 44px', display: 'flex', alignItems: 'center', gap: 16, borderBottom: `1px solid ${line}` }}>
            {showLogo && <Logo logo={logo} visible={v.logo} maxSize={Math.min(LOGO_MAX, 56)} />}
            <UniName p={p} width={BODY_W - (showLogo ? 72 : 0) - 70} size={21} maxLines={2} style={{ flex: 1, minWidth: 0 }} />
            <span aria-hidden="true" style={{ display: 'flex', gap: 8 }}>
              {[28, 22].map((w) => (
                <span key={w} style={{ width: w, height: 7, borderRadius: 4, background: palette.paperAlt }} />
              ))}
            </span>
          </header>

          <main style={{ flex: 1, minHeight: 0, boxSizing: 'border-box', padding: '28px 44px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, textAlign: 'center', backgroundColor: withAlpha(palette.paperAlt, 0.55), backgroundImage: `radial-gradient(${withAlpha(palette.primary, 0.2)} 1.3px, transparent 1.5px)`, backgroundSize: '22px 22px' }}>
            <DocType p={p} variant="pill" align="center" maxWidth={BODY_W} size={12.5} />
            <ProjectTitle p={p} width={BODY_W - 10} size={36} align="center" maxHeight={230} maxLines={6} />
            {(v.courseCode || v.courseTitle) && (
              <>
                <span aria-hidden="true" style={{ width: 64, height: 4, borderRadius: 2, background: palette.accent }} />
                <Course p={p} align="center" size={15} />
              </>
            )}
          </main>

          {hasParties(p) && (
            <div style={{ padding: '22px 44px 24px', borderTop: `1px solid ${line}` }}>
              <Parties
                p={p}
                gap={16}
                nameSize={16}
                rowSize={13.5}
                columnStyle={() => ({ background: palette.paperAlt, borderRadius: 10, padding: '14px 16px 16px', boxSizing: 'border-box' })}
              />
            </div>
          )}

          {v.submissionDate && (
            <footer style={{ flexShrink: 0, background: palette.primary, color: palette.onPrimary, padding: '14px 44px', textAlign: 'center', borderTop: options.dateBorder ? `4px solid ${palette.accent}` : undefined }}>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 600, overflowWrap: 'anywhere' }}>Submission Date: {data.submissionDate}</p>
            </footer>
          )}
        </div>
      </div>
    </div>
  );
};
