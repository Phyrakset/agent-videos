import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 3.6 — Extending Single-Head Attention to Multi-Head Attention. Identity: "Prism Views" — indigo night, light split by a prism into cyan and magenta heads, rails motif. */
export const compositionId = 'Lesson36MultiHeadAttentionVoiced';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-3-6-multi-head-attention-voiced';
const T: Theme = {bg0: '#07071a', bg1: '#191a44', ink: '#f5f5ff', dim: 'rgba(225,225,255,0.62)', a1: '#3ee0ff', a2: '#ff5ce1', a3: '#b8f35a',
  gold: '#ffd166', coral: '#ff5ce1', panel: 'rgba(14,14,40,0.95)', line: 'rgba(62,224,255,0.35)', motif: 'rails'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;
const MONO = 'DejaVu Sans Mono, monospace';

// Author's ch03.ipynb (seed 123) — recomputed in calc-l36.py
const WR = [[-0.4519, 0.2216, 0.4772, 0.1063], [-0.5874, 0.0058, 0.5891, 0.3257], [-0.6300, -0.0632, 0.6202, 0.3860], [-0.5675, -0.0843, 0.5478, 0.3589], [-0.5526, -0.0981, 0.5321, 0.3428], [-0.5299, -0.1081, 0.5077, 0.3493]];
const MH = [[0.3190, 0.4858], [0.2943, 0.3897], [0.2856, 0.3593], [0.2693, 0.3873], [0.2639, 0.3928], [0.2575, 0.4028]];
const H1 = [[1.3208, 1.1631, 1.2879], [1.1631, 2.2150, 1.8424], [1.2879, 1.8424, 2.0402]];
const H2 = [[0.4391, 0.7003, 0.5903], [0.7003, 1.3737, 1.0620], [0.5903, 1.0620, 0.9912]];
const f4 = (v: number) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(4);
const HC = [T.a1, T.a2];

const Prism: React.FC<{f: number; start: number; heads: number}> = ({f, start, heads}) => {
  const p = ease(ramp(f, start, start + 30));
  return <svg width="952" height="420" viewBox="0 0 952 420">
    <line x1="20" y1="210" x2={20 + 360 * p} y2="210" stroke="#fff" strokeWidth="10" opacity=".85" />
    <polygon points="380,110 470,310 290,310" fill="#ffffff18" stroke="#fff" strokeWidth="3" />
    {Array.from({length: heads}).map((_, i) => { const y = 60 + i * (300 / Math.max(1, heads - 1 || 1)); const q = ease(ramp(f, start + 25 + i * 6, start + 60 + i * 6));
      const c = [T.a1, T.a2, T.a3, T.gold][i % 4];
      return <g key={i}><line x1="420" y1="210" x2={420 + 380 * q} y2={210 + (y - 210) * q} stroke={c} strokeWidth="8" opacity=".9" />
        {q > .9 && <text x="830" y={y + 8} fill={c} fontSize="26" fontWeight="800" fontFamily="InterLocal">head {i + 1}</text>}</g>; })}
  </svg>;
};

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l01'), l02 = at('l02');
  return <>
    <Title f={f} lesson="Lesson 3.6" title="Extending Single-Head Attention to Multi-Head Attention" sub="Build a Large Language Model (From Scratch) · §3.6.1–3.6.2 · pp. 82–91" edition="Full-Section Lesson" />
    <div style={{position: 'absolute', left: 64, top: 640, opacity: ramp(f, s + 30, s + 45)}}><Prism f={f} start={f >= l02 ? l02 : 99999} heads={4} /></div>
  </>;
};

const HeadBox: React.FC<{i: number; op: number; c: string; x: number; y: number}> = ({i, op, c, x, y}) =>
  <div style={{position: 'absolute', left: x, top: y, width: 380, height: 120, borderRadius: 18, border: `4px solid ${c}`, background: `${c}1c`, opacity: op, transform: `translateY(${(1 - op) * 60}px) rotate(${(1 - op) * -5}deg)`}}>
    <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: c, padding: '12px 18px'}}>CausalAttention · head {i + 1}</div>
    <div style={{display: 'flex', gap: 10, paddingLeft: 18}}>{['W_q', 'W_k', 'W_v'].map(w => <span key={w} style={{fontFamily: MONO, fontSize: 22, color: T.ink, border: `2px solid ${c}88`, borderRadius: 8, padding: '2px 10px'}}>{w}{i + 1}</span>)}</div>
  </div>;

const StackScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l03'), l04 = at('l04'), l05 = at('l05');
  return <>
    <Heading f={f} start={s} en="Stack Single-Head Attention Layers" kh="Heads ច្រើន · Weights ផ្ទាល់ខ្លួន" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{height: 490, position: 'relative', overflow: 'hidden'}}>
      {f < l05 ? <>
        <HeadBox i={0} op={ramp(f, s + 10, s + 26)} c={T.a1} x={30} y={40} />
        {f >= l04 && <HeadBox i={1} op={ramp(f, l04 + 10, l04 + 26)} c={T.a2} x={30} y={190} />}
        {f >= l04 && <div style={{position: 'absolute', left: 470, top: 120, fontFamily: MONO, fontSize: 28, color: T.dim, opacity: ramp(f, l04 + 40, l04 + 52)}}>
          <div>z⁽¹⁾ from head 1</div><div style={{marginTop: 20}}>z⁽²⁾ from head 2</div><div style={{marginTop: 20, color: T.a3}}>→ concatenate</div></div>}
      </> : <Prism f={f} start={l05} heads={4} />}
    </Panel></div>
  </>;
};

const PredictScene: React.FC<{f: number}> = ({f}) => {
  const l07 = at('l07'), l08 = at('l08'), h03 = at('h03');
  return <>
    <Heading f={f} start={at('l06')} en="Predict · Wrapper Output Shape" kh="2 Heads · d_out = 2 · batch (2, 6, 3)" color={T.gold} />
    {f < l07 + 20 ? <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 30}}>mha(batch).shape = ?</span>} promptH={70} options={['(2, 6, 2)', '(2, 6, 4)', '(2, 12, 2)']} correct={1}
      showAt={at('l06') + 20} thinkId="h01" selectId="h02" revealAt={l07} mono why="torch.cat(..., dim=−1): 2 + 2 = 4" /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.gold} style={{minHeight: 490}}>
        <div style={{display: 'flex', gap: 12, marginBottom: 10}}><Tag c={T.a1}>head 1</Tag><Tag c={T.a2}>head 2</Tag><Tag c={T.gold}>context_vecs[0] · (6, 4)</Tag></div>
        {WR.map((r, i) => <div key={i} style={{display: 'flex', gap: 8, marginBottom: 8}}>{r.map((v, c) => { const st = l07 + 20 + c * 10 + i * 3;
          return <div key={c} style={{width: 200, height: 48, borderRadius: 8, border: `2px solid ${HC[c >> 1]}`, background: `${HC[c >> 1]}${f >= l08 && i === 0 && c < 2 ? '55' : '1c'}`,
            fontFamily: MONO, fontSize: 23, fontWeight: 700, color: T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ramp(f, st, st + 8),
            transform: `translateX(${(1 - ease(ramp(f, st, st + 12))) * (c < 2 ? -120 : 120)}px)`}}>{f4(v)}</div>; })}</div>)}
      </Panel></div>}
    <ThinkRing f={f} id="h01" x={180} y={1010} />
    <ReadCard f={f} start={h03} top={1000}>MultiHeadAttentionWrapper ដំណើរការ Heads ម្ដងមួយៗ ([head(x) for head in heads])។ §3.6.2 ធ្វើវាស្របគ្នា។</ReadCard>
  </>;
};

const SplitScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l09'), l10 = at('l10'), l11 = at('l11');
  const slice = ease(ramp(f, l10 + 20, l10 + 70));
  const swap = ease(ramp(f, l11 + 20, l11 + 80));
  return <>
    <Heading f={f} start={s} en="Weight Splits: One Big Matrix → Heads" kh="view + transpose" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a2} style={{height: 490, position: 'relative', overflow: 'hidden'}}>
      {f < l11 ? <>
        <div style={{position: 'absolute', left: 40, top: 40, display: 'flex', gap: 16 * slice}}>
          {[0, 1, 2, 3].map(k => <div key={k} style={{width: 150, height: 300, background: `linear-gradient(160deg, ${HC[k % 2]}55, rgba(255,255,255,.08))`, border: `2px solid ${HC[k % 2]}`,
            borderRadius: k === 0 ? '24px 0 0 24px' : k === 3 ? '0 24px 24px 0' : 0, opacity: ramp(f, s + 10, s + 30), position: 'relative'}}>
            {slice > .5 && <div style={{position: 'absolute', bottom: 10, width: '100%', textAlign: 'center', fontFamily: MONO, fontSize: 20, color: T.ink}}>head {k + 1}</div>}
          </div>)}
        </div>
        <div style={{position: 'absolute', left: 40, top: 370, fontFamily: MONO, fontSize: 26, color: T.ink, opacity: ramp(f, s + 30, s + 42)}}>W_query: one nn.Linear(d_in, d_out)</div>
        {f >= l10 && <div style={{position: 'absolute', left: 40, top: 412, fontFamily: MONO, fontSize: 26, color: T.a3, opacity: ramp(f, l10, l10 + 12)}}>head_dim = d_out // num_heads · .view(b, n, h, head_dim)</div>}
      </> : <div style={{padding: '30px 20px'}}>
        <div style={{fontFamily: MONO, fontSize: 30, color: T.dim}}>.transpose(1, 2)</div>
        <div style={{display: 'flex', gap: 14, marginTop: 40, justifyContent: 'center', position: 'relative', height: 90}}>
          {['b', 'num_tokens', 'num_heads', 'head_dim'].map((n, i) => { const pos = i === 1 ? 1 + swap : i === 2 ? 2 - swap : i;
            return <div key={n} style={{position: 'absolute', left: 20 + pos * 215, width: 200, padding: '16px 0', borderRadius: 14, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 800,
              border: `3px solid ${i === 2 ? T.a2 : i === 1 ? T.a1 : '#ffffff55'}`, color: T.ink, transform: `translateY(${Math.sin(Math.PI * swap) * (i === 1 ? 50 : i === 2 ? -50 : 0)}px)`}}>{n}</div>; })}
        </div>
        <div style={{fontFamily: KH, fontSize: 27, color: T.a3, marginTop: 90, textAlign: 'center', opacity: ramp(f, l11 + 80, l11 + 92)}}>Heads នៅខាងមុខ → គណនាគ្រប់ Heads ក្នុងពេលតែមួយ</div>
      </div>}
    </Panel></div>
  </>;
};

const M3: React.FC<{m: number[][]; c: string; op: number}> = ({m, c, op}) => <div style={{opacity: op}}>
  {m.map((r, i) => <div key={i} style={{display: 'flex', gap: 6, marginBottom: 6}}>{r.map((v, j) => <div key={j} style={{width: 120, height: 46, borderRadius: 8, background: `${c}26`, border: `2px solid ${c}`,
    fontFamily: MONO, fontSize: 22, fontWeight: 700, color: T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{v.toFixed(4)}</div>)}</div>)}</div>;

const BatchedScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l12'), l13 = at('l13'), l14 = at('l14'), h04 = at('h04');
  return <>
    <Heading f={f} start={s} en="All Heads in One Matrix Multiply" kh="queries @ keys.transpose(2, 3)" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490}}>
      {f < l13 ? <>
        <div style={{fontFamily: MONO, fontSize: 22, color: T.dim, marginBottom: 10}}>notebook example a: (1, 2, 3, 4) → a @ a.transpose(2, 3)</div>
        <div style={{display: 'flex', gap: 30}}>
          <div><Tag c={T.a1}>head 1 (3 × 3)</Tag><div style={{marginTop: 10}}><M3 m={H1} c={T.a1} op={ramp(f, s + 20, s + 34)} /></div></div>
          <div><Tag c={T.a2}>head 2 (3 × 3)</Tag><div style={{marginTop: 10}}><M3 m={H2} c={T.a2} op={ramp(f, s + 34, s + 48)} /></div></div>
        </div>
        <div style={{fontFamily: KH, fontSize: 25, color: T.a3, marginTop: 14, opacity: ramp(f, s + 70, s + 82)}}>ដូចគ្នានឹងគណនា head ម្ដងមួយៗ (first_head @ first_head.T)</div>
      </> : <>
        <div style={{display: 'flex', gap: 12, marginBottom: 10}}><Tag c={T.a3}>combine heads → out_proj</Tag>{f >= l14 && <Tag c={T.gold} style={{transform: `scale(${pop(f, l14)})`}}>d_out = 2 → (2, 6, 2)</Tag>}</div>
        {MH.map((r, i) => <div key={i} style={{display: 'flex', gap: 10, marginBottom: 8, opacity: ramp(f, l13 + 20 + i * 5, l13 + 30 + i * 5)}}>
          {r.map((v, c) => <div key={c} style={{width: 220, height: 50, borderRadius: 8, background: `linear-gradient(90deg, ${T.a1}33, ${T.a2}33)`, border: `2px solid ${T.a3}`, fontFamily: MONO, fontSize: 24, fontWeight: 700,
            color: T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{f4(v)}</div>)}</div>)}
      </>}
    </Panel></div>
    <ReadCard f={f} start={h04} top={1000}>out_proj ជា Convention ទូទៅ តែមិនចាំបាច់ដាច់ខាត។ PyTorch ក៏មាន torch.nn.MultiheadAttention ផងដែរ។</ReadCard>
  </>;
};

const Gpt2Scene: React.FC<{f: number}> = ({f}) => {
  const s = at('l15'), l16 = at('l16');
  return <>
    <Heading f={f} start={s} en="GPT-2 Small: 12 Heads × 64 = 768" kh="head_dim = 768 ÷ 12 = 64" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a3} style={{minHeight: 490}}>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 8, height: 250}}>
        {Array.from({length: 12}).map((_, i) => <div key={i} style={{flex: 1, height: 220 * ease(ramp(f, s + 10 + i * 4, s + 30 + i * 4)), borderRadius: '10px 10px 0 0',
          background: [T.a1, T.a2, T.a3][i % 3], display: 'flex', alignItems: 'flex-start', justifyContent: 'center', fontFamily: MONO, fontSize: 20, color: '#0b0b20', fontWeight: 800, paddingTop: 6}}>64</div>)}
      </div>
      <div style={{fontFamily: MONO, fontSize: 26, color: T.ink, marginTop: 10}}>12 heads × 64 = 768 · largest GPT-2: 25 × 64 = 1600</div>
      {f >= l16 && <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 800, color: T.gold, marginTop: 20, transform: `scale(${1 + .12 * Math.sin(Math.PI * ramp(f, l16 + 10, l16 + 26))})`, transformOrigin: 'left'}}>2,360,064 parameters</div>}
      {f >= l16 + 40 && <div style={{fontFamily: MONO, fontSize: 22, color: T.dim, marginTop: 6}}>3 × 768 × 768 + (768 × 768 + 768)</div>}
    </Panel></div>
  </>;
};

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const l17 = at('l17');
  return <>
    <Heading f={f} start={at('h05')} en="Recap · Multi-Head Attention" kh="សង្ខេប §3.6 · Chapter 3" color={T.a1} />
    <Checklist f={f} start={at('h05')} gap={22} top={420} rows={[
      {en: 'Heads = parallel attention', kh: 'Projections ខុសគ្នា → មើលពីច្រើនមុំ', c: T.a1},
      {en: 'Wrapper: concat → (2, 6, 4)', kh: 'Heads ម្ដងមួយៗ', c: T.a2},
      {en: 'Weight splits: view + transpose', kh: 'គ្រប់ Heads ក្នុង matmul តែមួយ', c: T.a3},
      {en: 'GPT-2 small: 12 heads, 768', kh: 'head_dim 64 · 2,360,064 parameters', c: T.gold}]} />
    {f >= l17 && <div style={{position: 'absolute', left: 64, right: 64, top: 960, textAlign: 'center', transform: `scale(${pop(f, l17)})`}}>
      <span style={{padding: '12px 24px', borderRadius: 999, border: `3px solid ${T.a2}`, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a2}}>Next · §4.1 Coding an LLM Architecture</span></div>}
  </>;
};

export const Lesson36MultiHeadAttentionVoiced: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 3.6 · MULTI-HEAD ATTENTION · KHMER VOICE"
    scenes={{title: TitleScene, stack: StackScene, predict: PredictScene, split: SplitScene, batched: BatchedScene, gpt2: Gpt2Scene, recap: RecapScene}}
    hues={{title: '#22246a', stack: '#14486a', predict: '#5a4a14', split: '#5a1458', batched: '#14486a', gpt2: '#3a5a14', recap: '#22246a'}} />;
