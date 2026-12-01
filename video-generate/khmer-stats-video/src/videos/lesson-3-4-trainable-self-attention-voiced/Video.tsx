import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 3.4 — Implementing Self-Attention with Trainable Weights. Identity: "Card Index Desk" — forest green desk, paper motif, orange Query slips, blue Key labels, green Value cards. */
export const compositionId = 'Lesson34TrainableSelfAttentionVoiced';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-3-4-trainable-self-attention-voiced';
const T: Theme = {bg0: '#07130d', bg1: '#173323', ink: '#f6fbf3', dim: 'rgba(225,240,228,0.62)', a1: '#ff9f43', a2: '#54a0ff', a3: '#1dd1a1',
  gold: '#ffd166', coral: '#ff9f43', panel: 'rgba(12,28,20,0.95)', line: 'rgba(29,209,161,0.35)', motif: 'paper'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;
const MONO = 'DejaVu Sans Mono, monospace';

// Author's ch03.ipynb, torch.manual_seed(123), d_in = 3, d_out = 2 (recomputed: calc-l34.py)
const W6 = ['Your', 'journey', 'starts', 'with', 'one', 'step'];
const WQ = [[0.2961, 0.5166], [0.2517, 0.6886], [0.0740, 0.8665]];
const WK = [[0.1366, 0.1025], [0.1841, 0.7264], [0.3153, 0.6871]];
const WV = [[0.0756, 0.1966], [0.3164, 0.4017], [0.1186, 0.8274]];
const SC = [1.2705, 1.8524, 1.8111, 1.0795, 0.5577, 1.5440];
const UNS = [0.1401, 0.2507, 0.2406, 0.1157, 0.0687, 0.1842];
const SCL = [0.1500, 0.2264, 0.2199, 0.1311, 0.0906, 0.1820];
const V1 = [[0.2996, 0.8053], [0.3061, 0.8210], [0.3058, 0.8203], [0.2948, 0.7939], [0.2927, 0.7891], [0.2990, 0.8040]];
const V2 = [[-0.0739, 0.0713], [-0.0748, 0.0703], [-0.0749, 0.0702], [-0.0760, 0.0685], [-0.0763, 0.0679], [-0.0754, 0.0693]];
const f4 = (v: number) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(4);

const Mat: React.FC<{name: string; m: number[][]; c: string; op: number; s?: number}> = ({name, m, c, op, s = 1}) =>
  <div style={{opacity: op, transform: `scale(${s}) rotate(${(1 - op) * -6}deg)`, background: '#f3efe2', borderRadius: 14, padding: '10px 12px', boxShadow: '0 8px 0 rgba(0,0,0,.35)', borderTop: `10px solid ${c}`}}>
    <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, color: '#1b2a20', marginBottom: 6}}>{name}</div>
    {m.map((r, i) => <div key={i} style={{display: 'flex', gap: 6, marginBottom: 4}}>{r.map((v, j) => <div key={j} style={{width: 92, fontFamily: MONO, fontSize: 21, color: '#1b2a20', textAlign: 'center',
      background: `${c}33`, borderRadius: 6, padding: '4px 0'}}>{v.toFixed(4)}</div>)}</div>)}
    <div style={{fontFamily: MONO, fontSize: 19, color: '#4a5a50', marginTop: 2}}>3 × 2 · trainable</div>
  </div>;

const Bars: React.FC<{vals: number[]; max: number; c: string; f: number; start: number; hi?: number; labels?: boolean}> = ({vals, max, c, f, start, hi = 1, labels = true}) =>
  <div style={{display: 'flex', alignItems: 'flex-end', gap: 14, height: 300}}>
    {vals.map((v, i) => <div key={i} style={{flex: 1, textAlign: 'center'}}>
      <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 800, color: i === hi ? T.gold : T.ink, marginBottom: 6}}>{f4(v)}</div>
      <div style={{height: 230 * v / max * ease(ramp(f, start + i * 6, start + 30 + i * 6)), borderRadius: '10px 10px 0 0', background: i === hi ? T.gold : c}} />
      {labels && <div style={{fontFamily: FONT, fontSize: 21, fontWeight: 800, color: T.dim, marginTop: 6}}>{W6[i]}</div>}
    </div>)}
  </div>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const l02 = at('l02'), l03 = at('l03');
  return <>
    <Title f={f} lesson="Lesson 3.4" title="Implementing Self-Attention with Trainable Weights" sub="Build a Large Language Model (From Scratch) · §3.4.1–3.4.2 · pp. 64–73" edition="Full-Section Lesson" />
    {f >= l02 && <div style={{position: 'absolute', left: 64, right: 64, top: 760, textAlign: 'center'}}>
      <div style={{display: 'inline-block', fontFamily: FONT, fontSize: 40, fontWeight: 800, color: T.gold, padding: '8px 24px', border: `4px solid ${T.gold}`, borderRadius: 16, transform: `scale(${pop(f, l02 + 6)})`}}>Scaled Dot-Product Attention</div>
      {f >= l03 && <div style={{marginTop: 24, display: 'flex', justifyContent: 'center', gap: 20, opacity: ramp(f, l03, l03 + 12)}}><Tag c={T.dim}>§3.3 no weights</Tag><span style={{fontSize: 30, color: T.dim}}>→</span><Tag c={T.a3}>§3.4 W_q · W_k · W_v</Tag></div>}
    </div>}
  </>;
};

const QkvScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l04'), l05 = at('l05'), l06 = at('l06'), l07 = at('l07'), h01 = at('h01');
  const split = ease(ramp(f, l05 + 10, l05 + 60));
  return <>
    <Heading f={f} start={s} en="Query · Key · Value Projections" kh="q = x W_q · k = x W_k · v = x W_v" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a3} style={{minHeight: 490, position: 'relative'}}>
      {f < l07 ? <>
        <div style={{display: 'flex', gap: 12, justifyContent: 'space-between'}}>
          <Mat name="W_q" m={WQ} c={T.a1} op={ramp(f, s + 10, s + 24)} s={.92} /><Mat name="W_k" m={WK} c={T.a2} op={ramp(f, s + 22, s + 36)} s={.92} /><Mat name="W_v" m={WV} c={T.a3} op={ramp(f, s + 34, s + 48)} s={.92} />
        </div>
        {f >= l05 && <div style={{position: 'relative', height: 200, marginTop: 20}}>
          <div style={{position: 'absolute', left: 340, top: 0, width: 230, padding: '10px 0', borderRadius: 12, border: `3px solid ${T.ink}`, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 800}}>x2 journey</div>
          {[['q2', T.a1], ['k2', T.a2], ['v2', T.a3]].map(([n, c], i) => <div key={n} style={{position: 'absolute', left: 380 + (i - 1) * 300 * split, top: 110 * split, width: 150, padding: '8px 0', borderRadius: 12,
            background: `${c}33`, border: `3px solid ${c}`, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 800, color: c, opacity: split}}>{n}</div>)}
          {f >= l06 && <div style={{position: 'absolute', left: 0, top: 168, fontFamily: MONO, fontSize: 24, color: T.gold, opacity: ramp(f, l06, l06 + 10)}}>d_in = 3 → d_out = 2</div>}
        </div>}
      </> : <div style={{transform: `scale(${1 + .12 * (1 - ease(ramp(f, l07, l07 + 24)))})`, transformOrigin: 'left top'}}>
        <div style={{fontFamily: MONO, fontSize: 30, color: T.dim}}>query_2 = x_2 @ W_query</div>
        <div style={{fontFamily: MONO, fontSize: 52, fontWeight: 800, color: T.a1, margin: '12px 0 24px'}}>[0.4306, 1.4551]</div>
        <div style={{display: 'flex', gap: 16}}><Tag c={T.a2}>keys (6, 2)</Tag><Tag c={T.a3}>values (6, 2)</Tag></div>
        <div style={{fontFamily: MONO, fontSize: 24, color: T.dim, marginTop: 18}}>k2 = [0.4433, 1.1419] · v2 = [0.3951, 1.0037]</div>
      </div>}
    </Panel></div>
    <ReadCard f={f} start={h01} top={985}>requires_grad=False ប្រើតែពេលបង្ហាញ។ ពេល Training ត្រូវ True ដើម្បីកែ Weights។</ReadCard>
  </>;
};

const NamesScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l08'), l09 = at('l09');
  const portal = ease(ramp(f, s, s + 30));
  const match = ramp(f, l09 + 60, l09 + 100);
  return <>
    <Heading f={f} start={s} en="Why Query, Key and Value?" kh="ពី Information Retrieval និង Database" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, transform: `scale(${.6 + .4 * portal})`, opacity: portal}}><Panel glow={T.a2} style={{minHeight: 490, position: 'relative'}}>
      {[0, 1, 2].map(i => { const hit = i === 1; return <div key={i} style={{position: 'absolute', left: 330 + 0 * i, top: 40 + i * 140, width: 540, height: 120, borderRadius: 12, background: '#2a4a36', border: `3px solid ${hit && match > .9 ? T.gold : '#ffffff33'}`,
        display: 'flex', alignItems: 'center', gap: 16, padding: '0 16px', opacity: ramp(f, l09 + i * 10, l09 + i * 10 + 12)}}>
        <div style={{padding: '8px 14px', borderRadius: 8, background: `${T.a2}44`, border: `2px solid ${T.a2}`, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: T.a2}}>Key {i + 1}</div>
        <div style={{flex: 1, height: 70, borderRadius: 8, background: `${T.a3}22`, border: `2px dashed ${T.a3}`, fontFamily: FONT, fontSize: 22, color: T.a3, display: 'grid', placeItems: 'center',
          transform: `scale(${hit ? 1 + .1 * Math.sin(Math.PI * ramp(f, l09 + 100, l09 + 116)) : 1})`}}>Value {i + 1}</div></div>; })}
      <div style={{position: 'absolute', left: 30, top: 40, width: 250, padding: 16, background: '#f3efe2', borderRadius: 10, transform: `translateX(${match * 320}px) translateY(${match * 150}px) rotate(${-4 + match * 4}deg)`, boxShadow: '0 6px 0 rgba(0,0,0,.3)'}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: T.a1}}>Query</div><div style={{fontFamily: KH, fontSize: 22, color: '#1b2a20'}}>ពាក្យស្វែងរក</div></div>
    </Panel></div>
  </>;
};

const ScoresScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l10'), l11 = at('l11');
  return <>
    <Heading f={f} start={s} en="Attention Scores · q2 · kᵢ" kh="Dot Product រវាង Query និង Keys" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490}}>
      {f < l11 ? <div style={{fontFamily: MONO, fontSize: 30, lineHeight: 1.8, color: T.ink}}>
        <div><span style={{color: T.a1}}>q2</span> = [0.4306, 1.4551]</div><div><span style={{color: T.a2}}>k2</span> = [0.4433, 1.1419]</div>
        <div style={{opacity: ramp(f, s + 40, s + 52)}}>0.4306×0.4433 + 1.4551×1.1419</div>
        <div style={{fontSize: 48, fontWeight: 800, color: T.gold, opacity: ramp(f, s + 70, s + 82)}}>ω22 = 1.8524</div>
      </div> : <Bars vals={SC} max={1.9} c={T.a1} f={f} start={l11 + 6} />}
    </Panel></div>
  </>;
};

const ScaleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l12');
  return <>
    <Heading f={f} start={s} en="Scale by √d_k Before Softmax" kh="softmax(ω / √2)" color={T.gold} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.gold} style={{minHeight: 490, textAlign: 'center'}}>
      <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 800, color: T.ink, marginTop: 70}}>d_k = keys.shape[1] = 2</div>
      <div style={{fontFamily: MONO, fontSize: 64, fontWeight: 800, color: T.gold, marginTop: 30, transform: `scale(${pop(f, s + 40)})`}}>√2 ≈ 1.4142</div>
      <div style={{fontFamily: MONO, fontSize: 30, color: T.dim, marginTop: 30, opacity: ramp(f, s + 70, s + 82)}}>attn_weights = softmax(scores / d_k**0.5)</div>
    </Panel></div>
  </>;
};

const PredictScene: React.FC<{f: number}> = ({f}) => {
  const l14 = at('l14'), l15 = at('l15');
  const t = ease(ramp(f, l14 + 20, l14 + 80));
  return <>
    <Heading f={f} start={at('l13')} en="Predict · What Does Scaling Do?" kh="Weight ខ្ពស់បំផុត (journey)" color={T.gold} />
    {f < l14 + 10 ? <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 30}}>top weight after ÷ √2 ?</span>} promptH={70} options={['Goes up', 'Goes down', 'Stays the same']} correct={1}
      showAt={at('l13') + 20} thinkId="h02" selectId="h03" revealAt={l14} /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.gold} style={{minHeight: 490}}>
        <div style={{display: 'flex', gap: 12, marginBottom: 6}}><Tag c={t < .5 ? T.a3 : T.dim}>softmax(ω)</Tag><span style={{fontSize: 26, color: T.dim}}>→</span><Tag c={t >= .5 ? T.gold : T.dim}>softmax(ω / √2)</Tag></div>
        <Bars vals={UNS.map((u, i) => u + (SCL[i] - u) * t)} max={.27} c={T.a3} f={f} start={-999} />
        {f >= l15 && <div style={{fontFamily: KH, fontSize: 25, color: T.a1, marginTop: 4, opacity: ramp(f, l15, l15 + 12)}}>Dimension ធំ → ω ធំ → Softmax ដូច Step Function → Gradients តូច</div>}
      </Panel></div>}
    <ThinkRing f={f} id="h02" x={180} y={1010} />
  </>;
};

const ContextScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l16'), h04 = at('h04');
  return <>
    <Heading f={f} start={s} en="Context Vector z2 = Σ weight × value" kh="Values · មិនមែន Inputs ទៀតទេ" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a3} style={{minHeight: 490}}>
      {SCL.map((w, i) => { const st = s + 20 + i * 10; return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8, opacity: ramp(f, st, st + 10), transform: `translateY(${(1 - ease(ramp(f, st, st + 14))) * -40}px)`}}>
        <span style={{width: 110, fontFamily: MONO, fontSize: 23, color: T.gold}}>{f4(w)}</span><span style={{fontFamily: MONO, fontSize: 23, color: T.dim}}>×</span>
        <span style={{width: 140, fontFamily: FONT, fontSize: 23, fontWeight: 800}}>v{i + 1} {W6[i]}</span>
        <div style={{height: 22, borderRadius: 11, background: `${T.a3}`, opacity: .3 + 2.5 * w, width: w * 1500}} /></div>; })}
      {f >= s + 90 && <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 800, color: T.a3, marginTop: 14, transform: `scale(${pop(f, s + 90)})`, transformOrigin: 'left'}}>z2 = [0.3061, 0.8210]</div>}
    </Panel></div>
    <ReadCard f={f} start={h04} top={985}>Weight Parameters (W_q, W_k, W_v) = តម្លៃដែលរៀនពេល Training។ Attention Weights = តម្លៃប្ដូរតាម Input នីមួយៗ។</ReadCard>
  </>;
};

const CODE = ['class SelfAttention_v1(nn.Module):', '  def __init__(self, d_in, d_out):', '    self.W_query = nn.Parameter(torch.rand(d_in, d_out))', '    self.W_key / self.W_value  (same)',
  '  def forward(self, x):', '    keys, queries, values = x @ W_k, x @ W_q, x @ W_v', '    attn_scores = queries @ keys.T', '    attn_weights = softmax(attn_scores / d_k**0.5)', '    return attn_weights @ values'];
const CodeScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l17'), l18 = at('l18'), l19 = at('l19'), l20 = at('l20');
  const zoom = 1 + 1.2 * (1 - ease(ramp(f, s, s + 30)));
  const hl = f >= l18 && f < l19 ? 4 + Math.min(4, Math.floor((f - l18) / 30)) : -1;
  const v2 = f >= l19;
  return <>
    <Heading f={f} start={s} en={v2 ? 'SelfAttention_v2 · nn.Linear' : 'SelfAttention_v1 · nn.Module'} kh="§3.4.2 · Compact Class" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a2} style={{minHeight: 490, overflow: 'hidden'}}>
      {f < l20 ? <div style={{transform: `scale(${zoom})`, transformOrigin: '10% 10%', opacity: ramp(f, s, s + 16)}}>
        {CODE.map((c, i) => { const shown = v2 && i === 2 ? '    self.W_query = nn.Linear(d_in, d_out, bias=False)' : c;
          return <div key={i} style={{fontFamily: MONO, fontSize: 22, lineHeight: 1.75, whiteSpace: 'pre', color: v2 && i === 2 ? T.gold : i === hl ? T.a2 : T.ink, background: i === hl ? `${T.a2}22` : 'transparent', borderRadius: 6}}>{shown}</div>; })}
        {f >= l18 + 120 && !v2 && <div style={{fontFamily: MONO, fontSize: 24, color: T.a3, marginTop: 8}}>sa_v1(inputs) → (6, 2) · row 2 = [0.3061, 0.8210] ✓</div>}
      </div> : <div style={{display: 'flex', gap: 20}}>
        {[['v1 · seed 123', V1, T.a1], ['v2 · seed 789', V2, T.a2]].map(([n, m, c], k) => <div key={k} style={{flex: 1, opacity: ramp(f, l20 + k * 14, l20 + k * 14 + 12)}}>
          <Tag c={c as string}>{n as string}</Tag>
          {(m as number[][]).map((r, i) => <div key={i} style={{fontFamily: MONO, fontSize: 24, marginTop: 8, color: T.ink}}>[{r.map(f4).join(', ')}]</div>)}</div>)}
      </div>}
    </Panel></div>
  </>;
};

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const l21 = at('l21');
  return <>
    <Heading f={f} start={at('h05')} en="Recap · Trainable Self-Attention" kh="សង្ខេប §3.4" color={T.a3} />
    <Checklist f={f} start={at('h05')} gap={22} top={420} rows={[
      {en: 'x → q, k, v via W_q, W_k, W_v', kh: 'Weights ទាំងបីរៀនពេល Training', c: T.a1},
      {en: 'scores = q · k', kh: 'ω22 = 1.8524', c: T.a2},
      {en: 'softmax(scores / √d_k)', kh: 'Weights រាបស្មើជាង · Gradients ល្អ', c: T.gold},
      {en: 'z = Σ weights × values', kh: 'z2 = [0.3061, 0.8210] · v2 ប្រើ nn.Linear', c: T.a3}]} />
    {f >= l21 && <div style={{position: 'absolute', left: 64, right: 64, top: 960, textAlign: 'center', transform: `scale(${pop(f, l21)})`}}>
      <span style={{padding: '12px 24px', borderRadius: 999, border: `3px solid ${T.a1}`, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a1}}>Next · §3.5 Causal Attention</span></div>}
  </>;
};

export const Lesson34TrainableSelfAttentionVoiced: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 3.4 · TRAINABLE SELF-ATTENTION · KHMER VOICE"
    scenes={{title: TitleScene, qkv: QkvScene, names: NamesScene, scores: ScoresScene, scale: ScaleScene, predict: PredictScene, context: ContextScene, code: CodeScene, recap: RecapScene}}
    hues={{title: '#1c4a30', qkv: '#4a3018', names: '#183a5c', scores: '#4a3018', scale: '#4a4018', predict: '#4a4018', context: '#1c4a30', code: '#183a5c', recap: '#1c4a30'}} />;
