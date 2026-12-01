import React from 'react';
import {useCurrentFrame} from 'remotion';
import {relFrame} from '../config/timeline';
import {TOPIC_ICONS} from '../components/Icons';
import {TapCursor} from '../components/TapCursor';
import {SceneShell} from '../components/Shell';
import {ease, pop} from '../components/anim';
import {C, FONT, KHMER, STAGE} from '../theme';

const Title: React.FC<{kh: string; en: string; o: number; accent: string}> = ({kh, en, o, accent}) => (
  <div style={{position: 'absolute', top: STAGE.top + 10, left: 0, right: 0, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * -16}px)`}}>
    <div style={{fontFamily: KHMER, fontWeight: 700, fontSize: 66, color: C.text, lineHeight: 1.45}}>{kh}</div>
    <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: accent}}>{en}</div>
  </div>
);

export const Series: React.FC = () => {
  const f = useCurrentFrame();
  const a = relFrame('series', 's8a');
  const b = relFrame('series', 's8b');
  const c = relFrame('series', 's9');
  const listOut = ease(f, b - 6, b + 10);
  const scroll = ease(f, a + 52, a + 80) * -70;
  const hard = pop(f, b + 6, 14) * (1 - ease(f, b + 64, b + 78));
  const magicTap = b + 62;
  const easy = pop(f, b + 72, 12);
  const jitter = Math.sin(f * 0.9) * 3 * (f < magicTap ? 1 : 0);

  return (
    <SceneShell>
      <Title kh="វីដេអូភាគបន្តបន្ទាប់" en="Episode series" o={ease(f, 2, 14) * (1 - listOut)} accent={C.teal} />
      <Title kh="ពិបាក → ងាយ" en="Complex → Simple" o={ease(f, b, b + 12)} accent={C.amber} />

      {/* playlist */}
      <div style={{position: 'absolute', left: 80, right: 80, top: 520 + scroll, opacity: 1 - listOut, transform: `translateY(${-80 * listOut}px)`}}>
        {TOPIC_ICONS.map(({Icon, color, label}, i) => {
          const s = ease(f, 6 + i * 7, 22 + i * 7);
          return (
            <div
              key={label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                height: 170,
                marginBottom: 26,
                padding: '0 30px',
                borderRadius: 32,
                background: C.card,
                border: `2px solid ${C.cardBorder}`,
                opacity: s,
                transform: `translateX(${(1 - s) * 260}px)`,
              }}
            >
              <div style={{width: 120, height: 120, borderRadius: 24, background: C.bg0, border: `3px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon size={76} color={color} />
              </div>
              <div style={{flex: 1}}>
                <div style={{fontFamily: KHMER, fontWeight: 700, fontSize: 34, color: C.dim, lineHeight: 1.4}}>ភាគ {i + 1}</div>
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.text}}>{label}</div>
              </div>
              <svg width={70} height={70} viewBox="0 0 70 70">
                <circle cx={35} cy={35} r={32} fill={color} />
                <path d="M28 22 L50 35 L28 48 Z" fill="#06213f" />
              </svg>
            </div>
          );
        })}
      </div>

      {/* hard theory card (real formulas, shown as "complex") */}
      {hard > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 90,
            right: 90,
            top: 560,
            height: 560,
            borderRadius: 36,
            background: 'rgba(251,113,133,0.10)',
            border: `3px solid ${C.coral}`,
            transform: `scale(${hard}) translate(${jitter}px, ${-jitter}px)`,
            opacity: Math.min(1, hard),
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 26,
          }}
        >
          <div style={{fontFamily: KHMER, fontWeight: 700, fontSize: 48, color: C.coral, lineHeight: 1.5}}>ទ្រឹស្តីពិបាកៗ</div>
          <div style={{fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 58, color: C.text}}>
            <span style={{position: 'relative', display: 'inline-block'}}>
              β<span style={{position: 'absolute', left: '0.12em', top: '-0.42em', fontStyle: 'normal'}}>^</span>
            </span>{' '}
            = (XᵀX)⁻¹ Xᵀy
          </div>
          <div style={{fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 52, color: C.text}}>σ = √( Σ(x − μ)² / N )</div>
          <div style={{fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 48, color: C.dim}}>p̂ ± z* · √( p̂(1 − p̂) / n )</div>
        </div>
      )}

      {/* simplified knowledge card */}
      {easy > 0.01 && (
        <div style={{position: 'absolute', left: 90, right: 90, top: 540, textAlign: 'center', transform: `scale(${easy})`, opacity: Math.min(1, easy)}}>
          <svg width={220} height={220} viewBox="0 0 100 100">
            <circle cx={50} cy={50} r={46} fill={`${C.amber}22`} />
            <path d="M50 18a22 22 0 0 0-13 40c3 2 4 5 4 8h18c0-3 1-6 4-8a22 22 0 0 0-13-40z" fill={C.amber} />
            <rect x={41} y={70} width={18} height={6} rx={3} fill="#fff" />
            <rect x={43} y={79} width={14} height={5} rx={2.5} fill="#fff" />
          </svg>
          <div style={{fontFamily: KHMER, fontWeight: 700, fontSize: 62, color: C.text, lineHeight: 1.5, marginTop: 6}}>ចំណេះដឹងងាយៗ</div>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, marginTop: 34}}>
            {['ងាយៗ', 'ខ្លីខ្លឹម', 'ងាយយល់បំផុត'].map((w, i) => {
              const s = pop(f, (i === 0 ? b + 84 : c + 6 + (i - 1) * 16));
              const col = [C.teal, C.amber, C.violet][i];
              return (
                <div
                  key={w}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                    padding: '10px 36px 10px 14px',
                    borderRadius: 50,
                    background: `${col}22`,
                    border: `3px solid ${col}`,
                    transform: `scale(${s})`,
                    opacity: Math.min(1, s),
                  }}
                >
                  <div style={{width: 56, height: 56, borderRadius: 28, background: col, color: '#06213f', fontFamily: FONT, fontWeight: 800, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
                  <div style={{fontFamily: KHMER, fontWeight: 700, fontSize: 50, color: C.text, lineHeight: 1.5}}>{w}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <TapCursor
        path={[
          {f: a + 42, x: 700, y: 1180},
          {f: a + 52, x: 700, y: 1120},
          {f: a + 80, x: 700, y: 1050},
          {f: a + 90, x: 720, y: 1080},
          {f: magicTap - 2, x: 540, y: 860},
          {f: magicTap + 22, x: 600, y: 960},
        ]}
        drags={[[a + 52, a + 80]]}
        taps={[magicTap]}
        show={[a + 42, magicTap + 26]}
      />
    </SceneShell>
  );
};
