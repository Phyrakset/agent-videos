import React from 'react';
import {useCurrentFrame} from 'remotion';
import {relFrame} from '../config/timeline';
import {TOPIC_ICONS} from '../components/Icons';
import {TapCursor} from '../components/TapCursor';
import {SceneShell} from '../components/Shell';
import {ease, pop} from '../components/anim';
import {C, FONT, KHMER} from '../theme';

const Glyph: React.FC<{k: number; color: string}> = ({k, color}) => (
  <svg width={84} height={84} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round">
    {k === 0 && (
      <>
        <path d="M10 14h18a6 6 0 0 1 6 6v32a5 5 0 0 0-5-5H10z" />
        <path d="M54 14H40a6 6 0 0 0-6 6v32a5 5 0 0 1 5-5h15z" />
      </>
    )}
    {k === 1 && (
      <>
        <path d="M4 24 32 12l28 12-28 12z" />
        <path d="M16 30v12c8 7 24 7 32 0V30" />
        <path d="M58 25v14" />
      </>
    )}
    {k === 2 && (
      <>
        <circle cx={27} cy={27} r={15} />
        <path d="M38 38 56 56" />
        <path d="M21 31l5-6 4 4 5-7" />
      </>
    )}
    {k === 3 && (
      <>
        <rect x={8} y={20} width={48} height={34} rx={6} />
        <path d="M24 20v-6h16v6" />
        <path d="M22 37h20m-6-6 6 6-6 6" />
      </>
    )}
  </svg>
);

const PERSONAS = [
  {kh: 'សិស្ស', en: 'Student', color: C.teal},
  {kh: 'និស្សិត', en: 'University student', color: C.sky},
  {kh: 'អ្នកស្រាវជ្រាវ', en: 'Researcher', color: C.amber},
  {kh: 'ប្តូរជំនាញ', en: 'Career switcher', color: C.violet},
];

export const Audience: React.FC = () => {
  const f = useCurrentFrame();
  const s6 = relFrame('audience', 's6');
  const s7a = relFrame('audience', 's7a');
  const s7b = relFrame('audience', 's7b');
  const taps = [s6 + 16, s6 + 42, s6 + 70, s7a + 26];
  const merge = ease(f, s7b - 4, s7b + 18);
  const hub = pop(f, s7b + 8, 13);
  const hubTap = s7b + 70;
  const pos = [
    {x: 80, y: 560},
    {x: 560, y: 560},
    {x: 80, y: 880},
    {x: 560, y: 880},
  ];
  const cardTapX = (i: number) => pos[i].x + 220;
  const cardTapY = (i: number) => pos[i].y + 70;

  return (
    <SceneShell kh={merge < 0.5 ? 'សម្រាប់អ្នកណា?' : undefined} en={merge < 0.5 ? 'Who is this course for?' : undefined} accent={C.teal}>
      {PERSONAS.map((p, i) => {
        const s = pop(f, 4 + i * 5);
        const on = f >= taps[i] ? ease(f, taps[i], taps[i] + 6) : 0;
        const x = pos[i].x + (540 - 220 - pos[i].x) * merge;
        const y = pos[i].y + (880 - 140 - pos[i].y) * merge;
        return (
          <div
            key={p.en}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 440,
              height: 280,
              borderRadius: 36,
              background: on ? `linear-gradient(160deg, ${p.color}33, rgba(255,255,255,0.05))` : C.card,
              border: `3px solid ${on ? p.color : C.cardBorder}`,
              transform: `scale(${s * (1 - 0.6 * merge) * (1 + 0.04 * on)})`,
              opacity: Math.min(1, s) * (1 - merge),
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              boxShadow: on ? `0 0 50px ${p.color}55` : 'none',
            }}
          >
            <Glyph k={i} color={p.color} />
            <div style={{fontFamily: KHMER, fontWeight: 700, fontSize: 50, color: C.text, lineHeight: 1.5}}>{p.kh}</div>
            <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 26, color: C.dim}}>{p.en}</div>
            {on > 0 && (
              <div style={{position: 'absolute', top: 18, right: 18, width: 48, height: 48, borderRadius: 24, background: p.color, color: '#06213f', fontFamily: FONT, fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${on})`}}>
                ✓
              </div>
            )}
          </div>
        );
      })}

      {/* Data Science hub with the four topics orbiting */}
      {hub > 0.01 && (
        <>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            <circle cx={540} cy={860} r={330 * hub} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={3} strokeDasharray="12 14" transform={`rotate(${f * 0.6} 540 860)`} />
          </svg>
          {TOPIC_ICONS.map(({Icon, color}, k) => {
            const a = (k / 4) * Math.PI * 2 + f * 0.012 - Math.PI / 4;
            const s = pop(f, s7b + 16 + k * 5);
            return (
              <div
                key={k}
                style={{
                  position: 'absolute',
                  left: 540 + Math.cos(a) * 330 - 60,
                  top: 860 + Math.sin(a) * 330 - 60,
                  width: 120,
                  height: 120,
                  borderRadius: 60,
                  background: C.bg0,
                  border: `4px solid ${color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `scale(${s})`,
                }}
              >
                <Icon size={66} color={color} />
              </div>
            );
          })}
          <div
            style={{
              position: 'absolute',
              left: 540 - 220,
              top: 860 - 220,
              width: 440,
              height: 440,
              borderRadius: 220,
              background: `radial-gradient(circle at 35% 30%, ${C.teal}, #0c4a6e 70%)`,
              boxShadow: `0 0 ${80 + (f >= hubTap ? 60 * ease(f, hubTap, hubTap + 10) : 0)}px rgba(45,212,191,0.55)`,
              transform: `scale(${hub * (f >= hubTap && f < hubTap + 6 ? 0.96 : 1)})`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{fontFamily: KHMER, fontWeight: 700, fontSize: 46, color: '#fff', lineHeight: 1.5}}>វិទ្យាសាស្ត្រ<br />ទិន្នន័យ</div>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, color: C.amber}}>Data Science</div>
          </div>
        </>
      )}

      <TapCursor
        path={[
          {f: taps[0] - 12, x: cardTapX(0) + 60, y: cardTapY(0) + 140},
          {f: taps[0] - 2, x: cardTapX(0), y: cardTapY(0)},
          {f: taps[1] - 2, x: cardTapX(1), y: cardTapY(1)},
          {f: taps[2] - 2, x: cardTapX(2), y: cardTapY(2)},
          {f: taps[3] - 2, x: cardTapX(3), y: cardTapY(3)},
          {f: s7b + 4, x: cardTapX(3), y: cardTapY(3)},
          {f: hubTap - 2, x: 600, y: 930},
          {f: hubTap + 20, x: 620, y: 960},
        ]}
        taps={[...taps, hubTap]}
        show={[taps[0] - 12, hubTap + 24]}
      />
    </SceneShell>
  );
};
