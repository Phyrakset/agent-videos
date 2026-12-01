import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 4.3 — Feed Forward Network with GELU. Identity: "Smooth Curve Lab" — deep indigo plotting desk, teal GELU curve, magenta ReLU hinge, waves motif. */
export const compositionId = 'Lesson43FeedForwardGELUVoiced';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-4-3-feed-forward-gelu-voiced';
const T: Theme = {bg0: '#0a0b1a', bg1: '#1e2147', ink: '#f2f3ff', dim: 'rgba(222,224,250,0.64)', a1: '#3fd6c6', a2: '#ff5fa2', a3: '#9aa8ff',
  gold: '#ffd166', coral: '#ff5fa2', panel: 'rgba(16,18,40,0.95)', line: 'rgba(63,214,198,0.35)', motif: 'waves'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;
const MONO = 'DejaVu Sans Mono, monospace';

// GELU tanh approximation exactly as in the author's ch04.ipynb — values recomputed in calc-l43.py
const gelu = (x: number) => 0.5 * x * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (x + 0.044715 * x ** 3)));
const relu = (x: number) => Math.max(0, x);

/** Plot: x ∈ [−3, 3], y ∈ [−0.5, 3]. draw ∈ [0,1] reveals left→right. */
const W = 900, H = 440, px = (x: number) => 450 + x * 140, py = (y: number) => 370 - y * 105;
const path = (fn: (x: number) => number, draw: number) => {
  const n = Math.max(2, Math.round(240 * draw)); let d = '';
  for (let i = 0; i <= n; i++) { const x = -3 + (6 * draw * i) / n; d += `${i ? 'L' : 'M'}${px(x).toFixed(1)},${py(fn(x)).toFixed(1)}`; }
  return d;
};
const Plot: React.FC<{reluDraw: number; geluDraw: number; dip?: number; point?: number}> = ({reluDraw, geluDraw, dip = 0, point = 0}) =>
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
    {[-3, -2, -1, 1, 2, 3].map(x => <g key={x}><line x1={px(x)} x2={px(x)} y1={20} y2={H - 20} stroke="#ffffff14" strokeWidth={2} />
      <text x={px(x)} y={H - 2} fill={T.dim} fontFamily={MONO} fontSize={20} textAnchor="middle">{x}</text></g>)}
    <line x1={20} x2={W - 20} y1={py(0)} y2={py(0)} stroke="#ffffff55" strokeWidth={3} />
    <line x1={px(0)} x2={px(0)} y1={20} y2={H - 20} stroke="#ffffff55" strokeWidth={3} />
    {dip > 0 && <ellipse cx={px(-0.75)} cy={py(-0.17)} rx={150} ry={34} fill={`${T.gold}22`} stroke={T.gold} strokeWidth={3} opacity={dip} />}
    {reluDraw > 0 && <path d={path(relu, reluDraw)} fill="none" stroke={T.a2} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={.9} />}
    {geluDraw > 0 && <path d={path(gelu, geluDraw)} fill="none" stroke={T.a1} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}
    {point > 0 && <>
      <circle cx={px(-1)} cy={py(0)} r={14 * point} fill={T.a2} />
      <circle cx={px(-1)} cy={py(gelu(-1))} r={14 * point} fill={T.a1} stroke={T.ink} strokeWidth={3} />
      <text x={px(-1) - 20} y={py(gelu(-1)) + 46} fill={T.a1} fontFamily={MONO} fontSize={26} fontWeight={800} textAnchor="end" opacity={point}>GELU(−1) ≈ −0.159</text>
      <text x={px(-1) - 20} y={py(0) - 22} fill={T.a2} fontFamily={MONO} fontSize={26} fontWeight={800} textAnchor="end" opacity={point}>ReLU(−1) = 0</text>
    </>}
    {reluDraw >= 1 && <text x={40} y={60} fill={T.a2} fontFamily={MONO} fontSize={28} fontWeight={800}>— ReLU</text>}
    {geluDraw >= 1 && <text x={40} y={100} fill={T.a1} fontFamily={MONO} fontSize={28} fontWeight={800}>— GELU</text>}
  </svg>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l01'); const d = ease(ramp(f, s + 30, s + 80));
  return <>
    <Title f={f} lesson="Lesson 4.3" title="Feed Forward Network with GELU Activations" sub="Build a Large Language Model (From Scratch) · §4.3 · pp. 105–108" edition="Full-Section Lesson" />
    <div style={{position: 'absolute', left: 240, top: 700, width: 600, height: 150, opacity: ramp(f, s + 25, s + 40)}}>
      <svg width="600" height="150" viewBox="0 0 600 150"><path d={Array.from({length: Math.max(2, Math.round(120 * d))}).map((_, i, a) => { const x = -3 + 6 * d * i / (a.length - 1); return `${i ? 'L' : 'M'}${300 + x * 90},${120 - gelu(x) * 32}`; }).join('')}
        fill="none" stroke={T.a1} strokeWidth="7" strokeLinecap="round" /></svg>
    </div>
  </>;
};

const WhyScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l02'), l03 = at('l03');
  const cards: [string, string, string][] = [['ReLU', 'max(0, x)', T.a2], ['GELU', 'x · Φ(x)', T.a1]];
  return <>
    <Heading f={f} start={s} en="Activation Functions" kh="Non-linear · ReLU → GELU" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490, position: 'relative'}}>
      <div style={{display: 'flex', gap: 40, justifyContent: 'center', marginTop: 50}}>
        {cards.map(([n, fx, c], i) => { const st = i ? l03 : s + 10; if (f < st) return null; const p = pop(f, st);
          return <div key={n} style={{width: 380, padding: '36px 20px', borderRadius: 22, background: i ? `${c}22` : '#f4eef8', border: `4px solid ${c}`, textAlign: 'center',
            transform: `translateY(${(1 - p) * -90}px) rotate(${(1 - p) * (i ? 8 : -8)}deg) scale(${i ? .9 + .1 * p : 1})`, boxShadow: i ? `0 0 40px ${c}55` : '0 8px 0 rgba(0,0,0,.35)'}}>
            <div style={{fontFamily: FONT, fontSize: 64, fontWeight: 900, color: i ? c : '#2a1030'}}>{n}</div>
            <div style={{fontFamily: MONO, fontSize: 30, color: i ? T.ink : '#2a1030', marginTop: 10}}>{fx}</div>
            {i === 1 && <div style={{fontFamily: FONT, fontSize: 22, color: T.dim, marginTop: 10}}>Gaussian Error Linear Unit · GPT-2</div>}
          </div>; })}
      </div>
      <div style={{fontFamily: KH, fontSize: 26, color: T.dim, textAlign: 'center', marginTop: 40}}>{f >= l03 ? 'LLMs ដូចជា GPT-2 ប្រើ GELU' : 'សាមញ្ញ · ពេញនិយមក្នុង Deep Learning'}</div>
    </Panel></div>
  </>;
};

const FormulaScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l04'); const z = 1 + .12 * Math.sin(Math.PI * ramp(f, s + 70, s + 130));
  const lines: [string, string][] = [['exact', 'GELU(x) = x · Φ(x)'], ['GPT-2', 'GELU(x) ≈ 0.5 · x · (1 + tanh[√(2/π)\n          · (x + 0.044715 · x³)])']];
  return <>
    <Heading f={f} start={s} en="GELU: Exact vs Approximation" kh="Φ = Standard Gaussian CDF" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a3} style={{minHeight: 490}}>
      {lines.map(([t, l], i) => <div key={t} style={{marginTop: i ? 40 : 30, opacity: ramp(f, s + 10 + i * 50, s + 25 + i * 50), transform: i ? `scale(${z})` : 'none', transformOrigin: '0% 50%'}}>
        <Tag c={i ? T.a1 : T.a3}>{t}</Tag>
        <div style={{fontFamily: MONO, fontSize: i ? 25 : 36, color: i ? T.a1 : T.ink, marginTop: 14, lineHeight: 1.5, whiteSpace: 'pre'}}>{l}</div></div>)}
      <div style={{fontFamily: MONO, fontSize: 24, color: T.dim, marginTop: 40, opacity: ramp(f, s + 110, s + 125)}}>exact GELU(−1) = −0.1587 · tanh approx = −0.1588</div>
    </Panel></div>
  </>;
};

const CurveScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l05'), l06 = at('l06'), h01 = at('h01');
  return <>
    <Heading f={f} start={s} en="ReLU vs GELU" kh="ជ្រុងកែង vs រលូន" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490, padding: '20px 16px'}}>
      <Plot reluDraw={ease(ramp(f, s + 10, s + 60))} geluDraw={ease(ramp(f, s + 60, s + 130))} dip={ramp(f, l06 + 10, l06 + 30)} />
    </Panel></div>
    <ReadCard f={f} start={h01} top={1000}>GELU មានតម្លៃទាបបំផុតប្រហែល −0.17 នៅ x ≈ −0.75 ហើយខិតទៅ 0 ពេល x កាន់តែអវិជ្ជមាន។</ReadCard>
  </>;
};

const PredictScene: React.FC<{f: number}> = ({f}) => {
  const l08 = at('l08');
  return <>
    <Heading f={f} start={at('l07')} en="Predict · GELU(−1) = ?" kh="ReLU(−1) = 0 · ចុះ GELU?" color={T.gold} />
    {f < l08 + 15 ? <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 32}}>GELU(−1) ≈ ?</span>} promptH={70} options={['0', '−0.159', '−1']} correct={1}
      showAt={at('l07') + 20} thinkId="h02" selectId="h03" revealAt={l08} mono /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.gold} style={{minHeight: 490, padding: '20px 16px'}}>
        <Plot reluDraw={1} geluDraw={1} point={ease(ramp(f, l08 + 15, l08 + 40))} /></Panel></div>}
    <ThinkRing f={f} id="h02" x={180} y={1010} />
  </>;
};

const Bar: React.FC<{label: string; dim: string; w: number; c: string; o: number}> = ({label, dim, w, c, o}) =>
  <div style={{display: 'flex', alignItems: 'center', gap: 20, opacity: o, transform: `translateX(${(1 - o) * -60}px)`}}>
    <div style={{width: 240, fontFamily: MONO, fontSize: 24, fontWeight: 800, color: c}}>{label}</div>
    <div style={{width: w, height: 58, borderRadius: 12, background: `${c}44`, border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 800, color: T.ink}}>{dim}</div>
  </div>;

const FfnScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l09'), l10 = at('l10');
  const g = ease(ramp(f, l10 + 10, l10 + 60));
  return <>
    <Heading f={f} start={s} en="FeedForward Module" kh="Linear → GELU → Linear" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490}}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 26, marginTop: 20}}>
        <Bar label="input" dim="768" w={170} c={T.a3} o={ramp(f, s + 10, s + 25)} />
        <Bar label="Linear ↑" dim={g > .5 ? '3,072' : '768 → ?'} w={170 + 480 * g} c={T.a1} o={ramp(f, s + 25, s + 40)} />
        <Bar label="GELU" dim={g > .5 ? '3,072' : '·'} w={170 + 480 * g} c={T.gold} o={ramp(f, s + 40, s + 55)} />
        <Bar label="Linear ↓" dim="768" w={170} c={T.a2} o={ramp(f, s + 55, s + 70)} />
      </div>
      {f >= l10 && <div style={{fontFamily: MONO, fontSize: 26, color: T.gold, marginTop: 30, opacity: ramp(f, l10 + 50, l10 + 65)}}>4 × emb_dim = 4 × 768 = 3,072</div>}
    </Panel></div>
  </>;
};

const ShapeScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l11'), l12 = at('l12'), l13 = at('l13');
  const portal = ease(ramp(f, s, s + 30));
  const shapes: [string, string][] = [['x', '(2, 3, 768)'], ['hidden', '(2, 3, 3,072)'], ['out', '(2, 3, 768)']];
  return <>
    <Heading f={f} start={s} en="Same Shape In, Same Shape Out" kh="Batch 2 · 3 Tokens · 768" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, transform: `scale(${.6 + .4 * portal})`, opacity: portal}}><Panel glow={T.a3} style={{minHeight: 490}}>
      {f < l13 ? <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 20}}>
        {shapes.map(([n, sh], i) => { const hid = i === 1; const glow = hid && f >= l12;
          return <div key={n} style={{display: 'flex', alignItems: 'center', gap: 20, opacity: ramp(f, s + 20 + i * 15, s + 35 + i * 15)}}>
            <Tag c={hid ? T.gold : T.a3}>{n}</Tag>
            <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 800, color: hid ? T.gold : T.ink, padding: '10px 18px', borderRadius: 14, background: glow ? `${T.gold}22` : 'transparent', boxShadow: glow ? `0 0 ${30 + 10 * Math.sin(f / 6)}px ${T.gold}66` : 'none'}}>{sh}</div>
          </div>; })}
        {f >= l12 && <div style={{fontFamily: KH, fontSize: 27, color: T.gold, marginTop: 14}}>Space ធំជាង → Representations សម្បូរបែបជាង</div>}
      </div> : <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, marginTop: 10}}>
        {['(2, 3, 768)', 'FeedForward', '(2, 3, 768)', 'FeedForward', '(2, 3, 768)', 'FeedForward', '(2, 3, 768)'].map((b, i) => { const ff = b === 'FeedForward';
          return <div key={i} style={{width: ff ? 520 : 360, padding: '8px 0', borderRadius: 12, textAlign: 'center', fontFamily: MONO, fontSize: ff ? 26 : 22, fontWeight: 800,
            border: `3px solid ${ff ? T.a1 : '#ffffff33'}`, color: ff ? T.a1 : T.dim, background: ff ? `${T.a1}1e` : 'transparent', opacity: ramp(f, l13 + i * 6, l13 + i * 6 + 10)}}>{b}</div>; })}
      </div>}
    </Panel></div>
  </>;
};

const ParamsScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l14'), h04 = at('h04');
  const c = ease(ramp(f, s + 10, s + 60)); const n = Math.round(4722432 * c);
  const z = 1 + .2 * Math.sin(Math.PI * ramp(f, s + 60, s + 100));
  return <>
    <Heading f={f} start={s} en="How Many Parameters?" kh="FeedForward មួយ (emb_dim 768)" color={T.gold} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.gold} style={{minHeight: 490, textAlign: 'center'}}>
      <div style={{fontFamily: MONO, fontSize: 92, fontWeight: 900, color: T.gold, marginTop: 60, transform: `scale(${z})`}}>{n.toLocaleString('en-US')}</div>
      <div style={{fontFamily: FONT, fontSize: 30, color: T.dim, marginTop: 10}}>≈ 4.7 million parameters</div>
      {f >= h04 && <div style={{fontFamily: MONO, fontSize: 24, color: T.ink, marginTop: 40, lineHeight: 1.7, opacity: ramp(f, h04, h04 + 15)}}>
        768 × 3,072 + 3,072 = 2,362,368<br />3,072 × 768 + 768 = 2,360,064</div>}
    </Panel></div>
    <ReadCard f={f} start={h04} top={1000}>Weights + Biases នៃ Linear ទាំងពីរ។ GELU គ្មាន Parameters ទេ។</ReadCard>
  </>;
};

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const l15 = at('l15');
  return <>
    <Heading f={f} start={at('h05')} en="Recap · Feed Forward + GELU" kh="សង្ខេប §4.3" color={T.a1} />
    <Checklist f={f} start={at('h05')} gap={22} top={420} rows={[
      {en: 'GELU: smooth, small negatives', kh: 'Neurons អវិជ្ជមាននៅតែរៀន', c: T.a1},
      {en: 'tanh approximation (GPT-2)', kh: 'GELU(−1) ≈ −0.159', c: T.a3},
      {en: '768 → 3,072 → 768', kh: 'ពង្រីក 4 ដង រួចបង្រួម', c: T.gold},
      {en: 'Shape in = shape out', kh: 'Stack Layers បានងាយ', c: T.a2}]} />
    {f >= l15 && <div style={{position: 'absolute', left: 64, right: 64, top: 960, textAlign: 'center', transform: `scale(${pop(f, l15)})`}}>
      <span style={{padding: '12px 24px', borderRadius: 999, border: `3px solid ${T.a1}`, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a1}}>Next · §4.4 Shortcut Connections</span></div>}
  </>;
};

export const Lesson43FeedForwardGELUVoiced: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 4.3 · FEED FORWARD + GELU · KHMER VOICE"
    scenes={{title: TitleScene, why: WhyScene, formula: FormulaScene, curve: CurveScene, predict: PredictScene, ffn: FfnScene, shape: ShapeScene, params: ParamsScene, recap: RecapScene}}
    hues={{title: '#2a2f6a', why: '#2a2f6a', formula: '#30306a', curve: '#164a4a', predict: '#4a4018', ffn: '#164a4a', shape: '#30306a', params: '#4a4018', recap: '#2a2f6a'}} />;
