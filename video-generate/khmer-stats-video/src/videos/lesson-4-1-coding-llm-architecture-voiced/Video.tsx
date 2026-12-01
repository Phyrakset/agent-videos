import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 4.1 — Coding an LLM Architecture. Identity: "Architect's Blueprint" — blueprint blue, white line drawing, amber dimension tags, grid motif. */
export const compositionId = 'Lesson41CodingLLMArchitectureVoiced';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-4-1-coding-llm-architecture-voiced';
const T: Theme = {bg0: '#04122b', bg1: '#0b2a5a', ink: '#f2f7ff', dim: 'rgba(214,230,255,0.66)', a1: '#ffffff', a2: '#ffb020', a3: '#5ce1ff',
  gold: '#ffd166', coral: '#ff7a59', panel: 'rgba(6,26,60,0.95)', line: 'rgba(255,255,255,0.35)', motif: 'grid'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;
const MONO = 'DejaVu Sans Mono, monospace';

const CFG: [string, string, string][] = [['vocab_size', '50257', 'BPE vocabulary'], ['context_length', '1024', 'max input tokens'], ['emb_dim', '768', 'embedding size'],
  ['n_heads', '12', 'attention heads'], ['n_layers', '12', 'transformer blocks'], ['drop_rate', '0.1', 'drop 10% of hidden units'], ['qkv_bias', 'False', 'no Q/K/V bias']];
const FLOW = ['Token IDs (2, 4)', 'tok_emb + pos_emb', 'Dropout', 'Transformer Block × 12', 'Final LayerNorm', 'out_head (Linear)', 'Logits (2, 4, 50257)'];

const Block: React.FC<{label: string; c?: string; dashed?: boolean; w?: number; style?: React.CSSProperties}> = ({label, c = T.a1, dashed, w = 520, style}) =>
  <div style={{width: w, padding: '12px 0', borderRadius: 12, border: `3px ${dashed ? 'dashed' : 'solid'} ${c}`, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 800, color: c, background: `${c}12`, ...style}}>{label}</div>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l01'), l02 = at('l02');
  return <>
    <Title f={f} lesson="Lesson 4.1" title="Coding an LLM Architecture" sub="Build a Large Language Model (From Scratch) · §4.1 · pp. 93–98" edition="Full-Section Lesson" />
    <svg width="1080" height="380" style={{position: 'absolute', left: 0, top: 600}}>
      {[0, 1, 2, 3, 4].map(i => <rect key={i} x={340} y={20 + i * 60} width="400" height="46" rx="10" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="900" strokeDashoffset={900 * (1 - ramp(f, s + 30 + i * 8, s + 60 + i * 8))} />)}
      {f >= l02 && <text x="540" y="350" textAnchor="middle" fill={T.a2} fontSize="34" fontWeight="800" fontFamily="InterLocal" opacity={ramp(f, l02, l02 + 12)}>decoder-like LLM</text>}
    </svg>
  </>;
};

const BigScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l03');
  return <>
    <Heading f={f} start={s} en="Big Because of Parameters, Not Code" kh="Blocks ដដែលៗ · Parameters ច្រើន" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a2} style={{minHeight: 490, position: 'relative'}}>
      {Array.from({length: 12}).map((_, i) => { const st = s + 20 + i * 6; const t = pop(f, st);
        return <div key={i} style={{position: 'absolute', left: 40 + (i % 6) * 140, top: 40 + Math.floor(i / 6) * 120, width: 120, height: 90, borderRadius: 12, border: `3px solid ${T.a1}`,
          background: '#ffffff10', transform: `translateY(${(1 - t) * -80}px) rotate(${(1 - t) * 8}deg)`, opacity: f >= st ? 1 : 0, display: 'grid', placeItems: 'center', fontFamily: MONO, fontSize: 20, color: T.ink}}>block {i + 1}</div>; })}
      <div style={{position: 'absolute', left: 40, top: 320, fontFamily: KH, fontSize: 28, color: T.a2, opacity: ramp(f, s + 100, s + 112)}}>កូដតិច · Block ដដែល × 12 · Parameters ~124 Million</div>
    </Panel></div>
  </>;
};

const ConfigScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l04'), l05 = at('l05'), l06 = at('l06'), l07 = at('l07'), h01 = at('h01');
  const lit = f >= l07 ? [6] : f >= l06 ? [3, 4, 5] : f >= l05 ? [0, 1, 2] : [];
  return <>
    <Heading f={f} start={s} en="GPT_CONFIG_124M" kh="GPT-2 small · 124M (រាយការណ៍ដំបូង 117M)" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a2} style={{minHeight: 490}}>
      {f < l05 ? <div style={{textAlign: 'center', paddingTop: 70, transform: `scale(${1 + .3 * (1 - ease(ramp(f, s, s + 24)))})`}}>
        <div style={{fontFamily: MONO, fontSize: 110, fontWeight: 800, color: T.a2}}>124M</div><div style={{fontFamily: MONO, fontSize: 32, color: T.dim, marginTop: 10}}>parameters · (first reported 117M)</div></div> :
        CFG.map(([k, v, d], i) => { const on = lit.includes(i);
          return <div key={k} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '9px 12px', borderRadius: 10, marginBottom: 6, background: on ? `${T.a2}26` : 'transparent', border: `2px solid ${on ? T.a2 : 'transparent'}`}}>
            <span style={{width: 250, fontFamily: MONO, fontSize: 26, color: on ? T.a2 : T.ink, fontWeight: 800}}>{k}</span>
            <span style={{width: 120, fontFamily: MONO, fontSize: 26, color: T.a3, fontWeight: 800}}>{v}</span>
            <span style={{fontFamily: FONT, fontSize: 23, color: T.dim}}>{d}</span></div>; })}
    </Panel></div>
    <ReadCard f={f} start={h01} top={985}>Chapter ក្រោយៗនឹង Load Pretrained Weights ទំហំ 345M, 762M និង 1,542M ចូលក្នុងកូដដដែល។</ReadCard>
  </>;
};

const DummyScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l08'), l09 = at('l09');
  const portal = ease(ramp(f, s, s + 30));
  const step = f >= l09 ? Math.min(FLOW.length - 1, Math.floor((f - l09 - 10) / 26)) : -1;
  return <>
    <Heading f={f} start={s} en="DummyGPTModel: The Skeleton" kh="Placeholders សម្រាប់ Transformer Block និង LayerNorm" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 420, transform: `scale(${.6 + .4 * portal})`, opacity: portal}}><Panel glow={T.a3} style={{minHeight: 500}}>
      {FLOW.map((b, i) => { const ph = i === 3 || i === 4; const on = i === step;
        return <div key={b} style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 6}}>
          <Block label={b} w={560} dashed={ph} c={on ? T.a2 : ph ? T.a3 : T.a1} style={{transform: `scale(${on ? 1.06 : 1})`, background: on ? `${T.a2}26` : undefined, padding: '8px 0'}} />
          {ph && <span style={{fontFamily: FONT, fontSize: 21, color: T.a3}}>placeholder</span>}</div>; })}
    </Panel></div>
  </>;
};

const BatchScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l10'), l11 = at('l11');
  const rows = [['Every', ' effort', ' moves', ' you', 6109, 3626, 6100, 345], ['Every', ' day', ' holds', ' a', 6109, 1110, 6622, 257]];
  return <>
    <Heading f={f} start={s} en="Tokenize a Batch of Two Texts" kh="batch (2, 4) · GPT-2 BPE" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490}}>
      {rows.map((r, k) => <div key={k} style={{marginBottom: 30}}>
        <div style={{display: 'flex', gap: 10}}>{r.slice(0, 4).map((w, i) => <div key={i} style={{width: 200, padding: '10px 0', borderRadius: 10, border: `2px solid ${T.a1}88`, textAlign: 'center', fontFamily: MONO,
          fontSize: 26, color: T.ink, opacity: ramp(f, s + 10 + k * 20 + i * 5, s + 20 + k * 20 + i * 5)}}>“{String(w).replace(' ', '·')}”</div>)}</div>
        <div style={{display: 'flex', gap: 10, marginTop: 8}}>{r.slice(4).map((v, i) => { const hit = i === 0 && f >= l11;
          return <div key={i} style={{width: 200, padding: '10px 0', borderRadius: 10, background: hit ? T.a2 : `${T.a2}22`, color: hit ? '#04122b' : T.a2, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 800,
            opacity: ramp(f, s + 40 + k * 20 + i * 5, s + 50 + k * 20 + i * 5), transform: `scale(${hit ? 1 + .12 * Math.sin(Math.PI * ramp(f, l11 + 6, l11 + 22)) : 1})`}}>{v}</div>; })}</div>
      </div>)}
      <div style={{fontFamily: KH, fontSize: 23, color: T.dim}}>“·” = ដកឃ្លានៅខាងមុខ Token</div>
    </Panel></div>
  </>;
};

const PredictScene: React.FC<{f: number}> = ({f}) => {
  const l13 = at('l13'), l14 = at('l14'), h04 = at('h04');
  const depth = ease(ramp(f, l13 + 20, l13 + 90));
  return <>
    <Heading f={f} start={at('l12')} en="Predict · Logits Shape" kh="model(batch) → ?" color={T.gold} />
    {f < l13 + 20 ? <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 30}}>logits.shape = ?</span>} promptH={70} options={['(2, 4, 768)', '(2, 4, 50257)', '(2, 50257)']} correct={1}
      showAt={at('l12') + 20} thinkId="h02" selectId="h03" revealAt={l13} mono why="Token នីមួយៗ → Vector ទំហំ vocab_size" /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.gold} style={{minHeight: 490, position: 'relative', overflow: 'hidden'}}>
        <div style={{fontFamily: MONO, fontSize: 30, color: T.gold, fontWeight: 800}}>logits (2, 4, 50257)</div>
        {[0, 1, 2, 3].map(i => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 18}}>
          <span style={{width: 120, fontFamily: MONO, fontSize: 22, color: T.dim}}>token {i + 1}</span>
          <div style={{height: 50, width: 120 + 640 * depth, borderRadius: 8, overflow: 'hidden', display: 'flex', gap: 2}}>
            {Array.from({length: 40}).map((_, j) => <div key={j} style={{flex: 1, background: `hsl(${200 + 40 * Math.sin(j * 1.7 + i + (f >= l14 ? f / 4 : 0))}, 70%, ${45 + 20 * Math.sin(j * 2.3 + i * 3 + (f >= l14 ? f / 3 : 0))}%)`}} />)}
          </div></div>)}
        <div style={{fontFamily: MONO, fontSize: 24, color: T.a3, marginTop: 20, opacity: ramp(f, l13 + 80, l13 + 92)}}>← 50,257 numbers per token (one per vocabulary entry) →</div>
      </Panel></div>}
    <ThinkRing f={f} id="h02" x={180} y={1010} />
    <ReadCard f={f} start={h04} top={985}>Model មិនទាន់ Train → លេខចៃដន្យ។ តម្លៃលើ Windows/Linux/macOS អាចខុសគ្នា (notebook)។</ReadCard>
  </>;
};

const RoadmapScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('l15')} en="Roadmap: Replace the Placeholders" kh="§4.2 → §4.6" color={T.a2} />
  <Checklist f={f} start={at('l15') + 10} gap={26} top={430} rows={[
    {en: '4.2 Layer Normalization', kh: 'ជំនួស DummyLayerNorm', c: T.a3},
    {en: '4.3 Feed Forward + GELU', kh: 'ក្នុង Transformer Block', c: T.a2},
    {en: '4.4 Shortcut connections', kh: 'ជួយ Gradients', c: T.a1},
    {en: '4.5–4.6 Block → GPT Model', kh: 'ផ្គុំទាំងអស់ · 124M', c: T.gold}]} />
</>;

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const l16 = at('l16');
  return <>
    <Heading f={f} start={at('h05')} en="Recap · LLM Architecture" kh="សង្ខេប §4.1" color={T.a2} />
    <Checklist f={f} start={at('h05')} gap={22} top={420} rows={[
      {en: 'Decoder-like GPT', kh: 'បង្កើតពាក្យម្ដងមួយ', c: T.a1},
      {en: 'GPT_CONFIG_124M', kh: '50257 · 1024 · 768 · 12 · 12 · 0.1', c: T.a2},
      {en: 'DummyGPTModel skeleton', kh: 'emb → blocks → norm → out_head', c: T.a3},
      {en: '(2, 4) → (2, 4, 50257)', kh: 'Logits មួយ Vector ក្នុងមួយ Token', c: T.gold}]} />
    {f >= l16 && <div style={{position: 'absolute', left: 64, right: 64, top: 960, textAlign: 'center', transform: `scale(${pop(f, l16)})`}}>
      <span style={{padding: '12px 24px', borderRadius: 999, border: `3px solid ${T.a3}`, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a3}}>Next · §4.2 Layer Normalization</span></div>}
  </>;
};

export const Lesson41CodingLLMArchitectureVoiced: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 4.1 · LLM ARCHITECTURE · KHMER VOICE"
    scenes={{title: TitleScene, big: BigScene, config: ConfigScene, dummy: DummyScene, batch: BatchScene, predict: PredictScene, roadmap: RoadmapScene, recap: RecapScene}}
    hues={{title: '#123c80', big: '#3c3010', config: '#3c3010', dummy: '#103c5c', batch: '#123c80', predict: '#3c3010', roadmap: '#123c80', recap: '#123c80'}} />;
