import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 3.3 — Attending to Different Parts of the Input with Self-Attention. Identity: "Mixing Desk" — graphite console, coral query, mint faders, violet context, hex motif. */
export const compositionId = 'Lesson33SimpleSelfAttentionVoiced';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-3-3-simple-self-attention-voiced';
const T: Theme = {bg0: '#0b0c10', bg1: '#20232b', ink: '#f6f7fb', dim: 'rgba(230,232,240,0.62)', a1: '#ff7a59', a2: '#4ce0a6', a3: '#a596ff',
  gold: '#ffd166', coral: '#ff7a59', panel: 'rgba(22,24,30,0.95)', line: 'rgba(76,224,166,0.35)', motif: 'hex'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;
const MONO = 'DejaVu Sans Mono, monospace';

// Author's ch03.ipynb inputs and outputs (recomputed: calc-l33.py)
const W6 = ['Your', 'journey', 'starts', 'with', 'one', 'step'];
const X = [[0.43, 0.15, 0.89], [0.55, 0.87, 0.66], [0.57, 0.85, 0.64], [0.22, 0.58, 0.33], [0.77, 0.25, 0.10], [0.05, 0.80, 0.55]];
const S2 = [0.9544, 1.4950, 1.4754, 0.8434, 0.7070, 1.0865];
const W2 = [0.1385, 0.2379, 0.2333, 0.1240, 0.1082, 0.1581];
const Z2 = [0.4419, 0.6515, 0.5683];
const WA = [[0.2098, 0.2006, 0.1981, 0.1242, 0.1220, 0.1452], [0.1385, 0.2379, 0.2333, 0.1240, 0.1082, 0.1581], [0.1390, 0.2369, 0.2326, 0.1242, 0.1108, 0.1565],
  [0.1435, 0.2074, 0.2046, 0.1462, 0.1263, 0.1720], [0.1526, 0.1958, 0.1975, 0.1367, 0.1879, 0.1295], [0.1385, 0.2184, 0.2128, 0.1420, 0.0988, 0.1896]];
const ZA = [[0.4421, 0.5931, 0.5790], [0.4419, 0.6515, 0.5683], [0.4431, 0.6496, 0.5671], [0.4304, 0.6298, 0.5510], [0.4671, 0.5910, 0.5266], [0.4177, 0.6503, 0.5645]];
const f2 = (v: number) => v.toFixed(2), f4 = (v: number) => v.toFixed(4);

const Cell: React.FC<{v: string; c?: string; w?: number; on?: boolean}> = ({v, c = T.a2, w = 108, on}) =>
  <div style={{width: w, height: 46, borderRadius: 9, border: `2px solid ${on ? c : c + '55'}`, background: on ? `${c}33` : '#ffffff08', fontFamily: MONO, fontSize: 23, fontWeight: 700,
    color: T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{v}</div>;

const InputRows: React.FC<{f: number; start: number; q?: boolean; dim?: boolean}> = ({f, start, q, dim}) => <div>
  {X.map((r, i) => { const st = start + i * 7; const isQ = q && i === 1;
    return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, opacity: ramp(f, st, st + 10) * (dim && !isQ ? .55 : 1),
      transform: `translateX(${(1 - pop(f, st)) * -200}px) rotate(${(1 - pop(f, st)) * -4}deg)`}}>
      <span style={{width: 130, fontFamily: FONT, fontSize: 25, fontWeight: 800, color: isQ ? T.a1 : T.ink}}>{W6[i]}</span>
      <span style={{width: 50, fontFamily: MONO, fontSize: 20, color: T.dim}}>x{i + 1}</span>
      {r.map((v, c) => <Cell key={c} v={f2(v)} c={isQ ? T.a1 : T.a3} on={isQ} />)}
    </div>; })}
</div>;

const Fader: React.FC<{v: number; max: number; c: string; label: string; val: string; on?: boolean}> = ({v, max, c, label, val, on}) =>
  <div style={{flex: 1, textAlign: 'center'}}>
    <div style={{fontFamily: MONO, fontSize: 22, color: on ? T.gold : T.ink, fontWeight: 800, marginBottom: 6}}>{val}</div>
    <div style={{height: 250, width: 16, margin: '0 auto', borderRadius: 8, background: '#ffffff14', position: 'relative'}}>
      <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 250 * v / max, borderRadius: 8, background: c}} />
      <div style={{position: 'absolute', left: -22, width: 60, height: 22, bottom: 250 * v / max - 11, borderRadius: 6, background: on ? T.gold : '#d9dbe3', boxShadow: '0 3px 0 rgba(0,0,0,.4)'}} />
    </div>
    <div style={{fontFamily: FONT, fontSize: 23, fontWeight: 800, color: on ? T.gold : T.dim, marginTop: 10}}>{label}</div>
  </div>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l01'), l02 = at('l02'), l03 = at('l03');
  return <>
    <Title f={f} lesson="Lesson 3.3" title="Attending to Different Parts of the Input with Self-Attention" sub="Build a Large Language Model (From Scratch) · §3.3.1–3.3.2 · pp. 55–63" edition="Full-Section Lesson" />
    {f >= l02 && <div style={{position: 'absolute', left: 64, right: 64, top: 760, textAlign: 'center'}}>
      <div style={{display: 'inline-block', fontFamily: FONT, fontSize: 44, fontWeight: 800, color: T.a2, padding: '8px 26px', border: `4px solid ${T.a2}`, borderRadius: 18, transform: `scale(${pop(f, l02 + 4)})`}}>“self” = one sequence</div>
      {f >= l03 && <div style={{marginTop: 26, display: 'flex', justifyContent: 'center', gap: 30, opacity: ramp(f, l03, l03 + 12)}}>
        <Tag c={T.dim}>older: Input ↔ Output</Tag><Tag c={T.a2}>self: Input ↔ Input</Tag></div>}
    </div>}
  </>;
};

const InputsScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l04'), l05 = at('l05'), l06 = at('l06'), l07 = at('l07');
  return <>
    <Heading f={f} start={s} en="3.3.1 · Simple Self-Attention" kh="គ្មាន Trainable Weights · សម្រាប់ពន្យល់" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a3} style={{minHeight: 490}}>
      <div style={{display: 'flex', gap: 12, marginBottom: 14}}><Tag c={T.a3}>inputs (6 × 3)</Tag>{f >= l06 && <Tag c={T.a2} style={{transform: `scale(${pop(f, l06)})`}}>goal: z⁽ⁱ⁾ = weighted sum</Tag>}</div>
      {f >= l05 && <InputRows f={f} start={l05 + 10} />}
      {f >= l07 && <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 6, opacity: ramp(f, l07, l07 + 12)}}>
        <span style={{width: 188, fontFamily: FONT, fontSize: 25, fontWeight: 800, color: T.a2}}>z (context)</span>
        {[0, 1, 2].map(c => <Cell key={c} v="?" c={T.a2} on={Math.floor((f - l07) / 12) % 3 === c} />)}</div>}
    </Panel></div>
  </>;
};

const Step1Scene: React.FC<{f: number}> = ({f}) => {
  const s = at('l08'), l09 = at('l09'), l10 = at('l10'), h01 = at('h01');
  const zoom = f >= l09 && f < l10;
  return <>
    <Heading f={f} start={s} en="Step 1 · Attention Scores ω" kh="Query = journey (x2) · Dot Product" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490}}>
      {zoom ? <div style={{transform: `scale(${1 + .15 * ease(ramp(f, l09, l09 + 20))})`, transformOrigin: 'left top', padding: 10}}>
        <div style={{fontFamily: MONO, fontSize: 28, color: T.dim, marginBottom: 18}}>x1 · x2 = ω21</div>
        {[0, 1, 2].map(c => <div key={c} style={{fontFamily: MONO, fontSize: 32, color: T.ink, marginBottom: 12, opacity: ramp(f, l09 + 10 + c * 14, l09 + 20 + c * 14)}}>
          <span style={{color: T.a3}}>{f2(X[0][c])}</span> × <span style={{color: T.a1}}>{f2(X[1][c])}</span> = {f4(X[0][c] * X[1][c])}</div>)}
        <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 800, color: T.gold, marginTop: 10, opacity: ramp(f, l09 + 60, l09 + 72)}}>sum = 0.9544</div>
      </div> : <>
        {W6.map((w, i) => { const p = ramp(f, s + 30 + i * 10, s + 50 + i * 10);
          return <div key={w} style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12}}>
            <span style={{width: 120, fontFamily: FONT, fontSize: 25, fontWeight: 800, color: i === 1 ? T.a1 : T.ink}}>{w}</span>
            <div style={{flex: 1, height: 44, borderRadius: 8, background: '#ffffff0c', position: 'relative'}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(f >= l10 ? S2[i] / 1.6 : .04) * 100 * (f >= l10 ? ease(ramp(f, l10 + i * 6, l10 + 20 + i * 6)) : 1)}%`, borderRadius: 8, background: i === 1 ? T.a1 : T.a3, opacity: .85}} />
              <div style={{position: 'absolute', right: 12, top: 6, fontFamily: MONO, fontSize: 24, fontWeight: 800, color: T.ink, opacity: p}}>ω2{i + 1} = {f4(S2[i])}</div>
            </div></div>; })}
      </>}
    </Panel></div>
    <ReadCard f={f} start={h01} top={985}>Scores ពិតពី notebook៖ journey·journey = 1.4950 ខ្ពស់បំផុត · one = 0.7070 ទាបបំផុត។</ReadCard>
  </>;
};

const Step2Scene: React.FC<{f: number}> = ({f}) => {
  const s = at('l11'), l12 = at('l12'), l13 = at('l13');
  const soft = f >= l12 + 60;
  const simple = [0.1455, 0.2278, 0.2249, 0.1285, 0.1077, 0.1656];
  const t = ease(ramp(f, l12 + 60, l12 + 110));
  return <>
    <Heading f={f} start={s} en="Step 2 · Normalize → Attention Weights" kh="បូកស្មើ 1 · Softmax" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a2} style={{minHeight: 490}}>
      <div style={{display: 'flex', gap: 12, marginBottom: 10}}><Tag c={soft ? T.dim : T.a2}>ω / sum(ω)</Tag>{f >= l12 + 50 && <Tag c={T.a2} style={{transform: `scale(${pop(f, l12 + 50)})`}}>softmax</Tag>}
        {f >= l13 && <Tag c={T.gold} style={{transform: `scale(${pop(f, l13)})`}}>torch.softmax(·, dim=0)</Tag>}</div>
      <div style={{display: 'flex', gap: 6, marginTop: 10}}>
        {W6.map((w, i) => { const v = soft ? simple[i] + (W2[i] - simple[i]) * t : simple[i] * ease(ramp(f, s + 20, s + 60));
          return <Fader key={w} v={v} max={.26} c={T.a2} label={w} val={f4(soft ? (t > .99 ? W2[i] : v) : simple[i])} />; })}
      </div>
      <div style={{fontFamily: MONO, fontSize: 24, color: T.gold, marginTop: 10, opacity: ramp(f, s + 60, s + 72)}}>sum = 1.0000</div>
    </Panel></div>
  </>;
};

const PredictScene: React.FC<{f: number}> = ({f}) => {
  const l15 = at('l15');
  return <>
    <Heading f={f} start={at('l14')} en="Predict · Highest Weight for journey" kh="Query = journey" color={T.gold} />
    {f < l15 + 60 ? <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 30}}>query “journey” → top weight?</span>} promptH={70} options={['starts', 'journey', 'step']} correct={1}
      showAt={at('l14') + 20} thinkId="h02" selectId="h03" revealAt={l15} why="journey 0.2379 > starts 0.2333 > step 0.1581" mono /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.gold} style={{minHeight: 470}}>
        <div style={{display: 'flex', gap: 6}}>{W6.map((w, i) => <Fader key={w} v={W2[i]} max={.26} c={i === 1 ? T.gold : T.a2} label={w} val={f4(W2[i])} on={i === 1} />)}</div>
        <div style={{fontFamily: MONO, fontSize: 24, color: T.gold, marginTop: 10}}>0.1385 + 0.2379 + 0.2333 + 0.1240 + 0.1082 + 0.1581 = 1.0000</div>
      </Panel></div>}
    <ThinkRing f={f} id="h02" x={180} y={1010} />
  </>;
};

const Step3Scene: React.FC<{f: number}> = ({f}) => {
  const s = at('l16'), l17 = at('l17');
  return <>
    <Heading f={f} start={s} en="Step 3 · Context Vector z2" kh="Σ weight × input" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a3} style={{minHeight: 490}}>
      {X.map((r, i) => { const st = s + 20 + i * 12;
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, opacity: ramp(f, st, st + 10), transform: `translateX(${(1 - pop(f, st)) * 300}px)`}}>
          <span style={{width: 96, fontFamily: MONO, fontSize: 22, color: T.a2}}>{f4(W2[i])}</span><span style={{width: 26, fontFamily: MONO, fontSize: 22, color: T.dim}}>×</span>
          <span style={{width: 110, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: T.ink}}>{W6[i]}</span>
          {r.map((v, c) => <Cell key={c} v={f4(W2[i] * v)} c={T.a3} w={120} />)}</div>; })}
      {f >= l17 && <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 10, transform: `scale(${1 + .1 * Math.sin(Math.PI * ramp(f, l17, l17 + 16))})`, transformOrigin: 'left'}}>
        <span style={{width: 240, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.gold}}>z2 = Σ</span>
        {Z2.map((v, c) => <Cell key={c} v={f4(v)} c={T.gold} w={120} on />)}</div>}
    </Panel></div>
  </>;
};

const AllScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l18'), l19 = at('l19'), l20 = at('l20'), l21 = at('l21'), h04 = at('h04');
  const portal = ease(ramp(f, s, s + 30));
  const showZ = f >= l21;
  return <>
    <Heading f={f} start={s} en="3.3.2 · All Tokens at Once" kh="inputs @ inputs.T → softmax → @ inputs" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, transform: `scale(${.6 + .4 * portal})`, opacity: portal}}><Panel glow={T.a2} style={{minHeight: 490}}>
      <div style={{display: 'flex', gap: 10, marginBottom: 10}}><Tag c={T.a2}>{showZ ? 'context vecs (6, 3)' : f >= l20 ? 'attn_weights (6, 6)' : 'attn_scores (6, 6)'}</Tag>
        {f >= l20 && !showZ && <Tag c={T.gold}>each row sums to 1</Tag>}</div>
      {!showZ ? WA.map((r, i) => <div key={i} style={{display: 'flex', gap: 5, marginBottom: 5, alignItems: 'center'}}>
        <span style={{width: 100, fontFamily: FONT, fontSize: 20, fontWeight: 800, color: T.dim}}>{W6[i]}</span>
        {r.map((v, j) => { const st = l19 + 10 + (i * 6 + j) * 1.5; return <div key={j} style={{width: 122, height: 46, borderRadius: 6, background: `rgba(76,224,166,${(v - .09) * 4})`, fontFamily: MONO, fontSize: 19, fontWeight: 700,
          color: T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ramp(f, st, st + 8), border: i === 1 && f >= l20 ? `2px solid ${T.a1}` : 'none'}}>{f >= l20 ? f4(v) : ''}</div>; })}
      </div>) : ZA.map((r, i) => { const on = i === 1 && f >= l21 + 50;
        return <div key={i} style={{display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center', opacity: ramp(f, l21 + i * 6, l21 + i * 6 + 10)}}>
          <span style={{width: 150, fontFamily: FONT, fontSize: 23, fontWeight: 800, color: on ? T.gold : T.dim}}>{on ? 'z2 ✓' : `z${i + 1}`}</span>
          {r.map((v, c) => <Cell key={c} v={f4(v)} c={on ? T.gold : T.a3} w={150} on={on} />)}</div>; })}
    </Panel></div>
    <ReadCard f={f} start={h04} top={985}>Matrix Multiplication ធ្វើការដដែលនឹង for-loops តែលឿនជាង៖ attn_weights @ inputs → (6, 3)។</ReadCard>
  </>;
};

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const l22 = at('l22');
  return <>
    <Heading f={f} start={at('h05')} en="Recap · Simple Self-Attention" kh="សង្ខេប §3.3" color={T.a2} />
    <Checklist f={f} start={at('h05')} gap={22} top={420} rows={[
      {en: '1 · Scores ω = dot products', kh: 'journey · Your = 0.9544', c: T.a1},
      {en: '2 · Softmax → weights (sum 1)', kh: 'journey 0.2379 ខ្ពស់ជាងគេ', c: T.a2},
      {en: '3 · z = Σ weight × input', kh: 'z2 = [0.4419, 0.6515, 0.5683]', c: T.a3},
      {en: 'All at once: matrix math', kh: '(6, 6) weights → (6, 3) context', c: T.gold}]} />
    {f >= l22 && <div style={{position: 'absolute', left: 64, right: 64, top: 960, textAlign: 'center', transform: `scale(${pop(f, l22)})`}}>
      <span style={{padding: '12px 24px', borderRadius: 999, border: `3px solid ${T.a1}`, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a1}}>Next · §3.4 Trainable Weights</span></div>}
  </>;
};

export const Lesson33SimpleSelfAttentionVoiced: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 3.3 · SELF-ATTENTION · KHMER VOICE"
    scenes={{title: TitleScene, inputs: InputsScene, step1: Step1Scene, step2: Step2Scene, predict: PredictScene, step3: Step3Scene, all: AllScene, recap: RecapScene}}
    hues={{title: '#3a2b4a', inputs: '#3a2b4a', step1: '#4a2418', step2: '#184a38', predict: '#4a4018', step3: '#3a2b4a', all: '#184a38', recap: '#184a38'}} />;
