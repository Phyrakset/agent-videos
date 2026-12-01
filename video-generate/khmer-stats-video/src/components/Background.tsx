import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../theme';
import {rng} from './anim';

const r = rng(7);
const PARTICLES = Array.from({length: 26}, () => ({
  x: r() * 1080,
  y: r() * 1920,
  s: 2 + r() * 4,
  v: 0.2 + r() * 0.6,
  o: 0.15 + r() * 0.35,
}));

export const Background: React.FC = () => {
  const f = useCurrentFrame();
  const gx = Math.sin(f / 90) * 120;
  return (
    <AbsoluteFill style={{background: `linear-gradient(170deg, ${C.bg1} 0%, ${C.bg0} 70%)`}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(600px 600px at ${540 + gx}px 520px, rgba(45,212,191,0.16), transparent 70%),
                       radial-gradient(700px 700px at ${540 - gx}px 1500px, rgba(167,139,250,0.14), transparent 70%)`,
        }}
      />
      <svg width={1080} height={1920} style={{position: 'absolute', opacity: 0.6}}>
        <defs>
          <pattern id="grid" width={60} height={60} patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${(f * 0.4) % 60})`}>
            <path d="M60 0H0V60" fill="none" stroke={C.grid} strokeWidth={1} />
          </pattern>
          <radialGradient id="fade" cx="50%" cy="45%" r="65%">
            <stop offset="0%" stopColor="#fff" stopOpacity={1} />
            <stop offset="100%" stopColor="#fff" stopOpacity={0} />
          </radialGradient>
          <mask id="m">
            <rect width={1080} height={1920} fill="url(#fade)" />
          </mask>
        </defs>
        <rect width={1080} height={1920} fill="url(#grid)" mask="url(#m)" />
        {PARTICLES.map((p, i) => (
          <circle key={i} cx={p.x} cy={(p.y - f * p.v + 1920) % 1920} r={p.s} fill="#cfe3ff" opacity={p.o} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
