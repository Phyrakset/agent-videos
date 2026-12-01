import React from 'react';
import {FONT, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 4.7 — Generating Text. Identity: "Typewriter Loop" — ink-violet desk, amber typed tokens, sky-blue logits, rose probabilities, paper motif. */
export const compositionId = 'Lesson47GeneratingTextVoiced';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-4-7-generating-text-voiced';
const T: Theme = {bg0: '#0e0c14', bg1: '#2a2440', ink: '#f7f3ff', dim: 'rgba(232,226,250,0.64)', a1: '#ffcf5c', a2: '#7ad7ff', a3: '#ff8fb1',
  gold: '#ffd166', coral: '#ff8fb1', panel: 'rgba(22,19,32,0.95)', line: 'rgba(255,207,92,0.32)', motif: 'paper'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;
const MONO = 'DejaVu Sans Mono, monospace';

// ch04.ipynb generate_text_simple, untrained GPTModel (seed 123, eval) — recomputed in calc-l47.py with the repository BPE files
const START = [15496, 11, 314, 716];
const START_W = ['Hello', ',', ' I', ' am'];
const NEW = [27018, 24086, 47843, 30961, 42348, 7267];
const NEW_W = [' Feature', 'iman', ' Byes', 'wick', 'attribute', ' argue'];
const PMAX = [0.000205, 0.000249, 0.000211, 0.000280, 0.000139, 0.000253];

const Chip: React.FC<{w: string; id: number; c: string; p: number; showId?: boolean}> = ({w, id, c, p, showId = true}) =>
  <div style={{padding: '10px 12px', borderRadius: 12, border: `3px solid ${c}`, background: `${c}1e`, textAlign: 'center', fontFamily: MONO, fontWeight: 800, transform: `scale(${.6 + .4 * p})`, opacity: p}}>
    <div style={{fontSize: 22, color: T.ink, whiteSpace: 'pre'}}>{JSON.stringify(w).slice(1, -1)}</div>{showId && <div style={{fontSize: 18, color: c, marginTop: 2}}>{id}</div>}</div>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l01'); const text = 'Hello, I am ▍'; const n = Math.floor(ramp(f, s + 25, s + 75) * text.length);
  return <>
    <Title f={f} lesson="Lesson 4.7" title="Generating Text" sub="Build a Large Language Model (From Scratch) · §4.7 · pp. 122–127" edition="Full-Section Lesson" />
    <div style={{position: 'absolute', left: 0, right: 0, top: 730, textAlign: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 800, color: T.a1}}>{text.slice(0, n)}</div>
  </>;
};

const LoopScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l02'); const t = ease(ramp(f, s + 20, s + 100));
  const nodes: [string, string][] = [['input tokens', T.a1], ['GPT model', T.a2], ['next token', T.a3]];
  return <>
    <Heading f={f} start={s} en="One Token at a Time" kh="ទាយ → បន្ថែម → ទាយម្ដងទៀត" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490}}>
      <svg width="900" height="430" viewBox="0 0 900 430">
        <path d="M 450 70 A 170 170 0 1 1 449 70" fill="none" stroke={T.a1} strokeWidth="10" strokeDasharray={`${1070 * t} 2000`} strokeLinecap="round" />
        {nodes.map(([n, c], i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 3; const x = 450 + 170 * Math.cos(a), y = 240 + 170 * Math.sin(a);
          return <g key={n} opacity={ramp(f, s + 10 + i * 15, s + 25 + i * 15)}><rect x={x - 130} y={y - 34} width="260" height="68" rx="16" fill="#16131f" stroke={c} strokeWidth="5" />
            <text x={x} y={y + 9} fill={c} fontFamily={MONO} fontSize="26" fontWeight="800" textAnchor="middle">{n}</text></g>; })}
        <text x="450" y="250" fill={T.dim} fontFamily={MONO} fontSize="24" textAnchor="middle" opacity={ramp(f, s + 100, s + 115)}>append & repeat</text>
      </svg>
    </Panel></div>
  </>;
};

const StepScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l03'), l04 = at('l04'), l05 = at('l05');
  const words = ['am', 'is', 'the', 'a', 'Feature'];
  const logit = [1.2, 0.4, 2.6, 1.9, 0.9]; const ex = logit.map(Math.exp); const sum = ex.reduce((a, b) => a + b); const prob = ex.map(v => v / sum);
  const showP = f >= l04; const win = 2;
  return <>
    <Heading f={f} start={s} en="logits[:, -1, :] → softmax → argmax" kh="Greedy Decoding" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a2} style={{minHeight: 490}}>
      <div style={{display: 'flex', gap: 10, marginBottom: 20}}>{['Hello', ',', ' I', ' am'].map((w, i) => <div key={i} style={{flex: 1, padding: '8px 0', borderRadius: 10, textAlign: 'center', fontFamily: MONO, fontSize: 22,
        border: `3px solid ${i === 3 ? T.a2 : '#ffffff22'}`, color: i === 3 ? T.a2 : T.dim, background: i === 3 ? `${T.a2}22` : 'transparent'}}>{w}</div>)}</div>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 22, height: 260, justifyContent: 'center'}}>
        {words.map((w, i) => { const v = showP ? prob[i] * 3 : logit[i] / 2.8; const h = 220 * v * ease(ramp(f, s + 20 + i * 5, s + 45 + i * 5)); const isWin = (f >= l04 + 60) && i === win;
          return <div key={w} style={{width: 120, textAlign: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 20, color: isWin ? T.a1 : T.dim, marginBottom: 4}}>{showP ? prob[i].toFixed(2) : logit[i].toFixed(1)}</div>
            <div style={{height: Math.min(230, h), borderRadius: 8, background: isWin ? T.a1 : showP ? T.a3 : T.a2, boxShadow: isWin ? `0 0 30px ${T.a1}` : 'none'}} />
            <div style={{fontFamily: MONO, fontSize: 22, color: T.ink, marginTop: 8}}>{w}</div></div>; })}
      </div>
      <div style={{fontFamily: MONO, fontSize: 22, color: T.dim, textAlign: 'center', marginTop: 10}}>{showP ? 'probabilities' : 'logits'} · 5 of 50,257 entries (illustrative)</div>
      {f >= l04 + 60 && <div style={{position: 'absolute', right: 26, top: 90, padding: '8px 16px', borderRadius: 12, background: T.a1, color: '#0e0c14', fontFamily: FONT, fontSize: 28, fontWeight: 900, transform: `scale(${pop(f, l04 + 60)}) rotate(4deg)`}}>argmax</div>}
      {f >= l05 && <div style={{fontFamily: MONO, fontSize: 22, color: T.a1, textAlign: 'center', marginTop: 8, opacity: ramp(f, l05 + 10, l05 + 25)}}>argmax(logits) = argmax(softmax(logits))</div>}
    </Panel></div>
  </>;
};

const CODE = ['def generate_text_simple(model, idx, max_new_tokens, context_size):', '    for _ in range(max_new_tokens):', '        idx_cond = idx[:, -context_size:]', '        with torch.no_grad():', '            logits = model(idx_cond)',
  '        logits = logits[:, -1, :]', '        probas = torch.softmax(logits, dim=-1)', '        idx_next = torch.argmax(probas, dim=-1, keepdim=True)', '        idx = torch.cat((idx, idx_next), dim=1)', '    return idx'];
const CodeScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l06'); const hl = f < s + 90 ? [1, 8] : [2];
  const z = 1 + .1 * Math.sin(Math.PI * ramp(f, s + 90, s + 150));
  return <>
    <Heading f={f} start={s} en="generate_text_simple" kh="Loop + crop context" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490}}>
      <div style={{transform: `scale(${z})`, transformOrigin: '5% 30%', marginTop: 6}}>
        {CODE.map((c, i) => <div key={i} style={{fontFamily: MONO, fontSize: 19, lineHeight: 1.75, whiteSpace: 'pre', color: hl.includes(i) ? T.a1 : T.ink, background: hl.includes(i) ? `${T.a1}22` : 'transparent', borderRadius: 6}}>{c}</div>)}
      </div>
    </Panel></div>
  </>;
};

const DemoScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l07'), l08 = at('l08'), h01 = at('h01');
  return <>
    <Heading f={f} start={s} en='Start: "Hello, I am"' kh="max_new_tokens = 6 · model.eval()" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490}}>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginTop: 10}}>
        {START.map((id, i) => <Chip key={'s' + i} w={START_W[i]} id={id} c={T.a1} p={pop(f, s + 10 + i * 6)} />)}
        {NEW.map((id, i) => f >= l08 ? <Chip key={'n' + i} w={f >= h01 ? NEW_W[i] : '?'} id={id} c={T.a3} p={pop(f, l08 + 30 + i * 14)} /> : null)}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 24, color: T.dim, marginTop: 30}}>
        <span>shape (1, 4)</span>{f >= l08 && <span style={{color: T.a3, opacity: ramp(f, l08 + 110, l08 + 125)}}>→ (1, 10)</span>}</div>
    </Panel></div>
    <ReadCard f={f} start={h01} top={1000}>Output IDs៖ 15496 11 314 716 27018 24086 47843 30961 42348 7267</ReadCard>
  </>;
};

const PredictScene: React.FC<{f: number}> = ({f}) =>
  <>
    <Heading f={f} start={at('l09')} en="Predict · Untrained Output" kh="Weights នៅ Random" color={T.gold} />
    <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 28}}>decode(output) = ?</span>} promptH={70}
      options={['Hello, I am a student and …', 'Hello, I am Featureiman Byeswick…', 'Error: no output']} correct={1}
      showAt={at('l09') + 20} thinkId="h02" selectId="h03" revealAt={at('l10')} mono />
    <ThinkRing f={f} id="h02" x={180} y={1010} />
  </>;

const ResultScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l10'), l11 = at('l11'), l12 = at('l12'); const portal = ease(ramp(f, s, s + 25));
  const text = 'Hello, I am Featureiman Byeswickattribute argue'; const n = Math.floor(ramp(f, s + 20, s + 80) * text.length);
  return <>
    <Heading f={f} start={s} en="Gibberish — For Now" kh="Model មិនទាន់ Training" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, transform: `scale(${.6 + .4 * portal})`, opacity: portal}}><Panel glow={T.a3} style={{minHeight: 490}}>
      <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 800, lineHeight: 1.5, minHeight: 110}}><span style={{color: T.a1}}>{text.slice(0, Math.min(n, 11))}</span><span style={{color: T.a3}}>{n > 11 ? text.slice(11, n) : ''}</span></div>
      {f >= l11 && <div style={{marginTop: 10}}>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 18, height: 170, justifyContent: 'center'}}>
          {PMAX.map((p, i) => <div key={i} style={{width: 110, textAlign: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 18, color: T.dim}}>{p.toFixed(4)}</div>
            <div style={{height: 300 * p / 0.0005 * 0.4 * ease(ramp(f, l11 + 10 + i * 6, l11 + 30 + i * 6)), borderRadius: 6, background: T.a3, marginTop: 4}} /></div>)}
        </div>
        <div style={{fontFamily: MONO, fontSize: 22, color: T.dim, textAlign: 'center', marginTop: 8}}>max probability per step · 1/50,257 ≈ 0.00002</div></div>}
      {f >= l12 && <div style={{textAlign: 'center', marginTop: 16}}><Tag c={T.a1}>Chapter 5 · pretraining</Tag></div>}
    </Panel></div>
  </>;
};

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const l13 = at('l13');
  return <>
    <Heading f={f} start={at('h04')} en="Recap · Generating Text" kh="សង្ខេប §4.7" color={T.a1} />
    <Checklist f={f} start={at('h04')} gap={22} top={420} rows={[
      {en: 'One token per step, appended', kh: 'Autoregressive loop', c: T.a1},
      {en: 'Last logits → softmax → argmax', kh: 'Greedy decoding', c: T.a2},
      {en: 'Crop to context_size', kh: 'generate_text_simple', c: T.gold},
      {en: 'Untrained → gibberish', kh: 'Training នៅជំពូកទី 5', c: T.a3}]} />
    {f >= l13 && <div style={{position: 'absolute', left: 64, right: 64, top: 960, textAlign: 'center', transform: `scale(${pop(f, l13)})`}}>
      <span style={{padding: '12px 24px', borderRadius: 999, border: `3px solid ${T.a1}`, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a1}}>Next · §5.1 Evaluating Text Models</span></div>}
  </>;
};

export const Lesson47GeneratingTextVoiced: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 4.7 · GENERATING TEXT · KHMER VOICE"
    scenes={{title: TitleScene, loop: LoopScene, step: StepScene, code: CodeScene, demo: DemoScene, predict: PredictScene, result: ResultScene, recap: RecapScene}}
    hues={{title: '#2a2440', loop: '#4a3a14', step: '#143a4a', code: '#4a3a14', demo: '#4a3a14', predict: '#4a4018', result: '#4a1c30', recap: '#2a2440'}} />;
