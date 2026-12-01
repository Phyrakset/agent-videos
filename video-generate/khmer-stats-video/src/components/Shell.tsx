import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, KHMER, STAGE} from '../theme';
import {ease, envelope} from './anim';

/** Scene wrapper: enter/exit envelope + Khmer title with English subtitle. */
export const SceneShell: React.FC<{
  kh?: string;
  en?: string;
  accent?: string;
  tag?: string;
  children: React.ReactNode;
}> = ({kh, en, accent = C.teal, tag, children}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const env = envelope(f, durationInFrames);
  const t = ease(f, 2, 16);
  return (
    <AbsoluteFill style={{opacity: env, transform: `scale(${0.96 + 0.04 * env})`}}>
      {kh && (
        <div style={{position: 'absolute', top: STAGE.top, left: 0, right: 0, textAlign: 'center', opacity: t, transform: `translateY(${(1 - t) * -20}px)`}}>
          {tag && (
            <div style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: accent, border: `2px solid ${accent}`, borderRadius: 40, padding: '6px 22px', marginBottom: 14}}>
              {tag}
            </div>
          )}
          <div style={{fontFamily: KHMER, fontWeight: 700, fontSize: 72, color: C.text, lineHeight: 1.45}}>{kh}</div>
          {en && <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: accent, marginTop: 2}}>{en}</div>}
        </div>
      )}
      {children}
    </AbsoluteFill>
  );
};

export const Card: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, children, style}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: 36,
      background: C.card,
      border: `2px solid ${C.cardBorder}`,
      boxShadow: '0 30px 80px rgba(0,0,0,0.25)',
      overflow: 'hidden',
      ...style,
    }}
  >
    {children}
  </div>
);

export const Label: React.FC<{x: number; y: number; children: React.ReactNode; color?: string; size?: number; anchor?: 'start' | 'middle' | 'end'; weight?: number; opacity?: number; kh?: boolean}> = ({
  x,
  y,
  children,
  color = C.text,
  size = 30,
  anchor = 'middle',
  weight = 600,
  opacity = 1,
  kh,
}) => (
  <text x={x} y={y} fill={color} fontSize={size} fontFamily={kh ? KHMER : FONT} fontWeight={weight} textAnchor={anchor} opacity={opacity}>
    {children}
  </text>
);

/** Small honesty badge so viewers know chart values are illustrative. */
export const SampleBadge: React.FC<{x: number; y: number; opacity?: number}> = ({x, y, opacity = 1}) => (
  <g opacity={opacity}>
    <rect x={x - 150} y={y - 28} width={300} height={42} rx={21} fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" />
    <text x={x} y={y + 1} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={22} fill={C.dim}>
      illustrative sample data
    </text>
  </g>
);
