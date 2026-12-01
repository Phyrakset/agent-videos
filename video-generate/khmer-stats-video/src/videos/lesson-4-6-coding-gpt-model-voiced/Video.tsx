import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 4.6 — Coding the GPT Model. Identity: "Observatory Tower" — deep teal night, mint tower floors, coral output head, lavender embeddings, dots motif. */
export const compositionId = 'Lesson46CodingGPTModelVoiced';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-4-6-coding-gpt-model-voiced';
const T: Theme = {bg0: '#061113', bg1: '#143034', ink: '#effcf8', dim: 'rgba(220,240,236,0.64)', a1: '#4fe0b0', a2: '#ff6b6b', a3: '#c9a7ff',
  gold: '#ffd166', coral: '#ff6b6b', panel: 'rgba(12,26,28,0.95)', line: 'rgba(79,224,176,0.32)', motif: 'dots'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;
const MONO = 'DejaVu Sans Mono, monospace';

// ch04.ipynb GPTModel (seed 123) — recomputed in calc-l46.py with the repository's GPT-2 BPE files
const BATCH = [[6109, 3626, 6100, 345], [6109, 1110, 6622, 257]];
const WORDS = [['Every', ' effort', ' moves', ' you'], ['Every', ' day', ' holds', ' a']];
const FLOORS: [string, string][] = [['out_head  Linear(768 → 50257)', 'out'], ['final_norm  LayerNorm', 'norm'], ['trf_blocks  × 12', 'blk'], ['drop_emb  Dropout', 'drop'], ['tok_emb + pos_emb', 'emb']];
const colorOf = (k: string) => k === 'out' ? T.a2 : k === 'norm' ? T.gold : k === 'blk' ? T.a1 : k === 'emb' ? T.a3 : '#ffffff88';

const Tower: React.FC<{f: number; s: number; n: number; stackN?: number}> = ({f, s, n, stackN = 0}) =>
  <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center', marginTop: 10}}>
    {FLOORS.map(([lab, k], i) => { const idx = FLOORS.length - 1 - i; if (idx >= n) return <div key={i} style={{height: 64}} />; const c = colorOf(k); const p = ease(ramp(f, s + idx * 12, s + idx * 12 + 18));
      return <div key={i} style={{width: 720, height: k === 'blk' ? 120 : 64, borderRadius: 14, border: `4px solid ${c}`, background: `${c}1c`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
        fontFamily: MONO, fontSize: 25, fontWeight: 800, color: c, transform: `translateY(${(1 - p) * -60}px)`, opacity: p}}>
        {k === 'blk' ? <div style={{display: 'flex', gap: 6}}>{Array.from({length: 12}).map((_, j) => <div key={j} style={{width: 44, height: 70, borderRadius: 6, background: j < stackN ? T.a1 : `${T.a1}33`, color: '#061113', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{j + 1}</div>)}</div> : lab}
      </div>; })}
  </div>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l01');
  return <>
    <Title f={f} lesson="Lesson 4.6" title="Coding the GPT Model" sub="Build a Large Language Model (From Scratch) · §4.6 · pp. 117–121" edition="Full-Section Lesson" />
    <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', flexDirection: 'column-reverse', alignItems: 'center', gap: 6}}>
      {[T.a3, '#ffffff88', T.a1, T.a1, T.a1, T.gold, T.a2].map((c, i) => <div key={i} style={{width: 260 - i * 14, height: 22, borderRadius: 6, background: c, opacity: ramp(f, s + 25 + i * 7, s + 35 + i * 7)}} />)}
    </div>
  </>;
};

const ArchScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l02'), l03 = at('l03'), l04 = at('l04');
  const n = f >= l04 ? 5 : f >= l03 ? 4 : 2;
  const stackN = f >= l03 ? Math.min(12, Math.floor((f - l03) / 5)) : 0;
  return <>
    <Heading f={f} start={s} en="GPTModel Architecture" kh="ពី Token IDs ទៅ Logits" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490}}>
      <Tower f={f} s={s} n={n} stackN={stackN} />
      {f >= l04 && <div style={{position: 'absolute', right: 26, top: 18, padding: '8px 16px', borderRadius: 12, background: T.a2, color: '#061113', fontFamily: FONT, fontSize: 26, fontWeight: 900, transform: `scale(${pop(f, l04 + 20)}) rotate(4deg)`}}>50,257 logits</div>}
    </Panel></div>
  </>;
};

const DemoScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l05'), l06 = at('l06'), h01 = at('h01');
  return <>
    <Heading f={f} start={s} en="A Batch of Two Texts" kh="2 × 4 Tokens · GPT-2 BPE" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a3} style={{minHeight: 490}}>
      {WORDS.map((row, r) => <div key={r} style={{display: 'flex', gap: 12, marginTop: r ? 16 : 20, justifyContent: 'center'}}>
        {row.map((w, i) => { const p = pop(f, s + 10 + (r * 4 + i) * 5);
          return <div key={i} style={{width: 190, padding: '14px 0', borderRadius: 14, background: '#f3eefc', color: '#1c1430', textAlign: 'center', fontFamily: MONO, fontWeight: 800,
            transform: `translateY(${(1 - p) * -70}px) rotate(${(1 - p) * (i % 2 ? 8 : -8)}deg)`, boxShadow: '0 6px 0 rgba(0,0,0,.35)'}}>
            <div style={{fontSize: 24}}>"{w}"</div><div style={{fontSize: 22, color: '#6a4fb0', marginTop: 4, opacity: f >= h01 ? 1 : 0}}>{BATCH[r][i]}</div></div>; })}
      </div>)}
      {f >= l06 && <div style={{marginTop: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, fontFamily: MONO, fontSize: 38, fontWeight: 900, opacity: ramp(f, l06, l06 + 15)}}>
        <span style={{color: T.a3}}>(2, 4)</span><span style={{color: T.dim}}>→</span><span style={{color: T.a2, transform: `scale(${pop(f, l06 + 30)})`}}>(2, 4, 50257)</span></div>}
    </Panel></div>
    <ReadCard f={f} start={h01} top={1000}>Token IDs៖ 6109 3626 6100 345 និង 6109 1110 6622 257 (6109 = "Every")។</ReadCard>
  </>;
};

const PredictScene: React.FC<{f: number}> = ({f}) =>
  <>
    <Heading f={f} start={at('l07')} en="Predict · Total Parameters" kh="sum(p.numel() for p in model.parameters())" color={T.gold} />
    <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 30}}>total params ≈ ?</span>} promptH={70} options={['85 million', '124 million', '163 million']} correct={2}
      showAt={at('l07') + 20} thinkId="h02" selectId="h03" revealAt={at('l08')} mono />
    <ThinkRing f={f} id="h02" x={180} y={1010} />
  </>;

const TyingScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l08'), l09 = at('l09'), l10 = at('l10'), l11 = at('l11');
  const c = ease(ramp(f, s + 5, s + 45)); const z = 1 + .16 * Math.sin(Math.PI * ramp(f, s + 45, s + 85));
  const sub = ease(ramp(f, l10 + 40, l10 + 90));
  const shown = f >= l10 ? Math.round(163009536 - 38597376 * sub) : Math.round(163009536 * c);
  return <>
    <Heading f={f} start={s} en="163M, Not 124M: Weight Tying" kh="tok_emb ↔ out_head" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a2} style={{minHeight: 490}}>
      <div style={{fontFamily: MONO, fontSize: 80, fontWeight: 900, color: f >= l10 && sub > .99 ? T.a1 : T.gold, textAlign: 'center', marginTop: 10, transform: `scale(${f < l09 ? z : 1})`}}>{shown.toLocaleString('en-US')}</div>
      {f >= l09 && <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30, marginTop: 30, opacity: ramp(f, l09, l09 + 15)}}>
        {[['tok_emb', T.a3], ['out_head', T.a2]].map(([n, col], i) => <React.Fragment key={n}>
          <div style={{width: 300, padding: '18px 0', borderRadius: 14, border: `4px solid ${col}`, textAlign: 'center', fontFamily: MONO, fontWeight: 800, color: col,
            opacity: i === 1 && f >= l10 ? 1 - .7 * sub : 1, textDecoration: i === 1 && sub > .5 && f < l11 ? 'line-through' : 'none'}}>
            <div style={{fontSize: 28}}>{n}</div><div style={{fontSize: 22, color: T.dim, marginTop: 4}}>(50257, 768)</div></div>
          {i === 0 && <div style={{fontFamily: FONT, fontSize: 40, color: f >= l11 ? T.dim : T.gold}}>{f >= l11 ? '≠' : '='}</div>}
        </React.Fragment>)}
      </div>}
      {f >= l10 && <div style={{fontFamily: MONO, fontSize: 25, color: T.ink, textAlign: 'center', marginTop: 24}}>163,009,536 − 38,597,376 = 124,412,160</div>}
      {f >= l11 && <div style={{fontFamily: KH, fontSize: 25, color: T.a1, textAlign: 'center', marginTop: 16, opacity: ramp(f, l11 + 10, l11 + 25)}}>សៀវភៅ៖ Layers ដាច់ដោយឡែក → Training ល្អជាង</div>}
    </Panel></div>
  </>;
};

const MemoryScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l12'), h04 = at('h04'); const portal = ease(ramp(f, s, s + 30));
  const fill = ease(ramp(f, s + 30, s + 90));
  return <>
    <Heading f={f} start={s} en="How Much Memory?" kh="float32 = 4 bytes" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, transform: `scale(${.6 + .4 * portal})`, opacity: portal}}><Panel glow={T.a3} style={{minHeight: 490}}>
      <div style={{fontFamily: MONO, fontSize: 84, fontWeight: 900, color: T.a3, textAlign: 'center', marginTop: 30}}>{(621.83 * fill).toFixed(2)} MB</div>
      <div style={{height: 50, borderRadius: 25, border: `4px solid ${T.a3}`, marginTop: 30, overflow: 'hidden'}}><div style={{height: '100%', width: `${100 * fill}%`, background: `linear-gradient(90deg, ${T.a3}, ${T.a1})`}} /></div>
      {f >= h04 && <div style={{fontFamily: MONO, fontSize: 25, color: T.ink, textAlign: 'center', marginTop: 34, lineHeight: 1.7, opacity: ramp(f, h04, h04 + 15)}}>163,009,536 × 4 bytes<br />÷ 1024 ÷ 1024 = 621.83 MB</div>}
    </Panel></div>
    <ReadCard f={f} start={h04} top={1000}>នេះគ្រាន់តែជា Parameters ប៉ុណ្ណោះ (មិនរាប់ Activations ពេល Training)។</ReadCard>
  </>;
};

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const l13 = at('l13');
  return <>
    <Heading f={f} start={at('h05')} en="Recap · GPTModel" kh="សង្ខេប §4.6" color={T.a1} />
    <Checklist f={f} start={at('h05')} gap={22} top={420} rows={[
      {en: 'emb → dropout → 12 blocks', kh: 'final_norm → out_head', c: T.a1},
      {en: '(2, 4) → (2, 4, 50257)', kh: 'Logits សម្រាប់ Token នីមួយៗ', c: T.a3},
      {en: '163,009,536 parameters', kh: 'Weight tying → 124,412,160', c: T.a2},
      {en: '≈ 621.83 MB (float32)', kh: 'Memory សម្រាប់ Parameters', c: T.gold}]} />
    {f >= l13 && <div style={{position: 'absolute', left: 64, right: 64, top: 960, textAlign: 'center', transform: `scale(${pop(f, l13)})`}}>
      <span style={{padding: '12px 24px', borderRadius: 999, border: `3px solid ${T.a1}`, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a1}}>Next · §4.7 Generating Text</span></div>}
  </>;
};

export const Lesson46CodingGPTModelVoiced: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 4.6 · CODING THE GPT MODEL · KHMER VOICE"
    scenes={{title: TitleScene, arch: ArchScene, demo: DemoScene, predict: PredictScene, tying: TyingScene, memory: MemoryScene, recap: RecapScene}}
    hues={{title: '#143a34', arch: '#143a34', demo: '#2c1c4a', predict: '#4a4018', tying: '#4a1c1c', memory: '#2c1c4a', recap: '#143a34'}} />;
