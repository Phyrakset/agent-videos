import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CAPTION_SEGMENTS, sec} from '../config/timeline';
import {C, CAPTION_TOP, FONT, KHMER, SAFE} from '../theme';
import {clamp, ease, pop} from './anim';
import {interpolate} from 'remotion';

/** English technical terms (with optional parentheses) get highlighted. */
const TERM = /(\(?[A-Za-z][A-Za-z ]*[A-Za-z]\)?)/g;

const Line: React.FC<{text: string; f: number}> = ({text, f}) => {
  const parts = text.trim().split(TERM).filter(Boolean);
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '0 6px'}}>
      {parts.map((p, i) => {
        if (/^\(?[A-Za-z]/.test(p)) {
          const s = pop(f, 4);
          return (
            <span
              key={i}
              style={{
                fontFamily: FONT,
                fontWeight: 800,
                color: '#1b1300',
                background: C.amber,
                borderRadius: 14,
                padding: '2px 16px 6px',
                margin: '4px 2px',
                transform: `scale(${0.6 + 0.4 * s})`,
                display: 'inline-block',
                boxShadow: '0 6px 24px rgba(251,191,36,0.45)',
                fontSize: 50,
              }}
            >
              {p}
            </span>
          );
        }
        return (
          <span key={i} style={{fontFamily: KHMER, fontWeight: 700, whiteSpace: 'pre'}}>
            {p}
          </span>
        );
      })}
    </div>
  );
};

/** Synchronized Khmer captions inside the vertical safe area. */
export const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const seg = CAPTION_SEGMENTS.find((s) => f >= sec(s.start) && f < sec(s.end));
  if (!seg) return null;
  const a = sec(seg.start);
  const b = sec(seg.end);
  const local = f - a;
  const inO = ease(f, a, a + 8);
  const outO = interpolate(f, [b - 5, b], [1, 0], clamp);
  const progress = interpolate(f, [a, b], [0, 1], clamp);
  const perLine = Math.max(4, Math.min(12, (b - a) / (seg.lines.length * 3)));

  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE.side,
        right: SAFE.side,
        top: CAPTION_TOP,
        opacity: inO * outO,
        transform: `translateY(${(1 - inO) * 24}px)`,
      }}
    >
      <div
        style={{
          background: 'rgba(4,14,32,0.72)',
          border: `2px solid ${C.cardBorder}`,
          borderRadius: 34,
          padding: '26px 30px 30px',
          color: C.text,
          fontSize: 54,
          lineHeight: 1.55,
          textAlign: 'center',
          boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
        }}
      >
        {seg.lines.map((l, i) => {
          const d = i * perLine;
          const o = ease(local, d, d + 8);
          return (
            <div key={i} style={{opacity: o, transform: `translateY(${(1 - o) * 14}px)`}}>
              <Line text={l} f={local - d} />
            </div>
          );
        })}
        <div style={{height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.12)', marginTop: 18, overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${progress * 100}%`, background: `linear-gradient(90deg, ${C.teal}, ${C.amber})`}} />
        </div>
      </div>
    </div>
  );
};
