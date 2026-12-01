import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 4.5 — Transformer Block. Identity: "Assembly Line" — warm graphite factory floor, cobalt modules, orange shortcut rails, hex motif. */
export const compositionId = 'Lesson45TransformerBlockVoiced';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-4-5-transformer-block-voiced';
const T: Theme = {bg0: '#100d0b', bg1: '#2e2620', ink: '#fbf6f1', dim: 'rgba(240,230,220,0.64)', a1: '#ff8a3d', a2: '#5b8cff', a3: '#59d4a0',
  gold: '#ffd166', coral: '#ff8a3d', panel: 'rgba(26,21,18,0.95)', line: 'rgba(255,138,61,0.32)', motif: 'hex'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;
const MONO = 'DejaVu Sans Mono, monospace';

// ch04.ipynb TransformerBlock (pre-LayerNorm) — shapes and counts recomputed in calc-l45.py
const BLOCK: [string, string][] = [['LayerNorm 1', 'norm'], ['Multi-Head Attention', 'att'], ['Dropout', 'drop'], ['+ shortcut', 'add'], ['LayerNorm 2', 'norm'], ['Feed Forward (GELU)', 'ff'], ['Dropout', 'drop'], ['+ shortcut', 'add']];
const colorOf = (k: string) => k === 'att' ? T.a2 : k === 'ff' ? T.a3 : k === 'add' ? T.a1 : k === 'norm' ? T.gold : '#ffffff66';

/** Vertical block diagram with two orange shortcut rails. lit: index highlighted up to. */
const BlockDiagram: React.FC<{f: number; s: number; lit: number; rails: [number, number]}> = ({f, s, lit, rails}) =>
  <div style={{position: 'relative', width: 620, margin: '0 auto'}}>
    {BLOCK.map(([n, k], i) => { const on = i <= lit; const c = colorOf(k);
      return <div key={i} style={{height: 46, marginBottom: 6, marginLeft: 60, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 23, fontWeight: 800,
        border: `3px solid ${on ? c : '#ffffff22'}`, color: on ? c : T.dim, background: on ? `${c}22` : 'transparent', opacity: ramp(f, s + i * 4, s + i * 4 + 10)}}>{n}</div>; })}
    {[0, 1].map(r => <div key={r} style={{position: 'absolute', left: 16, top: r * 208 + 6, width: 30, height: 156 * rails[r], borderLeft: `8px solid ${T.a1}`, borderTop: `8px solid ${T.a1}`, borderBottom: rails[r] > .98 ? `8px solid ${T.a1}` : 'none', borderRadius: '14px 0 0 14px'}} />)}
  </div>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l01');
  const parts = ['LN', 'MHA', 'FF', '+'];
  return <>
    <Title f={f} lesson="Lesson 4.5" title="Attention + Linear Layers in a Transformer Block" sub="Build a Large Language Model (From Scratch) · §4.5 · pp. 113–116" edition="Full-Section Lesson" />
    <div style={{position: 'absolute', left: 0, right: 0, top: 720, display: 'flex', justifyContent: 'center', gap: 18}}>
      {parts.map((p, i) => { const t = ease(ramp(f, s + 30 + i * 8, s + 60 + i * 8));
        return <div key={p} style={{width: 120, height: 90, borderRadius: 16, border: `4px solid ${[T.gold, T.a2, T.a3, T.a1][i]}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: MONO, fontSize: 30, fontWeight: 900, color: [T.gold, T.a2, T.a3, T.a1][i], transform: `translateX(${(1 - t) * (i - 1.5) * 160}px)`, opacity: t}}>{p}</div>; })}
    </div>
  </>;
};

const WhyScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l02'), l03 = at('l03');
  const parts: [string, string][] = [['Multi-Head Attention', T.a2], ['LayerNorm', T.gold], ['Dropout', '#ffffffaa'], ['Feed Forward + GELU', T.a3], ['Shortcut Connections', T.a1]];
  return <>
    <Heading f={f} start={s} en="The Core Building Block of GPT" kh="GPT-2 124M · 12 blocks" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490}}>
      {f < l03 ? <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 20}}>
        {Array.from({length: 12}).map((_, i) => { const p = pop(f, s + 10 + i * 4);
          return <div key={i} style={{height: 90, borderRadius: 14, background: '#f6efe8', color: '#2a1d14', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 800,
            transform: `translateY(${(1 - p) * -80}px) rotate(${(1 - p) * (i % 2 ? 8 : -8)}deg)`, boxShadow: '0 6px 0 rgba(0,0,0,.35)'}}>block {i + 1}</div>; })}
      </div> : <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 10}}>
        {parts.map(([n, c], i) => <div key={n} style={{padding: '14px 22px', borderRadius: 14, border: `3px solid ${c}`, color: c, fontFamily: MONO, fontSize: 27, fontWeight: 800,
          transform: `translateX(${(1 - ease(ramp(f, l03 + i * 10, l03 + 20 + i * 10))) * (i % 2 ? 300 : -300)}px)`, opacity: ramp(f, l03 + i * 10, l03 + 12 + i * 10)}}>{n}</div>)}
      </div>}
    </Panel></div>
  </>;
};

const FlowScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l04'), l05 = at('l05'), l06 = at('l06');
  const lit = f >= l05 ? 3 + Math.min(4, Math.floor((f - l05) / 18)) : Math.min(3, Math.floor((f - s) / 20));
  const rails: [number, number] = [ease(ramp(f, s + 60, s + 90)), ease(ramp(f, l05 + 60, l05 + 90))];
  return <>
    <Heading f={f} start={s} en="Inside the Block (Pre-LayerNorm)" kh="x → LN → MHA → Dropout → + x" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a2} style={{minHeight: 490}}>
      <BlockDiagram f={f} s={s} lit={f >= l06 ? 7 : lit} rails={f >= l06 ? [1, 1] : rails} />
      {f >= l06 && <div style={{position: 'absolute', right: 26, top: 22, padding: '10px 18px', borderRadius: 14, background: T.gold, color: '#100d0b', fontFamily: FONT, fontSize: 28, fontWeight: 900, transform: `scale(${pop(f, l06)}) rotate(4deg)`}}>Pre-LN</div>}
    </Panel></div>
  </>;
};

const RolesScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l07'), h01 = at('h01'); const portal = ease(ramp(f, s, s + 30));
  const toks = ['Your', 'journey', 'starts', 'with'];
  return <>
    <Heading f={f} start={s} en="Two Roles" kh="Attention: រវាង Tokens · FF: Token នីមួយៗ" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, transform: `scale(${.6 + .4 * portal})`, opacity: portal}}><Panel glow={T.a3} style={{minHeight: 490}}>
      {[0, 1].map(r => <div key={r} style={{marginBottom: 30}}>
        <Tag c={r ? T.a3 : T.a2}>{r ? 'Feed Forward · per position' : 'Attention · across tokens'}</Tag>
        <div style={{position: 'relative', display: 'flex', gap: 20, marginTop: 20, justifyContent: 'center'}}>
          {toks.map((t, i) => <div key={t} style={{width: 180, padding: '16px 0', borderRadius: 14, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 800,
            border: `3px solid ${r ? T.a3 : T.a2}`, color: T.ink, background: r && Math.floor((f - s) / 15) % 4 === i ? `${T.a3}44` : 'transparent'}}>{t}</div>)}
          {r === 0 && <svg style={{position: 'absolute', left: 0, top: -30}} width="952" height="40">{[0, 1, 2].map(i => <path key={i} d={`M ${130 + i * 200} 34 Q ${230 + i * 200} ${-10 - i * 4} ${330 + i * 200} 34`} stroke={T.a2} strokeWidth="4" fill="none" opacity={ramp(f, s + 30 + i * 8, s + 45 + i * 8)} />)}</svg>}
        </div></div>)}
    </Panel></div>
    <ReadCard f={f} start={h01} top={1000}>Attention ប្រើ Tokens ទាំងអស់ក្នុង Sequence (មុនខ្លួន)។ Feed Forward ធ្វើការលើ Token មួយៗដាច់ដោយឡែក។</ReadCard>
  </>;
};

const PredictScene: React.FC<{f: number}> = ({f}) =>
  <>
    <Heading f={f} start={at('l08')} en="Predict · Output Shape" kh="TransformerBlock(x), x: (2, 4, 768)" color={T.gold} />
    <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 30}}>block(x).shape = ?</span>} promptH={70} options={['(2, 4, 768)', '(2, 4, 3072)', '(2, 768)']} correct={0}
      showAt={at('l08') + 20} thinkId="h02" selectId="h03" revealAt={at('l09')} mono />
    <ThinkRing f={f} id="h02" x={180} y={1010} />
  </>;

const ShapeScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l09'), l10 = at('l10');
  return <>
    <Heading f={f} start={s} en="Same Shape, Richer Content" kh="Context Vectors" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a3} style={{minHeight: 490}}>
      {[['input', '(2, 4, 768)', T.dim], ['output', '(2, 4, 768)', T.a3]].map(([n, sh, c], i) => <div key={n} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: i ? 20 : 30, opacity: ramp(f, s + 10 + i * 20, s + 25 + i * 20)}}>
        <Tag c={c}>{n}</Tag><span style={{fontFamily: MONO, fontSize: 44, fontWeight: 900, color: c}}>{sh}</span>{i === 1 && <span style={{fontFamily: FONT, fontSize: 40, color: T.a3, transform: `scale(${pop(f, s + 40)})`}}>✓</span>}</div>)}
      {f >= l10 && <div style={{display: 'flex', gap: 16, marginTop: 50, justifyContent: 'center'}}>
        {['Your', 'journey', 'starts', 'with'].map((t, i) => <div key={t} style={{width: 190, padding: '18px 0', borderRadius: 14, textAlign: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 800, color: T.ink,
          border: `3px solid ${T.a3}`, boxShadow: `0 0 ${20 + 14 * Math.sin(f / 7 + i)}px ${T.a3}66`, opacity: ramp(f, l10 + i * 8, l10 + 15 + i * 8)}}>{t}<div style={{fontSize: 18, color: T.dim, marginTop: 4}}>context</div></div>)}
      </div>}
    </Panel></div>
  </>;
};

const ParamsScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l11'), h04 = at('h04');
  const c = ease(ramp(f, s + 10, s + 60)); const n = Math.round(7085568 * c);
  const z = 1 + .18 * Math.sin(Math.PI * ramp(f, s + 60, s + 100));
  const parts: [string, number, string][] = [['Feed Forward', 4722432, T.a3], ['Attention', 2360064, T.a2], ['LayerNorm × 2', 3072, T.gold]];
  return <>
    <Heading f={f} start={s} en="Parameters in One Block" kh="emb_dim 768 · 12 heads · qkv_bias False" color={T.gold} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.gold} style={{minHeight: 490}}>
      <div style={{fontFamily: MONO, fontSize: 84, fontWeight: 900, color: T.gold, textAlign: 'center', marginTop: 20, transform: `scale(${z})`}}>{n.toLocaleString('en-US')}</div>
      <div style={{display: 'flex', height: 46, borderRadius: 12, overflow: 'hidden', marginTop: 30, opacity: ramp(f, s + 70, s + 85)}}>
        {parts.map(([p, v, col]) => <div key={p} style={{width: `${100 * v / 7085568}%`, background: col}} />)}</div>
      {f >= s + 80 && parts.map(([p, v, col]) => <div key={p} style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 25, color: col, marginTop: 12}}>
        <span>{p}</span><span>{v.toLocaleString('en-US')}</span></div>)}
    </Panel></div>
    <ReadCard f={f} start={h04} top={1000}>Feed Forward ≈ 66.6%។ Blocks 12 ≈ 85,026,816 Parameters (មិនរាប់ Embeddings និង Output Layer)។</ReadCard>
  </>;
};

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const l12 = at('l12');
  return <>
    <Heading f={f} start={at('h05')} en="Recap · Transformer Block" kh="សង្ខេប §4.5" color={T.a1} />
    <Checklist f={f} start={at('h05')} gap={22} top={420} rows={[
      {en: 'LN → MHA → Dropout → + x', kh: 'ផ្នែកទីមួយ', c: T.a2},
      {en: 'LN → FF → Dropout → + x', kh: 'ផ្នែកទីពីរ', c: T.a3},
      {en: 'Pre-LayerNorm', kh: 'Training ល្អជាង Post-LN', c: T.gold},
      {en: '(2, 4, 768) → (2, 4, 768)', kh: '7,085,568 Parameters ក្នុងមួយ Block', c: T.a1}]} />
    {f >= l12 && <div style={{position: 'absolute', left: 64, right: 64, top: 960, textAlign: 'center', transform: `scale(${pop(f, l12)})`}}>
      <span style={{padding: '12px 24px', borderRadius: 999, border: `3px solid ${T.a1}`, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a1}}>Next · §4.6 Coding the GPT Model</span></div>}
  </>;
};

export const Lesson45TransformerBlockVoiced: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 4.5 · TRANSFORMER BLOCK · KHMER VOICE"
    scenes={{title: TitleScene, why: WhyScene, flow: FlowScene, roles: RolesScene, predict: PredictScene, shape: ShapeScene, params: ParamsScene, recap: RecapScene}}
    hues={{title: '#3a2a1c', why: '#4a2e18', flow: '#1c2c5c', roles: '#164a3a', predict: '#4a4018', shape: '#164a3a', params: '#4a4018', recap: '#3a2a1c'}} />;
