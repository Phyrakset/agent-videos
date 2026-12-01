import React from 'react';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {makeVisuals} from '../visual-kit/Visuals';
import timeline from './timeline.json';

export const compositionId = 'Lesson76FineTuningOnInstructionData';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#141433', bg1: '#2a2a66', ink: '#f5f4ff', dim: '#d2d0f0', a1: '#ff9e7a',
  a2: '#7fd3ff', a3: '#9ff0c0', gold: '#ffd36e', coral: '#ff9e7a',
  panel: '#1e1e4a', line: '#6c6cb0', motif: 'waves',
};
const K = makeKit(timeline as never, theme, 'lesson-7-6-fine-tuning-on-instruction-data');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const MONO = "'Consolas', 'DejaVu Sans Mono', monospace";
const box: React.CSSProperties = {position: 'absolute', top: 430, left: 64, right: 64};
const V = makeVisuals(theme);
// Real images (image-plan.json). Credits: source only, never "screenshot" or dates.
const IMG = 'images/lesson-7-6-fine-tuning-on-instruction-data/';
const BOOK = 'Raschka, Build a Large Language Model (From Scratch)';
const EXCERPT_MAX = 240;   // book excerpts are shown at most 8 s (real-images.md §2a)

// Epoch-1 log from the notebook output (steps 0..115, every 5 steps).
const TRAIN = [2.637, 1.174, 0.872, 0.857, 0.776, 0.754, 0.800, 0.714, 0.672, 0.633, 0.663, 0.760, 0.719, 0.653, 0.535, 0.567, 0.602, 0.513, 0.571, 0.504, 0.507, 0.568, 0.562, 0.519];
const VAL = [2.626, 1.103, 0.944, 0.906, 0.881, 0.859, 0.836, 0.809, 0.806, 0.789, 0.783, 0.763, 0.743, 0.735, 0.732, 0.736, 0.731, 0.715, 0.696, 0.687, 0.682, 0.674, 0.669, 0.665];

const Reuse = ({f}: {f: number}) => {
  const s = at('l02');
  return <>
    <Heading f={f} start={s} en="Reuse the Chapter 5 Training Functions" kh="Target នៅតែជា Token បន្ទាប់" />
    <div style={box}>
      {['calc_loss_loader(loader, model, device)', 'train_model_simple(model, train_loader, val_loader, …)'].map((t, i) => {
        const st = s + 12 + i * 22; const p = f < st ? 0 : pop(f, st);
        return <div key={t} style={{marginBottom: 18, transform: `translateX(${(1 - Math.min(1, p)) * -700}px)`}}>
          <Panel glow={i ? theme.a2 : theme.a1}><Tag c={i ? theme.a2 : theme.a1}>from chapter 5</Tag>
            <div style={{fontFamily: MONO, fontSize: 28, marginTop: 10}}>{t}</div></Panel></div>;
      })}
      <div style={{textAlign: 'center', marginTop: 10, transform: `scale(${f < s + 70 ? 0 : pop(f, s + 70)})`}}><Tag c={theme.a3} style={{fontSize: 28, padding: '10px 22px'}}>no new training code</Tag></div>
    </div>
  </>;
};

const Gauge: React.FC<{f: number; st: number; v: number; label: string; c: string}> = ({f, st, v, label, c}) => {
  const p = ease(ramp(f, st, st + 30)); const C = Math.PI * 150;
  return <div style={{flex: 1, textAlign: 'center'}}>
    <svg width="360" height="210" viewBox="0 0 360 210">
      <path d="M30 190 A150 150 0 0 1 330 190" stroke="#ffffff20" strokeWidth="26" fill="none" strokeLinecap="round" />
      <path d="M30 190 A150 150 0 0 1 330 190" stroke={c} strokeWidth="26" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p * v / 4)} />
      <text x="180" y="175" textAnchor="middle" fontSize="62" fontWeight="800" fill={theme.ink} fontFamily="InterLocal">{(v * p).toFixed(2)}</text>
    </svg>
    <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: c}}>{label}</div>
  </div>;
};
const Initial = ({f}: {f: number}) => {
  const s = at('l03');
  return <>
    <Heading f={f} start={s} en="Loss Before Training" kh="វាស់លើ 5 Batch · គោលដៅ = ថយចុះ" />
    <div style={box}><Panel glow={theme.line} style={{display: 'flex', gap: 10, padding: '30px 10px'}}>
      <Gauge f={f} st={s + 10} v={3.8259} label="Training" c={theme.a1} />
      <Gauge f={f} st={s + 26} v={3.7619} label="Validation" c={theme.a2} />
    </Panel>
      <div style={{fontFamily: MONO, fontSize: 23, color: theme.dim, marginTop: 14, textAlign: 'center'}}>3.8259 · 3.7619 · Notebook</div></div>
  </>;
};

const Setup = ({f}: {f: number}) => {
  const s = at('l04'), d = dur('l04');
  const chips: [string, string][] = [['AdamW', theme.a1], ['lr = 0.00005', theme.a2], ['weight_decay = 0.1', theme.a3], ['num_epochs = 2', theme.gold], ['eval_freq = 5 steps', theme.a2]];
  return <>
    <Heading f={f} start={s} en="Training Settings" kh="Optimizer · Learning Rate · Epochs" />
    <div style={{...box, display: 'flex', flexWrap: 'wrap', gap: 18, justifyContent: 'center'}}>
      {chips.map(([t, c], i) => {
        const st = s + 10 + i * Math.round(d * 0.13);
        return <div key={t} style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, padding: '20px 28px', borderRadius: 20, border: `3px solid ${c}`, color: c, background: `${c}18`,
          transform: `scale(${f < st ? 0 : pop(f, st)})`}}>{t}</div>;
      })}
    </div>
  </>;
};

const Cost = ({f}: {f: number}) => {
  const s = at('l05'), d = dur('l05');
  const rows: [string, number][] = [['CPU · M3 MacBook Air', 15.78], ['GPU · M3 MacBook Air', 10.77], ['GPU · L4', 1.83], ['GPU · A100', 0.86]];
  const rowAt = (i: number) => s + 14 + i * Math.round(d * 0.14);
  const tile = (src: string, label: string, credit: string, st: number, x: number) =>
    <div key={src} style={{position: 'absolute', top: 430, left: x, width: 466}}>
      <V.RealImage f={f} start={st} src={IMG + src} credit={credit} x={0} y={0} w={466} h={190} zoom={0.04} />
      <div style={{position: 'absolute', top: 8, left: 10, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#111', background: theme.gold,
        padding: '2px 10px', borderRadius: 8, opacity: ramp(f, st + 6, st + 14)}}>{label}</div>
    </div>;
  return <>
    <Heading f={f} start={s} en="2 Epochs of GPT-2 Medium: Runtime" kh="Notebook reference table" />
    {tile('macbook-air-m3.jpeg', 'M3 MacBook Air · CPU', 'Amit Bajracharya, CC0', rowAt(0) - 6, 64)}
    {tile('a100-ga100-die.jpg', 'A100 chip (GA100) · GPU', 'GA100 die, CC BY 3.0, Wikimedia Commons', rowAt(3) - 6, 550)}
    <div style={{...box, top: 640}}><Panel glow={theme.a1} style={{padding: '16px 24px'}}>
      {rows.map(([n, m], i) => {
        const g = ease(ramp(f, rowAt(i), rowAt(i) + 26));
        return <div key={n} style={{marginTop: i ? 12 : 0}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 26, fontWeight: 700}}>
            <span style={{color: theme.dim}}>{n}</span><span style={{color: i === 0 ? theme.a1 : i === 3 ? theme.a3 : theme.ink}}>{(m * g).toFixed(2)} min</span></div>
          <div style={{height: 24, marginTop: 4, width: `${Math.max(1.5, (m / 15.78) * 100) * g}%`, borderRadius: 8, background: i === 0 ? theme.a1 : i === 3 ? theme.a3 : theme.a2}} />
        </div>;
      })}
    </Panel></div>
  </>;
};

const Chart: React.FC<{f: number; start: number; drawFrames: number; gap?: number}> = ({f, start, drawFrames, gap = 0}) => {
  const W = 860, H = 380, x = (i: number) => 60 + (i / 23) * (W - 90), y = (v: number) => 20 + (1 - v / 2.8) * (H - 60);
  const p = ramp(f, start, start + drawFrames); const n = Math.max(1, Math.round(p * 23));
  const path = (a: number[]) => a.slice(0, n + 1).map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join(' ');
  const shade = TRAIN.map((v, i) => `${x(i)} ${y(v)}`).slice(10).concat(VAL.map((v, i) => `${x(i)} ${y(v)}`).slice(10).reverse()).join(' L');
  return <svg width={W} height={H}>
    {[0, 1, 2].map(v => <g key={v}><line x1="60" x2={W - 20} y1={y(v)} y2={y(v)} stroke="#ffffff22" /><text x="20" y={y(v) + 8} fill={theme.dim} fontSize="22" fontFamily="InterLocal">{v}</text></g>)}
    {gap > 0 && <path d={`M${shade} Z`} fill={theme.gold} opacity={0.35 * gap} />}
    <path d={path(TRAIN)} stroke={theme.a1} strokeWidth="5" fill="none" />
    <path d={path(VAL)} stroke={theme.a2} strokeWidth="5" fill="none" strokeDasharray="12 8" />
    <text x={W - 20} y={H - 8} textAnchor="end" fill={theme.dim} fontSize="22" fontFamily="InterLocal">step 0 → 115 (epoch 1)</text>
  </svg>;
};
const Log = ({f}: {f: number}) => {
  const s = at('l06'), d = dur('l06');
  const end = s + Math.round(d * 0.6);
  return <>
    <Heading f={f} start={s} en="Epoch 1 Log: Loss Drops Fast" kh="every 5 steps · Notebook output" />
    <div style={box}><Panel glow={theme.line}>
      <div style={{display: 'flex', gap: 20, fontFamily: FONT, fontSize: 24, fontWeight: 800}}><span style={{color: theme.a1}}>— train</span><span style={{color: theme.a2}}>- - validation</span></div>
      <Chart f={f} start={s + 10} drawFrames={end - s - 10} />
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 24, opacity: ramp(f, end, end + 12)}}>
        <span>step 0: <b style={{color: theme.a1}}>2.637</b> / <b style={{color: theme.a2}}>2.626</b></span>
        <span>step 115: <b style={{color: theme.a1}}>0.519</b> / <b style={{color: theme.a2}}>0.665</b></span></div>
    </Panel></div>
  </>;
};

const Response = ({f}: {f: number}) => {
  const s = at('l07');
  return <>
    <Heading f={f} start={s} en="It Now Follows the Instruction" kh="ក្រោយ Train ពីរ Epoch" color={theme.a3} />
    <div style={box}>
      <div style={{opacity: 0.45}}><Panel glow={theme.a1}><Tag c={theme.a1}>Lesson 7.5 · before</Tag>
        <div style={{fontFamily: MONO, fontSize: 25, marginTop: 8}}>The chef cooks the meal every day. ### Instruction: …</div></Panel></div>
      <div style={{marginTop: 24, transform: `scale(${f < s + 20 ? 0 : pop(f, s + 20)})`}}>
        <Panel glow={theme.a3} style={{background: '#1d3b3a'}}><Tag c={theme.a3}>after 2 epochs · book p. 232</Tag>
          <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, marginTop: 10}}>The meal is cooked every day by the chef.</div></Panel>
      </div>
    </div>
  </>;
};

const Answer = ({f}: {f: number}) => {
  const s = at('l09'), d = dur('l09');
  return <>
    <Heading f={f} start={s} en="Slight Overfitting Around Epoch 1" kh="Model រៀនលឿន · បន្ទាប់មក Gap កើនបន្តិច" color={theme.gold} />
    {f < s + Math.min(EXCERPT_MAX, Math.round(d * 0.45)) ? <V.RealImage f={f} start={s + 4} src={IMG + 'fig-7-17-loss-two-epochs.png'} fit="contain" bg="#ffffff" zoom={0.02}
      h={520} credit={`${BOOK}, Fig. 7.17, p. 233`} focus={{x: 0.38, y: 0.43, w: 0.45, h: 0.26, at: 40, label: 'Epoch 1 → 2 · gap'}} /> :
    <div style={box}><Panel glow={theme.gold}>
      <Chart f={f} start={s - 999} drawFrames={1} gap={ramp(f, s + Math.round(d * 0.45), s + Math.round(d * 0.45) + 20)} />
      <div style={{fontFamily: KH, fontSize: 26, color: theme.dim, opacity: ramp(f, s + d * 0.5, s + d * 0.5 + 12)}}>ផ្ទៃពណ៌មាស = Validation − Training · Notebook: “slight overfitting sets in at around 1 training epoch”</div>
    </Panel></div>}
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => {
    const s = at('l01'), e = s + dur('l01'), fig = Math.max(s + 105, e - EXCERPT_MAX);
    return f < fig ? <Title f={f} lesson="Lesson 7.6" title="Fine-Tuning the LLM on Instruction Data"
      sub="Train GPT-2 Medium to follow instructions" edition="Chapter 7 · Stage 2"
      chips={['AdamW', '2 epochs', 'loss ↓']} /> : <>
      <Heading f={f} start={fig} en="Step 5 of 9: Instruction Fine-Tuning" kh="Dataset · Data Loader · Pretrained Model រួចរាល់" />
      <V.RealImage f={f} start={fig + 2} src={IMG + 'fig-7-16-three-stages.png'} fit="contain" bg="#ffffff" zoom={0.02} h={520}
        credit={`${BOOK}, Fig. 7.16, p. 229`} focus={{x: 0.41, y: 0.37, w: 0.17, h: 0.18, at: 24, label: 'This lesson'}} />
    </>;
  },
  reuse: Reuse,
  initial: Initial,
  setup: Setup,
  cost: Cost,
  log: Log,
  response: Response,
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l08')} en="What Happens Around Epoch 1?" kh="Training Loss បន្តធ្លាក់…" />
    <Quiz f={f} snapScale={0.03} prompt="Notebook observation →" options={['Overfitting បន្តិចចាប់ផ្ដើម', 'Model ឈប់រៀនទាំងស្រុង']}
      correct={0} showAt={at('l08')} thinkId="h01" selectId="h02" revealAt={at('l09')} />
    <ThinkRing f={f} id="h01" x={465} y={800} />
  </>,
  answer: Answer,
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l10')} en="Instruction Fine-Tuning Done" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l10')} rows={[
      {en: 'Same training functions as chapter 5', kh: 'next-token loss', c: theme.a1},
      {en: 'AdamW · lr 0.00005 · 2 epochs', kh: 'weight_decay 0.1', c: theme.a2},
      {en: 'Train loss 3.83 → about 0.30 (2 epochs)', kh: 'slight overfitting near epoch 1', c: theme.a3},
      {en: 'Next · Extract and save responses', kh: 'មេរៀន 7.7', c: theme.gold},
    ]} />
  </>,
};
export const Lesson76FineTuningOnInstructionData: React.FC = () =>
  <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live={false} music={false} topLabel="LESSON 7.6 · FINE-TUNING ON INSTRUCTIONS" scenes={scenes} hues={{response: '#1f4a4a', answer: '#3d3a22'}} /></>;
