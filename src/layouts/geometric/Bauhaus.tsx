import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { trackingFor } from '../shared/text';
import { pts } from './geo';
import { Art, Course, DocType, Parties, ProjectTitle, UniName } from './parts';

const SIDE = 56;
const CONTENT_W = PAGE_W - SIDE * 2;
const TW = PAGE_W / 3;
const TH = 232;

/** Three Bauhaus tiles across the top, thick ink rules and a flat date plate; left-aligned and unapologetically bold. */
export const Bauhaus: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo, data, options } = p;
  const { showLogo } = layoutBits(v, logo);
  const nameW = CONTENT_W - (showLogo ? 96 + 24 : 0) - 4;
  const ink = palette.ink;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={0} y={0} width={TW} height={TH} fill={palette.paperAlt} />
        <circle cx={TW / 2} cy={TH / 2} r={86} fill={palette.secondary} />
        <circle cx={TW / 2} cy={TH / 2} r={34} fill={palette.paperAlt} />
        <rect x={TW} y={0} width={TW} height={TH} fill={palette.primary} />
        <polygon points={pts([[TW * 1.5, 32], [TW * 1.5 + 92, TH - 32], [TW * 1.5 - 92, TH - 32]])} fill={palette.accent} />
        <circle cx={TW * 1.5} cy={150} r={18} fill={palette.primary} />
        <rect x={TW * 2} y={0} width={TW + 1} height={TH} fill={palette.accent} />
        <rect x={TW * 2.5 - 62} y={TH / 2 - 62} width={124} height={124} fill={palette.paper} />
        <circle cx={TW * 2.5} cy={TH / 2} r={46} fill={palette.primary} />
        <rect x={TW - 3} y={0} width={6} height={TH} fill={ink} />
        <rect x={TW * 2 - 3} y={0} width={6} height={TH} fill={ink} />
        <rect x={0} y={TH} width={PAGE_W} height={8} fill={ink} />
      </Art>

      <div
        style={{
          position: 'relative',
          boxSizing: 'border-box',
          width: '100%',
          height: '100%',
          padding: `278px ${SIDE}px 56px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
          {(v.universityName || showLogo) && (
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24, width: '100%' }}>
              <UniName
                p={p}
                width={nameW}
                align="left"
                size={26}
                weight={800}
                maxLines={3}
                color={ink}
                style={{ flex: 1, minWidth: 0, ...trackingFor(data.universityName, '0.04em', true) }}
              />
              <Logo logo={logo} visible={v.logo} maxSize={96} />
            </div>
          )}
          <DocType p={p} align="left" color={ink} maxWidth={CONTENT_W} style={{ border: `3px solid ${ink}`, padding: '8px 14px' }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {v.projectTitle && (
            <div style={{ borderLeft: `12px solid ${palette.primary}`, paddingLeft: 22 }}>
              <ProjectTitle p={p} align="left" width={CONTENT_W - 44} size={42} weight={800} maxHeight={210} color={ink} />
            </div>
          )}
          <Course p={p} align="left" style={{ paddingLeft: v.projectTitle ? 34 : 0 }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <Parties
            p={p}
            gap={0}
            style={{ borderTop: `4px solid ${ink}` }}
            columnStyle={(i) => ({ padding: i === 0 ? '14px 20px 0 0' : '14px 0 0 24px', borderLeft: i > 0 ? `4px solid ${ink}` : undefined })}
          />
          {v.submissionDate && (
            <p
              style={{
                margin: 0,
                alignSelf: 'flex-start',
                maxWidth: '100%',
                boxSizing: 'border-box',
                background: palette.primary,
                color: palette.onPrimary,
                padding: '10px 18px',
                fontSize: 16,
                fontWeight: 700,
                overflowWrap: 'anywhere',
                ...(options.dateBorder ? { borderTop: `4px solid ${palette.accent}` } : {}),
              }}
            >
              Submission Date: {data.submissionDate}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
