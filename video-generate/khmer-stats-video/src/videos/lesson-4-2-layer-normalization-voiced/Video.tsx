import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 4.2 — Normalizing Activations with Layer Normalization. Identity: "Spirit Level Workshop" — sage-green bench, copper bars, sky-blue zero line, rings motif. */
export const compositionId = 'Lesson42LayerNormalizationVoiced';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-4-2-layer-normalization-voiced';
const T: Theme = {bg0: '#0b120c', bg1: '#223224', ink: '#f4fbf2', dim: 'rgba(226,240,224,0.64)', a1: '#e89f5a', a2: '#9be38f', a3: '#7cc4ff',
  gold: '#ffd166', coral: '#e89f5a', panel: 'rgba(18,28,19,0.95)', line: 'rgba(155,227,143,0.35)', motif: 'rings'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;
const MONO = 'DejaVu Sans Mono, monospace';

// Author's ch04.ipynb (seed 123) — recomputed in calc-l42.py
const OUT = [[0.2260, 0.3470, 0, 0.2216, 0, 0], [0.2133, 0.2394, 0, 0.5198, 0.3297, 0]];
const NRM = [[0.6159, 1.4126, -0.8719, 0.5872, -0.8719, -0.8719], [-0.0189, 0.1121, -1.0876, 1.5173, 0.5647, -1.0876]];
const MEAN = [0.1324, 0.2170], VAR = [0.0231, 0.0398];
const f4 = (v: number) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(4);

/** Bars around a zero line. t morphs raw → normalized. */
const RowBars: React.FC<{r: number; t: number; f: number; start: number; meanLine?: number}> = ({r, t, f, start, meanLine}) => {
  const vals = OUT[r].map((v, i) => v + (NRM[r][i] - v) * t);
  const sc = 80 - 20 * t; // px per unit: raw values are small, normalized up to 1.5
  const k = t > 0 ? 58 : 260;
  return <div style={{position: 'relative', height: 230, borderBottom: 'none'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 115, height: 3, background: T.a3}} />
    {meanLine !== undefined && <div style={{position: 'absolute', left: 0, right: 0, top: 115 - MEAN[r] * k * (1 - t), height: 3, background: T.gold, opacity: meanLine * (1 - t)}} />}
    {vals.map((v, i) => { const h = Math.abs(v) * k * ease(ramp(f, start + i * 4, start + 20 + i * 4));
      return <div key={i} style={{position: 'absolute', left: 30 + i * 140, width: 90, top: v >= 0 ? 115 - h : 118, height: h, background: v >= 0 ? T.a1 : T.a3, borderRadius: 6}}>
        <div style={{position: 'absolute', [v >= 0 ? 'top' : 'bottom']: -30, width: 120, left: -15, textAlign: 'center', fontFamily: MONO, fontSize: 20, color: T.ink}}>{f4(v)}</div></div>; })}
    <span style={{display: 'none'}}>{sc}</span>
  </div>;
};

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l01');
  const tilt = 14 * Math.cos((f - s) / 10) * Math.exp(-(f - s) / 60);
  return <>
    <Title f={f} lesson="Lesson 4.2" title="Normalizing Activations with Layer Normalization" sub="Build a Large Language Model (From Scratch) · §4.2 · pp. 99–104" edition="Full-Section Lesson" />
    <div style={{position: 'absolute', left: 290, top: 730, width: 500, height: 90, borderRadius: 45, border: `5px solid ${T.a2}`, background: '#ffffff0c', transform: `rotate(${tilt}deg)`, opacity: ramp(f, s + 30, s + 45)}}>
      <div style={{position: 'absolute', left: 210 + tilt * 6, top: 18, width: 80, height: 44, borderRadius: 22, background: T.a2, opacity: .85}} />
      <div style={{position: 'absolute', left: 245, top: 0, width: 4, height: 80, background: T.ink}} />
    </div>
  </>;
};

const WhyScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l02'), l03 = at('l03'), l04 = at('l04');
  const calm = ramp(f, l03 + 20, l03 + 70);
  return <>
    <Heading f={f} start={s} en="Why Normalize Layer Outputs?" kh="Training មានស្ថេរភាព · Converge លឿន" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a2} style={{minHeight: 490, position: 'relative'}}>
      {f < l04 ? <>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 16, height: 280, marginTop: 20}}>
          {Array.from({length: 10}).map((_, i) => { const wild = (0.3 + Math.abs(Math.sin(i * 1.9 + f / 7)) * (i % 2 ? 1.6 : .2)); const h = 200 * (wild * (1 - calm) + .55 * calm);
            return <div key={i} style={{flex: 1, height: Math.min(270, h), borderRadius: 8, background: calm > .5 ? T.a2 : T.a1}} />; })}
        </div>
        <div style={{fontFamily: MONO, fontSize: 24, color: T.dim, marginTop: 10}}>layer outputs: {calm > .5 ? 'mean 0 · variance 1' : 'vanishing / exploding'} (illustrative)</div>
        {f >= l03 && <div style={{position: 'absolute', right: 30, top: 30, padding: '10px 20px', borderRadius: 14, background: T.a2, color: '#0b120c', fontFamily: FONT, fontSize: 34, fontWeight: 800, transform: `scale(${pop(f, l03)})`}}>LayerNorm</div>}
      </> : <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, marginTop: 10}}>
        {['LayerNorm', 'Multi-Head Attention', 'LayerNorm', 'Feed Forward', '× 12 blocks …', 'Final LayerNorm', 'Output layer'].map((b, i) => { const ln = b.includes('LayerNorm');
          return <div key={i} style={{width: 520, padding: '9px 0', borderRadius: 12, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 800, border: `3px solid ${ln ? T.a2 : '#ffffff44'}`,
            color: ln ? T.a2 : T.dim, background: ln ? `${T.a2}22` : 'transparent', opacity: ramp(f, l04 + i * 6, l04 + i * 6 + 10)}}>{b}</div>; })}
      </div>}
    </Panel></div>
  </>;
};

const DemoScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l05'), l06 = at('l06'), l07 = at('l07'), h01 = at('h01');
  return <>
    <Heading f={f} start={s} en="Example: Linear(5, 6) + ReLU" kh="2 Inputs · 6 Outputs ក្នុងមួយ Input" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a1} style={{minHeight: 490}}>
      {f < l06 ? <div style={{display: 'flex', alignItems: 'center', gap: 20, justifyContent: 'center', marginTop: 120}}>
        {['batch (2, 5)', 'Linear(5, 6)', 'ReLU', 'out (2, 6)'].map((b, i) => <div key={b} style={{padding: '16px 18px', borderRadius: 14, background: '#f3efe2', color: '#1a2a1c', fontFamily: MONO, fontSize: 24, fontWeight: 800,
          transform: `translateY(${(1 - pop(f, s + 10 + i * 8)) * -100}px) rotate(${(1 - pop(f, s + 10 + i * 8)) * -10}deg)`, boxShadow: '0 6px 0 rgba(0,0,0,.35)'}}>{b}</div>)}
      </div> : [0, 1].map(r => <div key={r} style={{marginBottom: 6}}>
        <div style={{display: 'flex', gap: 12}}><Tag c={T.a1}>input {r + 1}</Tag>{f >= l07 && <Tag c={T.gold}>mean {MEAN[r].toFixed(4)} · var {VAR[r].toFixed(4)}</Tag>}</div>
        <RowBars r={r} t={0} f={f} start={l06 + r * 10} meanLine={ramp(f, l07 + 10, l07 + 30)} /></div>)}
    </Panel></div>
    <ReadCard f={f} start={h01} top={1000}>dim=−1 គណនាតាម Features នៃ Input នីមួយៗ (ជួរដេកនីមួយៗដាច់ដោយឡែក)។</ReadCard>
  </>;
};

const PredictScene: React.FC<{f: number}> = ({f}) => {
  const l09 = at('l09');
  const t = ease(ramp(f, l09 + 20, l09 + 70));
  return <>
    <Heading f={f} start={at('l08')} en="Predict · After (x − mean) / std" kh="Mean និង Variance ថ្មី?" color={T.gold} />
    {f < l09 + 20 ? <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 30}}>each row: mean, variance = ?</span>} promptH={70} options={['0.1324, 0.0231', '0, 1', '1, 0']} correct={1}
      showAt={at('l08') + 20} thinkId="h02" selectId="h03" revealAt={l09} mono /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.gold} style={{minHeight: 490}}>
        {[0, 1].map(r => <div key={r} style={{marginBottom: 6}}><div style={{display: 'flex', gap: 12}}><Tag c={T.a1}>input {r + 1}</Tag>{t > .9 && <Tag c={T.a2}>mean 0.0000 · var 1.0000</Tag>}</div>
          <RowBars r={r} t={t} f={f} start={-999} /></div>)}
      </Panel></div>}
    <ThinkRing f={f} id="h02" x={180} y={1010} />
  </>;
};

const CODE = ['class LayerNorm(nn.Module):', '  def __init__(self, emb_dim):', '    self.eps = 1e-5', '    self.scale = nn.Parameter(torch.ones(emb_dim))', '    self.shift = nn.Parameter(torch.zeros(emb_dim))',
  '  def forward(self, x):', '    mean = x.mean(dim=-1, keepdim=True)', '    var = x.var(dim=-1, keepdim=True, unbiased=False)', '    norm_x = (x - mean) / torch.sqrt(var + self.eps)', '    return self.scale * norm_x + self.shift'];
const ClsScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l10'), l11 = at('l11'), l12 = at('l12'), l13 = at('l13'), h04 = at('h04');
  const hl = f >= l13 ? [7] : f >= l11 ? [3, 4, 9] : [2, 8];
  const zoom = f < l11 ? 1 + .25 * Math.sin(Math.PI * ramp(f, s + 20, s + 60)) : 1;
  const turn = f >= l12 ? Math.sin((f - l12) / 12) * 40 * ramp(f, l12, l12 + 20) : 0;
  return <>
    <Heading f={f} start={s} en="LayerNorm Class: eps, scale, shift" kh="Trainable scale & shift" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}><Panel glow={T.a2} style={{minHeight: 490}}>
      <div style={{transform: `scale(${zoom})`, transformOrigin: '10% 30%'}}>
        {CODE.map((c, i) => <div key={i} style={{fontFamily: MONO, fontSize: 22, lineHeight: 1.6, whiteSpace: 'pre', color: hl.includes(i) ? T.a2 : T.ink, background: hl.includes(i) ? `${T.a2}22` : 'transparent', borderRadius: 6}}>{c}</div>)}
      </div>
      {f >= l11 && f < l13 && <div style={{display: 'flex', gap: 40, marginTop: 10, justifyContent: 'center'}}>
        {[['scale', 1], ['shift', 0]].map(([n, v]) => <div key={n as string} style={{textAlign: 'center'}}>
          <svg width="90" height="90" viewBox="0 0 90 90"><circle cx="45" cy="45" r="36" fill="none" stroke={T.a1} strokeWidth="6" />
            <line x1="45" y1="45" x2={45 + 28 * Math.sin((turn + (v as number) * 90) * Math.PI / 180)} y2={45 - 28 * Math.cos((turn + (v as number) * 90) * Math.PI / 180)} stroke={T.gold} strokeWidth="7" strokeLinecap="round" /></svg>
          <div style={{fontFamily: MONO, fontSize: 22, color: T.a1}}>{n} = {v}{f >= l12 ? ' → learned' : ''}</div></div>)}
      </div>}
      {f >= l13 && <div style={{fontFamily: MONO, fontSize: 25, color: T.gold, marginTop: 12}}>unbiased=False: ÷ n (not n − 1) · 768/767 ≈ 1.0013</div>}
    </Panel></div>
    <ReadCard f={f} start={h04} top={1000}>ជាមួយ LayerNorm Variance = 0.9995 និង 0.9997 (មិនមែន 1 ពិតប្រាកដ) ព្រោះ eps។</ReadCard>
  </>;
};

const CompareScene: React.FC<{f: number}> = ({f}) => {
  const s = at('l14'), h05 = at('h05');
  const portal = ease(ramp(f, s, s + 30));
  const board = f >= h05;
  return <>
    <Heading f={f} start={s} en="LayerNorm vs Batch Normalization" kh="Normalize តាម Features · មិនពឹងទំហំ Batch" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, transform: `scale(${.6 + .4 * portal})`, opacity: portal}}><Panel glow={T.a3} style={{minHeight: 490, padding: board ? 0 : undefined, overflow: 'hidden'}}>
      {!board ? <div style={{display: 'flex', gap: 30, justifyContent: 'center', marginTop: 30}}>
        {[['LayerNorm', true, T.a2], ['BatchNorm', false, T.a1]].map(([n, row, c]) => <div key={n as string} style={{textAlign: 'center'}}>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: c as string, marginBottom: 10}}>{n as string}</div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 54px)', gap: 6, position: 'relative'}}>
            {Array.from({length: 20}).map((_, i) => { const r = Math.floor(i / 5), cc = i % 5; const on = row ? r === Math.floor((f - s) / 24) % 4 : cc === Math.floor((f - s) / 24) % 5;
              return <div key={i} style={{width: 54, height: 54, borderRadius: 8, background: on ? `${c}88` : '#ffffff12'}} />; })}
          </div>
          <div style={{fontFamily: KH, fontSize: 24, color: T.dim, marginTop: 10}}>{row ? 'ជួរដេក = Input មួយ' : 'ជួរឈរ = Feature ពេញ Batch'}</div></div>)}
      </div> : [['', 'LayerNorm', 'BatchNorm'], ['Normalize តាម', 'Features នៃ Input មួយ', 'Batch ទាំងមូល'], ['ទំហំ Batch', 'មិនពាក់ព័ន្ធ', 'ពាក់ព័ន្ធ'], ['ល្អសម្រាប់', 'Distributed / ធនធានតិច', 'Batch ធំ ថេរ']].map((r, i) =>
        <div key={i} style={{display: 'grid', gridTemplateColumns: '230px 1fr 1fr', borderTop: i ? '2px solid #ffffff1c' : 'none', background: i === 0 ? '#ffffff0d' : 'transparent', opacity: ramp(f, h05 + i * 10, h05 + i * 10 + 10)}}>
          {r.map((c, j) => <div key={j} style={{padding: '24px 16px', fontFamily: i === 0 ? FONT : KH, fontWeight: i === 0 || j === 0 ? 800 : 500, fontSize: i === 0 ? 30 : 27, color: j === 1 ? T.a2 : j === 2 ? T.a1 : T.dim}}>{c}</div>)}</div>)}
    </Panel></div>
  </>;
};

const RecapScene: React.FC<{f: number}> = ({f}) => {
  const l15 = at('l15');
  return <>
    <Heading f={f} start={at('h06')} en="Recap · Layer Normalization" kh="សង្ខេប §4.2" color={T.a2} />
    <Checklist f={f} start={at('h06')} gap={22} top={420} rows={[
      {en: 'mean 0 · variance 1 per input', kh: 'ស្ថេរភាព · Converge លឿន', c: T.a2},
      {en: 'Before/after attention, before output', kh: 'ទីតាំងក្នុង GPT', c: T.a3},
      {en: 'eps + trainable scale/shift', kh: 'scale = 1 · shift = 0 ដំបូង', c: T.a1},
      {en: 'unbiased=False (÷ n)', kh: 'ត្រូវនឹង GPT-2 · មិនពឹង Batch size', c: T.gold}]} />
    {f >= l15 && <div style={{position: 'absolute', left: 64, right: 64, top: 960, textAlign: 'center', transform: `scale(${pop(f, l15)})`}}>
      <span style={{padding: '12px 24px', borderRadius: 999, border: `3px solid ${T.a1}`, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a1}}>Next · §4.3 Feed Forward + GELU</span></div>}
  </>;
};

export const Lesson42LayerNormalizationVoiced: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 4.2 · LAYER NORMALIZATION · KHMER VOICE"
    scenes={{title: TitleScene, why: WhyScene, demo: DemoScene, predict: PredictScene, cls: ClsScene, compare: CompareScene, recap: RecapScene}}
    hues={{title: '#284a2a', why: '#284a2a', demo: '#4a3018', predict: '#4a4018', cls: '#284a2a', compare: '#183a5c', recap: '#284a2a'}} />;
