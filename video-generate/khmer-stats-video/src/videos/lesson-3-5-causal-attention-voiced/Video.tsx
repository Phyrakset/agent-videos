import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 3.5 — Hiding Future Words with Causal Attention. Identity: "Theater Curtain" — wine-red stage, crimson curtain over the future, mint visible weights, dashes motif. */
export const compositionId = 'Lesson35CausalAttentionVoiced';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-3-5-causal-attention-voiced';
const T: Theme = {bg0: '#14060b', bg1: '#36101e', ink: '#fff5f7', dim: 'rgba(255,228,236,0.62)', a1: '#ff4d6d', a2: '#63e6be', a3: '#ffc145',
  gold: '#ffd166', coral: '#ff4d6d', panel: 'rgba(32,10,18,0.95)', line: 'rgba(255,77,109,0.35)', motif: 'dashes'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;
const MONO = 'DejaVu Sans Mono, monospace';

// Author's ch03.ipynb (SelfAttention_v2, seed 789) — recomputed in calc-l35.py
const W6 = ['Your', 'journey', 'starts', 'with', 'one', 'step'];
const WA = [[0.1921, 0.1646, 0.1652, 0.1550, 0.1721, 0.1510], [0.2041, 0.1659, 0.1662, 0.1496, 0.1665, 0.1477], [0.2036, 0.1659, 0.1662, 0.1498, 0.1664, 0.1480],
  [0.1869, 0.1667, 0.1668, 0.1571, 0.1661, 0.1564], [0.1830, 0.1669, 0.1670, 0.1588, 0.1658, 0.1585], [0.1935, 0.1663, 0.1666, 0.1542, 0.1666, 0.1529]];
const CW = [[1, 0, 0, 0, 0, 0], [0.5517, 0.4483, 0, 0, 0, 0], [0.3800, 0.3097, 0.3103, 0, 0, 0], [0.2758, 0.2460, 0.2462, 0.2319, 0, 0], [0.2175, 0.1983, 0.1984, 0.1888, 0.1971, 0], [0.1935, 0.1663, 0.1666, 0.1542, 0.1666, 0.1529]];
const SC = [[0.2899], [0.4656, 0.1723], [0.4594, 0.1703, 0.1731], [0.2642, 0.1024, 0.1036, 0.0186], [0.2183, 0.0874, 0.0882, 0.0177, 0.0786], [0.3408, 0.1270, 0.1290, 0.0198, 0.1290, 0.0078]];
const DROP = [[2, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0.7599, 0.6194, 0.6206, 0, 0, 0], [0, 0.4921, 0.4925, 0, 0, 0], [0, 0.3966, 0, 0.3775, 0, 0], [0, 0.3327, 0.3331, 0.3084, 0.3331, 0]];
const ONES = [[2, 2, 0, 2, 2, 0], [0, 0, 0, 2, 0, 2], [2, 2, 2, 2, 0, 2], [0, 2, 2, 0, 0, 2], [0, 2, 0, 2, 0, 2], [0, 2, 2, 2, 2, 0]]; // dropout(ones(6,6)), seed 123
const f4 = (v: number) => v.toFixed(4);

/** 6 × 6 grid; mode decides contents. curtain = 0..1 progress of the curtain over the upper triangle. */
const Grid: React.FC<{f: number; build: number; vals: (r: number, c: number) => string; curtain?: number; hiRow?: number; cellC?: (r: number, c: number) => string; small?: boolean}> =
  ({f, build, vals, curtain = 0, hiRow = -1, cellC, small}) => <div>
    <div style={{display: 'flex', gap: 5, marginLeft: 112, marginBottom: 4}}>{W6.map(w => <div key={w} style={{width: 122, textAlign: 'center', fontFamily: FONT, fontSize: 20, fontWeight: 800, color: T.dim}}>{w}</div>)}</div>
    {W6.map((w, r) => <div key={r} style={{display: 'flex', gap: 5, marginBottom: 5, alignItems: 'center'}}>
      <span style={{width: 107, fontFamily: FONT, fontSize: 21, fontWeight: 800, color: r === hiRow ? T.a3 : T.dim}}>{w}</span>
      {W6.map((_, c) => { const up = c > r; const st = build + (r * 6 + c) * 1.2; const cov = up ? ease(ramp(curtain, (c - r - 1) / 6, (c - r) / 6 + .2)) : 0;
        return <div key={c} style={{width: 122, height: small ? 48 : 54, borderRadius: 8, position: 'relative', overflow: 'hidden', opacity: ramp(f, st, st + 8),
          background: cellC ? cellC(r, c) : '#ffffff10', border: r === hiRow && !up ? `2px solid ${T.a3}` : '2px solid transparent',
          fontFamily: MONO, fontSize: 21, fontWeight: 700, color: T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          {vals(r, c)}
          {cov > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: `${cov * 100}%`, background: `repeating-linear-gradient(90deg, #a3132f 0 14px, #c21c3c 14px 28px)`}} />}
        </div>; })}
    </div>)}
  </div>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l01'), l02 = at('l02');
  const open = ease(ramp(f, s + 10, s + 50));
  return <>
    <div style={{position: 'absolute', left: 0, top: 0, width: 540 * (1 - open), height: 1920, background: 'repeating-linear-gradient(90deg, #7d0f25 0 30px, #a3132f 30px 60px)'}} />
    <div style={{position: 'absolute', right: 0, top: 0, width: 540 * (1 - open), height: 1920, background: 'repeating-linear-gradient(90deg, #7d0f25 0 30px, #a3132f 30px 60px)'}} />
    <Title f={f} lesson="Lesson 3.5" title="Hiding Future Words with Causal Attention" sub="Build a Large Language Model (From Scratch) · §3.5.1–3.5.3 · pp. 74–81" edition="Full-Section Lesson" />
    {f >= l02 && <div style={{position: 'absolute', left: 64, right: 64, top: 780, display: 'flex', justifyContent: 'center', gap: 10}}>
      {W6.map((w, i) => <div key={w} style={{padding: '10px 14px', borderRadius: 10, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: i < 3 ? T.ink : '#ffffff40',
        border: `2px solid ${i < 3 ? T.a2 : '#ffffff30'}`, background: i < 3 ? `${T.a2}22` : '#00000040', transform: `scale(${pop(f, l02 + i * 5)})`}}>{i < 3 ? w : '?'}</div>)}
    </div>}
  </>;
};

const MaskScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l03'), l04 = at('l04'), l05 = at('l05');
  const reveal = Math.min(6, Math.floor(Math.max(0, f - s - 10) / 18) + 1);
  return <>
    <Heading f={f} start={s} en="Causal Mask: No Peeking Ahead" kh="មើលតែ Token មុន និងបច្ចុប្បន្ន" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490}}>
      {f < l04 ? <div style={{display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 120, justifyContent: 'center'}}>
        {W6.map((w, i) => <div key={w} style={{padding: '14px 18px', borderRadius: 12, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: i < reveal ? T.ink : '#ffffff30',
          border: `3px solid ${i === reveal - 1 ? T.a3 : i < reveal ? T.a2 : '#ffffff22'}`}}>{i < reveal ? w : '…'}</div>)}
      </div> : <>
        <div style={{display: 'flex', gap: 10, marginBottom: 10}}><Tag c={T.a2}>attn_weights (6, 6)</Tag>{f >= l05 && <Tag c={T.a1} style={{transform: `scale(${pop(f, l05)})`}}>torch.tril → mask</Tag>}</div>
        <Grid f={f} build={l04 + 10} vals={(r, c) => f >= l05 + 30 ? (c > r ? '0' : '1') : f4(WA[r][c])} curtain={f >= l05 ? ramp(f, l05 + 10, l05 + 70) : 0} small />
      </>}
    </Panel></div>
  </>;
};

const TraceScene: React.FC<{f: number}> = ({f}) => {
  const l07 = at('l07');
  return <>
    <Heading f={f} start={at('l06')} en="Trace · Row “starts”" kh="Weights ណាខ្លះនៅសល់?" color={T.a3} />
    {f < l07 + 40 ? <Quiz f={f} prompt={<span style={{fontFamily: FONT, fontSize: 30}}>query “starts” may attend to…</span>} promptH={70}
      options={['Your, journey, starts', 'all six words', 'with, one, step']} correct={0} showAt={at('l06') + 20} thinkId="h01" selectId="h02" revealAt={l07} label="តាមដាន · Trace"
      why="Diagonal = ខ្លួនឯង · ខាងស្ដាំ Diagonal = អនាគត" /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a3} style={{minHeight: 490}}>
        <Grid f={f} build={-999} vals={(r, c) => c > r ? '' : '1'} curtain={1} hiRow={2} cellC={(r, c) => c <= r ? (r === 2 ? `${T.a3}44` : `${T.a2}22`) : '#ffffff10'} small />
      </Panel></div>}
    <ThinkRing f={f} id="h01" x={180} y={1010} />
  </>;
};

const RenormScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l08'), l09 = at('l09'), h03 = at('h03');
  const norm = f >= l09 + 20;
  const sums = WA.map((row, r) => row.slice(0, r + 1).reduce((a, b) => a + b, 0));
  return <>
    <Heading f={f} start={s} en="Mask, Then Renormalize Each Row" kh="ចែកនឹងផលបូកជួរដេក → បូកស្មើ 1" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a2} style={{minHeight: 490}}>
      <Grid f={f} build={-999} vals={(r, c) => c > r ? '0' : f4(norm ? CW[r][c] : WA[r][c])} curtain={1} hiRow={norm ? 1 : -1}
        cellC={(r, c) => c > r ? '#ffffff08' : r === 1 && norm ? `${T.a3}44` : `${T.a2}22`} small />
      <div style={{fontFamily: MONO, fontSize: 23, color: norm ? T.a2 : T.a1, marginTop: 6}}>row sums: {(norm ? [1, 1, 1, 1, 1, 1] : sums).map(v => v.toFixed(2)).join(' · ')}</div>
    </Panel></div>
    <ReadCard f={f} start={h03} top={1000}>គ្មានការលេចធ្លាយព័ត៌មានអនាគតទេ៖ ក្រោយ Renormalize លទ្ធផលដូច Softmax លើតែទីតាំងដែលមិនបាន Mask។</ReadCard>
  </>;
};

const InfScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l10'), l11 = at('l11');
  return <>
    <Heading f={f} start={s} en="Efficient Trick: −∞ Before Softmax" kh="masked_fill(mask.bool(), −inf)" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490}}>
      {f < l11 ? <Grid f={f} build={-999} vals={(r, c) => c > r ? (f >= s + 30 + (c - r) * 8 ? '−∞' : '') : f4(SC[r][c])}
        cellC={(r, c) => c > r && f >= s + 30 + (c - r) * 8 ? `${T.a1}55` : '#ffffff10'} small /> :
        <div>
          <svg width="900" height="300" viewBox="0 0 900 300">
            <line x1="60" y1="260" x2="860" y2="260" stroke="#ffffff55" strokeWidth="3" /><line x1="460" y1="20" x2="460" y2="270" stroke="#ffffff33" strokeWidth="2" />
            <path d={Array.from({length: 81}).map((_, i) => { const x = -4 + i * .1; return `${i ? 'L' : 'M'}${460 + x * 100} ${260 - 60 * Math.exp(x)}`; }).join(' ')} stroke={T.a3} strokeWidth="6" fill="none"
              strokeDasharray="1400" strokeDashoffset={1400 * (1 - ramp(f, l11 + 10, l11 + 70))} />
            <text x="70" y="240" fill={T.a1} fontSize="26" fontWeight="800" fontFamily="InterLocal">e^−∞ → 0</text>
            <text x="560" y="60" fill={T.a3} fontSize="26" fontWeight="800" fontFamily="InterLocal">e^x</text>
          </svg>
          <div style={{fontFamily: MONO, fontSize: 26, color: T.a2, opacity: ramp(f, l11 + 70, l11 + 82)}}>softmax → row journey = [0.5517, 0.4483, 0, 0, 0, 0] ✓ same</div>
        </div>}
    </Panel></div>
  </>;
};

const DropoutScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l12'), l13 = at('l13'), l14 = at('l14'), h04 = at('h04');
  const onW = f >= l13;
  const scaled = f >= l14 + 30;
  return <>
    <Heading f={f} start={s} en="Dropout on Attention Weights" kh="rate 0.5 · តម្លៃនៅសល់ × 2" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a3} style={{minHeight: 490}}>
      <div style={{display: 'flex', gap: 10, marginBottom: 8}}><Tag c={T.a3}>{onW ? 'dropout(attn_weights)' : 'dropout(torch.ones(6, 6))'} · seed 123</Tag>{scaled && <Tag c={T.gold}>× 1/(1−0.5) = 2</Tag>}</div>
      <Grid f={f} build={-999} small
        vals={(r, c) => onW ? (scaled ? (DROP[r][c] ? f4(DROP[r][c]) : (c > r ? '' : '0')) : (c > r ? '' : f4(CW[r][c]))) : (f >= s + 40 ? String(ONES[r][c]) : '1')}
        cellC={(r, c) => { const dropped = onW ? c <= r && !DROP[r][c] && f >= l14 : f >= s + 40 && !ONES[r][c];
          return dropped ? '#00000080' : onW && c > r ? '#ffffff06' : `${T.a3}2a`; }} />
    </Panel></div>
    <ReadCard f={f} start={h04} top={1000}>ពេល Train GPT នៅពេលក្រោយ ប្រើ Dropout ទាបជាង (0.1 ឬ 0.2)។ លំនាំ Dropout អាចខុសគ្នាតាម OS។</ReadCard>
  </>;
};

const CODE = ['class CausalAttention(nn.Module):', '  def __init__(self, d_in, d_out, context_length, dropout, qkv_bias=False):', '    self.W_query / W_key / W_value = nn.Linear(...)',
  '    self.dropout = nn.Dropout(dropout)', "    self.register_buffer('mask', torch.triu(ones, diagonal=1))", '  def forward(self, x):', '    b, num_tokens, d_in = x.shape',
  '    attn_scores.masked_fill_(mask[:n, :n].bool(), -torch.inf)', '    attn_weights = self.dropout(softmax(scores / d_k**0.5))', '    return attn_weights @ values'];
const CodeScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l15'), l16 = at('l16'), l17 = at('l17');
  const zoom = 1 + 1.1 * (1 - ease(ramp(f, s, s + 30)));
  const hl = f >= l17 ? 4 : f >= l16 ? 6 : f >= s + 40 ? 3 : -1;
  return <>
    <Heading f={f} start={s} en="CausalAttention Class" kh="Mask + Dropout + Batches" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a2} style={{minHeight: 490, overflow: 'hidden'}}>
      <div style={{transform: `scale(${zoom})`, transformOrigin: '8% 8%'}}>
        {CODE.map((c, i) => <div key={i} style={{fontFamily: MONO, fontSize: 22, lineHeight: 1.6, whiteSpace: 'pre', color: i === hl ? T.a3 : T.ink, background: i === hl ? `${T.a3}22` : 'transparent', borderRadius: 6}}>{c.length > 66 ? c.slice(0, 64) + '…' : c}</div>)}
      </div>
      {f >= l16 + 30 && <div style={{display: 'flex', gap: 14, marginTop: 10, opacity: ramp(f, l16 + 30, l16 + 42)}}><Tag c={T.a2}>batch (2, 6, 3)</Tag><span style={{fontSize: 28, color: T.dim}}>→</span><Tag c={T.a3}>context_vecs (2, 6, 2)</Tag></div>}
    </Panel></div>
  </>;
};

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const l18 = at('l18');
  return <>
    <Heading f={f} start={at('h05')} en="Recap · Causal Attention" kh="សង្ខេប §3.5" color={T.a1} />
    <Checklist f={f} start={at('h05')} gap={22} top={420} rows={[
      {en: 'Mask above the diagonal', kh: 'Token មើលតែមុន និងខ្លួនឯង', c: T.a1},
      {en: '−∞ before softmax', kh: 'ជួរដេកបូកស្មើ 1 · journey = 0.5517 / 0.4483', c: T.a2},
      {en: 'Dropout 0.5 → keep × 2', kh: 'ប្រើតែពេល Training', c: T.a3},
      {en: 'CausalAttention class', kh: '(2, 6, 3) → (2, 6, 2) · register_buffer', c: T.gold}]} />
    {f >= l18 && <div style={{position: 'absolute', left: 64, right: 64, top: 960, textAlign: 'center', transform: `scale(${pop(f, l18)})`}}>
      <span style={{padding: '12px 24px', borderRadius: 999, border: `3px solid ${T.a2}`, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a2}}>Next · §3.6 Multi-Head Attention</span></div>}
  </>;
};

export const Lesson35CausalAttentionVoiced: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 3.5 · CAUSAL ATTENTION · KHMER VOICE"
    scenes={{title: TitleScene, mask: MaskScene, trace: TraceScene, renorm: RenormScene, inf: InfScene, dropout: DropoutScene, code: CodeScene, recap: RecapScene}}
    hues={{title: '#5c1426', mask: '#5c1426', trace: '#5c4614', renorm: '#145c48', inf: '#5c1426', dropout: '#5c4614', code: '#145c48', recap: '#5c1426'}} />;
