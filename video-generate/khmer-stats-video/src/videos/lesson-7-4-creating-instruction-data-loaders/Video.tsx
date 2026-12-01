import React from 'react';
import {Img, staticFile} from 'remotion';
import {MusicBed, SfxTrack, speechSpans, type SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson74CreatingInstructionDataLoaders';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#2a160f', bg1: '#55301f', ink: '#fff6ee', dim: '#f0d8c6', a1: '#ffc06b',
  a2: '#8fe0d0', a3: '#ff8f74', gold: '#ffc06b', coral: '#ff8f74',
  panel: '#3a2117', line: '#b07a5c', motif: 'rails',
};
const K = makeKit(timeline as never, theme, 'lesson-7-4-creating-instruction-data-loaders');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const MONO = "'Consolas', 'DejaVu Sans Mono', monospace";
const box: React.CSSProperties = {position: 'absolute', top: 430, left: 64, right: 64};

const SourceProof = ({f, start, title, subtitle, file, height}: {f:number; start:number; title:string; subtitle:string; file:string; height:number}) => <>
  <Heading f={f} start={start} en={title} kh={subtitle} />
  <div style={{...box, opacity:ramp(f,start,start+10)}}>
    <div style={{height, overflow:'hidden', background:'#fff', borderRadius:12}}>
      <Img src={staticFile(`images/lesson-7-4-creating-instruction-data-loaders/${file}.png`)} style={{width:'190%', maxWidth:'none', display:'block'}} />
    </div>
    <div style={{fontFamily:FONT,fontSize:23,color:theme.dim,marginTop:18}}>github.com/rasbt/LLMs-from-scratch · ch07.ipynb</div>
  </div>
</>;

const Device = ({f}: {f: number}) => {
  const s = at('l02'), d = dur('l02');
  const lane = s + Math.round(d * 0.55);
  return <>
    <Heading f={f} start={s} en="Collate Moves Each Batch to the Device" kh="មិនមែនក្នុង Training Loop ទេ" />
    <div style={box}>
      <Panel glow={theme.a1} style={{position: 'relative', height: 380, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 24, top: 120, width: 190, height: 130, borderRadius: 18, border: `3px solid ${theme.a2}`, display: 'grid', placeItems: 'center',
          fontFamily: FONT, fontSize: 26, fontWeight: 800, color: theme.a2, textAlign: 'center'}}>DataLoader<br />+ collate</div>
        <div style={{position: 'absolute', right: 24, top: 110, width: 170, height: 150, borderRadius: 18, background: `${theme.a1}22`, border: `4px solid ${theme.a1}`,
          display: 'grid', placeItems: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 800, color: theme.a1}}>CPU / CUDA</div>
        <div style={{position: 'absolute', left: 230, right: 210, top: 180, height: 8, background: `repeating-linear-gradient(90deg, ${theme.line} 0 20px, transparent 20px 32px)`,
          backgroundPositionX: -f * 3}} />
        {[0, 1, 2].map(i => {
          const p = ((f - s - 10 - i * 22) % 66) / 66;
          if (f < s + 10 + i * 22) return null;
          return <div key={i} style={{position: 'absolute', left: 240 + p * 380, top: 150, width: 60, height: 60, borderRadius: 10, background: theme.a3,
            display: 'grid', placeItems: 'center', fontFamily: MONO, fontSize: 18, fontWeight: 700, color: theme.bg0, opacity: p < 0.9 ? 1 : (1 - p) * 10}}>8×n</div>;
        })}
        <div style={{position: 'absolute', left: 24, right: 24, bottom: 20, fontFamily: KH, fontSize: 27, color: theme.dim, textAlign: 'center',
          opacity: ramp(f, lane, lane + 12)}}>num_workers = 0 · <span style={{fontFamily: FONT, color: theme.a1}}>runs in the main process</span></div>
      </Panel>
      <div style={{fontFamily: MONO, fontSize: 27, color: theme.a2, marginTop: 24, lineHeight: 1.6, opacity: ramp(f, at('l10'), at('l10')+15)}}>
        CUDA if available → otherwise CPU<br />MPS: optional on Apple Silicon
      </div>
    </div>
  </>;
};

const Partial = ({f}: {f: number}) => {
  const s = at('l03'), d = dur('l03');
  const glow = ramp(f, s + Math.round(d * 0.3), s + Math.round(d * 0.3) + 14);
  const tag = s + Math.round(d * 0.65);
  const arg = (t: string) => <span style={{color: theme.a1, background: `rgba(255,192,107,${0.25 * glow})`, borderRadius: 6, padding: '0 4px'}}>{t}</span>;
  return <>
    <Heading f={f} start={s} en="functools.partial Pre-Fills Two Arguments" kh="device · allowed_max_length" />
    <div style={box}>
      <Panel glow={theme.a1} style={{opacity: ramp(f, s + 6, s + 18)}}>
        <div style={{fontFamily: MONO, fontSize: 28, lineHeight: 1.6, color: theme.ink}}>
          <span style={{color: theme.a2}}>customized_collate_fn</span> = partial(<br />
          &nbsp;&nbsp;custom_collate_fn,<br />
          &nbsp;&nbsp;{arg('device=device')},<br />
          &nbsp;&nbsp;{arg('allowed_max_length=1024')}<br />)
        </div>
      </Panel>
      <div style={{marginTop: 24, textAlign: 'center', transform: `scale(${f < tag ? 0 : pop(f, tag)})`}}>
        <span style={{fontFamily: MONO, fontSize: 24, padding: '12px 22px', borderRadius: 16, border: `3px solid ${theme.a2}`, color: theme.a2}}>DataLoader(…, collate_fn=customized_collate_fn)</span>
      </div>
    </div>
  </>;
};

const Loaders = ({f}: {f: number}) => {
  const s = at('l04'), d = dur('l04');
  if (f >= s+d-120) return <SourceProof f={f} start={s+d-120} title="Three Loaders, Batch Size 8" subtitle="Author notebook · shared loader settings" file="author-loader-settings" height={285} />;
  const rows: [string, string, string, string][] = [['train_loader', 'True', 'True', theme.a1], ['val_loader', 'False', 'False', theme.a2], ['test_loader', 'False', 'False', theme.a3]];
  const highlight = s + Math.round(d * 0.3);
  return <>
    <Heading f={f} start={s} en="Three Loaders, Batch Size 8" kh="Train · Validation · Test" />
    <div style={box}>
      <Panel glow={theme.line}>
        <div style={{display: 'flex', fontFamily: FONT, fontSize: 24, fontWeight: 800, color: theme.dim, paddingBottom: 10, borderBottom: `2px solid ${theme.line}`}}>
          <div style={{flex: 1.5}}>loader</div><div style={{flex: 1}}>batch</div><div style={{flex: 1}}>shuffle</div><div style={{flex: 1}}>drop_last</div>
        </div>
        {rows.map(([n, sh, dl, c], i) => {
          const st = s + 12 + i * 16;
          const hot = i === 0 && f >= highlight;
          return <div key={n} style={{display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 28, padding: '16px 6px', marginTop: 8, borderRadius: 12,
            background: hot ? `${theme.a1}22` : 'transparent', opacity: ramp(f, st, st + 10), transform: `translateX(${(1 - ramp(f, st, st + 12)) * 40}px)`}}>
            <div style={{flex: 1.5, color: c, fontWeight: 700}}>{n}</div><div style={{flex: 1}}>8</div>
            <div style={{flex: 1, color: sh === 'True' ? theme.a1 : theme.dim}}>{sh}</div><div style={{flex: 1, color: dl === 'True' ? theme.a1 : theme.dim}}>{dl}</div>
          </div>;
        })}
        <div style={{fontFamily: MONO, fontSize: 22, color: theme.dim, marginTop: 14}}>num_workers=0 · torch.manual_seed(123)</div>
      </Panel>
    </div>
  </>;
};

const Answer = ({f}: {f: number}) => {
  const s = at('l06'), d = dur('l06');
  const fillEnd = s + Math.round(d * 0.35);
  const drop = s + Math.round(d * 0.45);
  return <>
    <Heading f={f} start={s} en="116 Full Batches per Epoch" kh="935 = 8 × 116 + 7 · calculated" color={theme.a2} />
    <div style={box}>
      <Panel glow={theme.a2}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(18, 1fr)', gap: 6}}>
          {Array.from({length: 117}).map((_, i) => {
            const last = i === 116;
            const on = f >= s + 6 + (i / 117) * (fillEnd - s - 6);
            const gone = last ? ramp(f, drop, drop + 16) : 0;
            return <div key={i} style={{height: 30, borderRadius: 5, background: last ? theme.a3 : theme.a2, opacity: on ? (last ? 0.9 - gone * 0.7 : 0.85) : 0.08,
              position: 'relative', transform: `scale(${last ? 1 - gone * 0.2 : 1})`}}>
              {last && gone > 0.3 && <span style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 22, color: theme.ink}}>✗</span>}
            </div>;
          })}
        </div>
        <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, marginTop: 22, opacity: ramp(f, drop, drop + 12)}}>8 × 116 = 928</div>
        <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: theme.a3, marginTop: 6, opacity: ramp(f, drop + 14, drop + 26)}}>935 − 928 = 7 → dropped (drop_last)</div>
      </Panel>
    </div>
  </>;
};

const SHAPES = [61, 76, 73, 68, 65, 72, 80, 67];
const Shapes = ({f}: {f: number}) => {
  const s = at('l07');
  if (f >= s+dur('l07')-120) return <SourceProof f={f} start={s+dur('l07')-120} title="Same 8 Rows, Different Lengths" subtitle="Actual inputs.shape and targets.shape output" file="author-batch-shapes" height={220} />;
  return <>
    <Heading f={f} start={s} en="Same 8 Rows, Different Lengths" kh="Train loader shapes · Notebook" />
    <div style={box}>
      <Panel glow={theme.a1} style={{padding: '18px 22px'}}>
        {SHAPES.map((n, i) => {
          const g = ease(ramp(f, s + 10 + i * 8, s + 28 + i * 8));
          return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: i ? 10 : 0}}>
            <div style={{fontFamily: MONO, fontSize: 24, width: 230, color: theme.dim}}>[8, {n}]</div>
            <div style={{height: 30, width: `${(n / 91) * 66 * g}%`, borderRadius: 7, background: [61, 76, 73].includes(n) ? theme.a1 : `${theme.a1}77`}} />
          </div>;
        })}
      </Panel>
    </div>
  </>;
};

const Check = ({f}: {f: number}) => {
  const s = at('l08'), d = dur('l08');
  const row = (label: string, vals: (number | string)[], c: string, st: number) =>
    <div style={{marginTop: 18, opacity: ramp(f, st, st + 12)}}>
      <Tag c={c}>{label}</Tag>
      <div style={{display: 'flex', gap: 8, marginTop: 10}}>
        {vals.map((v, i) => {
          const col = v === 50256 ? theme.a1 : v === -100 ? theme.a3 : theme.a2;
          return <div key={i} style={{flex: 1, height: 62, borderRadius: 10, display: 'grid', placeItems: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700,
            color: col, border: `2px solid ${col}`, opacity: ramp(f, st + i * 4, st + 8 + i * 4)}}>{v}</div>;
        })}
      </div>
    </div>;
  return <>
    <Heading f={f} start={s} en="Inspect the First Example’s Tail" kh="inputs[0] vs targets[0]" />
    <div style={box}>
      <Panel glow={theme.a1}>
        {row('inputs[0] … end', [4936, 13, 50256, 50256, 50256, 50256, '…'], theme.a2, s + 10)}
        {row('targets[0] … end', [13, 50256, -100, -100, -100, -100, '…'], theme.a3, s + Math.round(d * 0.4))}
        <div style={{fontFamily: KH, fontSize: 26, color: theme.dim, marginTop: 16, opacity: ramp(f, s + d * 0.7, s + d * 0.7 + 12)}}>50256 ×9 ក្នុង Input · 50256 មួយ + −100 ×9 ក្នុង Target</div>
      </Panel>
    </div>
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 7.4" title="Creating Instruction Data Loaders"
    sub="Dataset + collate function → batches on the device" edition="Chapter 7 · Stage 1"
    chips={['partial', 'batch_size=8', 'drop_last']} />,
  device: Device,
  partial: Partial,
  loaders: Loaders,
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l05')} en="How Many Training Batches per Epoch?" kh="935 ឧទាហរណ៍ · Batch Size 8 · drop_last" />
    <Quiz f={f} snapScale={0.05} prompt="935 ÷ 8 → ?" options={['116 batches', '117 batches']}
      correct={0} showAt={at('l05')} thinkId="h01" selectId="h02" revealAt={at('l06')} />
    <ThinkRing f={f} id="h01" x={465} y={800} />
  </>,
  answer: Answer,
  shapes: Shapes,
  check: Check,
  source: ({f}: {f: number}) => <>
    <Heading f={f} start={at('h03')} en="The Author’s Preconfigured Collate Function" kh="functools.partial · Chapter 7 notebook" />
    <div style={{position: 'absolute', top: 450, left: 64, right: 64, opacity: ramp(f, at('h03'), at('h03')+12)}}>
      <Img src={staticFile('images/lesson-7-4-creating-instruction-data-loaders/author-collate-partial.png')} style={{width: '100%', height: 350, objectFit: 'cover', objectPosition: 'left center'}} />
      <div style={{fontFamily: FONT, fontSize: 24, color: theme.dim, marginTop: 20}}>github.com/rasbt/LLMs-from-scratch · ch07.ipynb</div>
    </div>
  </>,
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l09')} en="Loaders Ready" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l09')} rows={[
      {en: 'partial pre-fills device + max length', kh: 'customized_collate_fn', c: theme.a1},
      {en: 'Batch size 8 · train shuffles + drop_last', kh: '116 batches / epoch', c: theme.a2},
      {en: 'Next · Load a pretrained LLM', kh: 'មេរៀន 7.5', c: theme.a3},
    ]} />
  </>,
};
export const Lesson74CreatingInstructionDataLoaders: React.FC = () =>
  <>
  <K.Shell live={false} music={false} topLabel="LESSON 7.4 · INSTRUCTION DATA LOADERS" scenes={scenes} hues={{answer: '#2f4a42'}} />
  <SfxTrack cues={sound.cues as SfxCue[]} />
  <MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} />
  </>;
