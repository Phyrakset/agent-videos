import React from 'react';
import {Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {TOPIC_ICONS} from '../components/Icons';
import {TapCursor} from '../components/TapCursor';
import {SceneShell} from '../components/Shell';
import {ease, pop, rng} from '../components/anim';
import {C, FONT, KHMER} from '../theme';

const r = rng(99);
const BURST = Array.from({length: 22}, (_, i) => ({a: (i / 22) * Math.PI * 2 + r() * 0.3, d: 180 + r() * 260, s: 10 + r() * 14, c: [C.teal, C.amber, C.violet, C.coral, C.sky][i % 5]}));

/** Closing call-to-action with the supplied portrait (unaltered). */
export const Outro: React.FC<{image: string}> = ({image}) => {
  const f = useCurrentFrame();
  const {durationInFrames: d} = useVideoConfig();
  const tap = 14;
  const enter = pop(f, 0, 14);
  const size = 520;
  const x = (1080 - size) / 2;
  const y = 300;
  const zoom = 1.04 - 0.04 * (f / d); // gentle pull-out (opposite of intro)
  const pressed = f >= tap - 2 && f <= tap + 3;
  const burst = f >= tap ? ease(f, tap, tap + 26) : 0;
  const glow = f >= tap ? 1 : 0;

  return (
    <SceneShell>
      <div
        style={{
          position: 'absolute',
          left: x - 14,
          top: y - 14,
          width: size + 28,
          height: size + 28,
          borderRadius: 58,
          background: `conic-gradient(from ${f * 3}deg, ${C.teal}, ${C.violet}, ${C.amber}, ${C.teal})`,
          transform: `scale(${0.8 + 0.2 * enter})`,
        }}
      />
      <div style={{position: 'absolute', left: x, top: y, width: size, height: size, borderRadius: 46, overflow: 'hidden', transform: `scale(${0.8 + 0.2 * enter})`}}>
        <Img src={staticFile(image)} style={{width: '100%', height: '100%', objectFit: 'contain', transform: `scale(${zoom})`, transformOrigin: '50% 35%'}} />
      </div>

      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {BURST.map((b, i) => (
          <circle key={i} cx={540 + Math.cos(b.a) * b.d * burst} cy={1010 + Math.sin(b.a) * b.d * burst} r={b.s * (1 - burst * 0.6)} fill={b.c} opacity={burst > 0 ? 1 - burst : 0} />
        ))}
      </svg>

      <div
        style={{
          position: 'absolute',
          left: 540 - 300,
          top: 950,
          width: 600,
          height: 130,
          borderRadius: 65,
          background: `linear-gradient(90deg, ${C.teal}, ${C.sky})`,
          boxShadow: `0 20px 60px rgba(45,212,191,${0.35 + 0.3 * glow})`,
          transform: `scale(${pop(f, 4) * (pressed ? 0.94 : 1)})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
        }}
      >
        <svg width={52} height={52} viewBox="0 0 52 52">
          <circle cx={26} cy={26} r={24} fill="#06213f" />
          <path d="M21 15 L37 26 L21 37 Z" fill="#fff" />
        </svg>
        <span style={{fontFamily: KHMER, fontWeight: 700, fontSize: 52, color: '#06213f', lineHeight: 1.5}}>តោះ! ចាប់ផ្តើម</span>
      </div>

      <div style={{position: 'absolute', top: 1140, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 26}}>
        {TOPIC_ICONS.map(({Icon, color}, i) => {
          const s = pop(f, tap + 8 + i * 5);
          return (
            <div key={i} style={{width: 120, height: 120, borderRadius: 30, background: C.card, border: `3px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s}) translateY(${Math.sin((f + i * 10) / 12) * 6}px)`}}>
              <Icon size={70} color={color} />
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 1290, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.dim, opacity: ease(f, 30, 44)}}>
        Statistics · Data Science
      </div>

      <TapCursor
        path={[
          {f: 0, x: 800, y: 1250},
          {f: tap - 2, x: 600, y: 1020},
          {f: tap + 20, x: 640, y: 1070},
        ]}
        taps={[tap]}
        show={[0, tap + 24]}
      />
    </SceneShell>
  );
};
