import React from 'react';
import {FONT, Theme, makeKit, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson67SupervisedClassificationFineTuning';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#352b24', bg1: '#664d36', ink: '#fff8eb', dim: '#d9edf3', a1: '#ffc682',
  a2: '#a9e7c0', a3: '#ffa8a1', gold: '#ffc682', coral: '#ffa8a1',
  panel: '#25434f', line: '#7596a4', motif: 'paper',
};
const K = makeKit(timeline as never, theme, 'lesson-6-7-supervised-classification-fine-tuning');
const {at, Panel, Heading, Quiz, ThinkRing, Checklist, Title} = K;
const panelStyle: React.CSSProperties = {position: 'absolute', top: 430, left: 64, right: 64};

const board = (cue: string, title: string, hint: string, rows: string[]) =>
  function Board({f}: {f: number}) {
    const start = at(cue);
    return <>
      <Heading f={f} start={start} en={title} kh={hint} color={theme.a1} />
      <div style={panelStyle}><Panel glow={theme.a2}>
        {rows.map((row, i) => {
          const reveal = ramp(f, start + 10 + i * 26, start + 28 + i * 26);
          return <div key={row} style={{padding: '16px 20px', margin: '14px 0', borderRadius: 12,
            background: '#664d36', fontFamily: FONT, fontSize: 32, fontWeight: 800,
            borderLeft: '8px solid ' + (i % 2 ? theme.a2 : theme.a1), opacity: reveal,
            transform: 'translateX(' + (1 - reveal) * 30 + 'px)'}}>{row}</div>;
        })}
      </Panel></div>
    </>;
  };

const LossChart = ({f}: {f: number}) => {
  const start = at('l08');
  const points = [[0, 2.153, 2.392], [300, 0.333, 0.320], [600, 0.083, 0.074]];
  const x = (step: number) => 66 + step * 1.23;
  const y = (loss: number) => 315 - 105 * loss;
  return <>
    <Heading f={f} start={start} en="Watch Train and Validation Loss" kh="លទ្ធផលដែលវាស់ក្នុង Notebook" color={theme.a1} />
    <div style={panelStyle}><Panel glow={theme.a2}>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800}}>
        Sampled loss · <span style={{color: theme.a1}}>Train</span> / <span style={{color: theme.a2}}>Validation</span>
      </div>
      <svg width="900" height="385" viewBox="0 0 900 385">
        <defs><clipPath id="progress"><rect x="55" y="37" width={25 + 738 * ramp(f, start + 16, start + 100)} height="300" /></clipPath></defs>
        {[0, 1, 2].map((v) => <g key={v}>
          <line x1="65" x2="806" y1={y(v)} y2={y(v)} stroke={theme.line} strokeWidth="2" />
          <text x="48" y={y(v)+8} textAnchor="end" fill={theme.ink} fontSize="24">{v}</text>
        </g>)}
        <g clipPath="url(#progress)">{[1,2].map((col) => <g key={col}>
          <polyline points={points.map((p) => x(p[0])+','+y(p[col])).join(' ')} fill="none" stroke={col === 1 ? theme.a1 : theme.a2} strokeWidth="5" />
          {points.map((p) => <circle key={p[0]} cx={x(p[0])} cy={y(p[col])} r="6" fill={col === 1 ? theme.a1 : theme.a2} />)}
        </g>)}</g>
        {points.map((p) => <text key={p[0]} x={x(p[0])} y="353" textAnchor="middle" fill={theme.ink} fontSize="24">{p[0]}</text>)}
        <text x="445" y="381" textAnchor="middle" fill={theme.dim} fontSize="25">Global step</text>
      </svg>
      <div style={{fontFamily: FONT, fontSize: 26, opacity: ramp(f, start+104, start+130)}}>Step 600 · 0.083 training / 0.074 validation</div>
      <div style={{fontFamily: FONT, fontSize: 24, color: theme.a2, opacity: ramp(f, start+122, start+146)}}>
        Sampled validation accuracy · 72.5% → 97.5%
      </div>
    </Panel></div>
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 6.7" title="Supervised Classification Fine-Tuning" sub="From Labeled Batches to Test Accuracy" edition="Full-Section Lesson" />,
  loss: board('l02', "Score Each Labeled Message", '', ["Labeled message batch → model","Last-position logits + true labels","Cross-Entropy Loss"]),
  update: board('l03', "Update the Trainable Layers", '', ["Backward pass → Gradients","AdamW step → update trainable parameters","Frozen layers stay fixed"]),
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l04')} en="What Comes First in a New Batch?" kh="សាកទាយមុនមើលចម្លើយ" color={theme.a1} />
    <Quiz f={f} snapScale={0.025} prompt={"Which action starts each training batch?"} options={["Clear old Gradients","Measure validation Accuracy"]} correct={0}
      showAt={at('l04')} thinkId="h01" selectId="h02" revealAt={at('l05')} />
    <ThinkRing f={f} id="h01" x={465} y={810} />
  </>,
  answer: board('l05', "Run the Four Training Steps", '', ["1 · Clear Gradients","2 · Forward pass → Loss","3 · Backward pass","4 · AdamW update"]),
  count: board('l06', "Count Examples Across Epochs", '', ["130 batches × 8 messages = 1,040 per epoch","1,040 × 5 epochs = 5,200 examples seen","130 × 5 = 650 updates"]),
  eval: board('l07', "Measure During Training", '', ["AdamW · learning rate 0.00005 · weight decay 0.1","Loss every 50 steps · Accuracy after each epoch","Up to 5 batches per split during training"]),
  trend: LossChart,
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l09')} en="Check the Full Loaders" kh="សង្ខេបមេរៀន" color={theme.a1} />
    <Checklist f={f} start={at('l09')} rows={["Full loaders · notebook run","Training 97.21% · Validation 97.32%","Test 95.67% · held-out messages"].map((en) => ({en, kh: ''}))} />
  </>,
};
export const Lesson67SupervisedClassificationFineTuning: React.FC = () => <K.Shell live={false} topLabel="LESSON 6.7 · SUPERVISED CLASSIFICATION FINE-TUNING" scenes={scenes} hues={{}} />;
