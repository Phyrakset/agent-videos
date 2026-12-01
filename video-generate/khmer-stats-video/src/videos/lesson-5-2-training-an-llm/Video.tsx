import React from 'react';
import {FONT, Theme, makeKit, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson52TrainingAnLLM';
export const durationInFrames = timeline.durationInFrames;

const theme: Theme = {
  bg0: '#172019', bg1: '#324734', ink: '#fcf3dc', dim: '#e1e7cf',
  a1: '#e8d377', a2: '#9be5b4', a3: '#ffa796', gold: '#f6df8a',
  coral: '#ffa796', panel: '#253a2d', line: '#637c5f', motif: 'paper',
};
const K = makeKit(timeline as never, theme, 'lesson-5-2-training-an-llm');
const {at, Panel, Heading, Quiz, ThinkRing, Checklist, Title} = K;
const options = ['Overfitting', 'Better on unseen text'];

const board = (id: string, title: string, hint: string, rows: string[]) =>
  function Board({f}: {f: number}) {
    const start = at(id);
    return <>
      <Heading f={f} start={start} en={title} kh={hint} color={theme.a1} />
      <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
        <Panel glow={theme.a2}>
          {rows.map((row, i) => {
            const progress = ramp(f, start + 8 + i * 22, start + 26 + i * 22);
            return <div key={row} style={{fontSize: 34, fontFamily: FONT, fontWeight: 750,
              padding: '18px 22px', margin: '14px 0', borderRadius: 14,
              backgroundColor: '#344a39', borderLeft: '8px solid ' + (i === 0 ? theme.a1 : theme.a2),
              opacity: progress, transform: 'translateX(' + (1 - progress) * 34 + 'px)'}}>
              {row}
            </div>;
          })}
        </Panel>
      </div>
    </>;
  };

const loss = [
  [0, 9.817, 9.924],
  [20, 5.524, 6.508],
  [40, 3.879, 6.130],
  [50, 2.960, 6.123],
  [65, 1.691, 6.186],
  [85, 0.569, 6.373],
];
const chartX = (step: number) => 65 + 760 * step / 85;
const chartY = (value: number) => 320 - 28 * value;

const LossChart = ({f}: {f: number}) => {
  const start = at('l10');
  const width = 760 * ramp(f, start + 10, start + 75);
  return <>
    <Heading f={f} start={start} en="Spot Overfitting in the Loss Curves"
      kh="Training Loss ចុះ តែ Validation Loss ឡើងវិញ" color={theme.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 400}}>
      <Panel glow={theme.a2}>
        <div style={{fontFamily: FONT, fontSize: 26}}>
          Selected notebook checkpoints · <span style={{color: theme.a2}}>Training</span>
          {' · '}<span style={{color: theme.a3}}>Validation</span>
        </div>
        <svg width="900" height="390" viewBox="0 0 900 390" style={{display: 'block'}}>
          <defs><clipPath id="loss-reveal"><rect x="54" y="28" width={width + 22} height="310" /></clipPath></defs>
          {[0, 2, 4, 6, 8, 10].map((v) => <g key={v}>
            <line x1="65" x2="825" y1={chartY(v)} y2={chartY(v)} stroke="#597160" strokeWidth="2" />
            <text x="47" y={chartY(v) + 8} fill={theme.ink} textAnchor="end" fontSize="24">{v}</text>
          </g>)}
          <g clipPath="url(#loss-reveal)">
            {[1, 2].map((column) => {
              const color = column === 1 ? theme.a2 : theme.a3;
              return <g key={column}>
                <polyline points={loss.map((row) => chartX(row[0]) + ',' + chartY(row[column])).join(' ')}
                  fill="none" stroke={color} strokeWidth="6" />
                {loss.map((row) => <circle key={row[0]} cx={chartX(row[0])} cy={chartY(row[column])} r="7" fill={color} />)}
              </g>;
            })}
          </g>
          {[0, 20, 40, 65, 85].map((v) => <text key={v} x={chartX(v)} y="353"
            fill={theme.ink} textAnchor="middle" fontSize="24">{v}</text>)}
          <text x="450" y="386" fill={theme.dim} textAnchor="middle" fontSize="24">Global step</text>
        </svg>
      </Panel>
    </div>
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 5.2" title="Training an LLM"
    sub="What happens when training loss falls?" edition="From One Batch to Overfitting" />,
  batch: board('l02', 'Start with a Training Batch', 'ផ្គូផ្គង Input ជាមួយ Target', ['Input → “I like”', 'Target → “like tea”', 'GPT predicts → Cross-Entropy scores', 'Illustrative token sequence']),
  loop: board('l03', 'Reset Gradients and Compute Loss', 'ចាប់ផ្ដើមពី Batch ថ្មី', ['1 · Clear old Gradients', '2 · Forward pass → Logits', '3 · Compare Logits with Target → Loss']),
  update: board('l04', 'Update Weights with AdamW', 'កែ Weights តាម Gradients', ['4 · Backpropagation → new Gradients', '5 · AdamW updates Weights', 'Decoupled Weight Decay']),
  epochs: board('l05', 'Repeat Across Batches and Epochs', 'រាប់ Input Tokens ដែលបានឃើញ', ['One update per Batch', 'One pass through the Training Loader = one Epoch', 'Tokens seen += number of Input Tokens']),
  settings: board('l06', 'Run the Book’s Small Experiment', 'ការកំណត់ក្នុងសៀវភៅ', ['10 Epochs', 'AdamW · Learning Rate 0.0004', 'Weight Decay · 0.1']),
  evaluate: board('l07', 'Pause Updates and Measure Loss', 'ប្ដូរទៅ Evaluation Mode', ['Every 5 global steps', 'Score up to 5 batches per loader', 'Disable Gradient Tracking', 'Return to Training Mode']),
  sample: board('l08', 'Compare Samples from the Same Prompt', 'ពិនិត្យលទ្ធផលនៅចុង Epoch', ['Same prompt · “Every effort moves you”', 'Generate up to 50 new tokens', 'Early · repeated punctuation', 'Later · more readable sentences']),
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l09')} en="What Do These Losses Signal?" kh="Training Loss ↓  ·  Validation Loss ↑" color={theme.a1} />
    <Quiz f={f} snapScale={0.025} prompt="Which diagnosis fits?" options={options} correct={0}
      showAt={at('l09')} thinkId="h01" selectId="h02" revealAt={at('l10')} />
    <ThinkRing f={f} id="h01" x={465} y={810} />
  </>,
  answer: LossChart,
  why: board('l11', 'Why the Small Run Overfits', 'Model ចងចាំអត្ថបទដែលបានហាត់', ['Tiny Training Dataset', 'Many passes through the same text', 'Some late passages match Training Data', 'Appendix D · warmup, cosine annealing, clipping', 'Later · load pretrained weights']),
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l12')} en="Train and Check Generalization" kh="សង្ខេបមេរៀន" color={theme.a1} />
    <Checklist f={f} start={at('l12')} rows={[
      {en: 'AdamW updates Weights per Batch', kh: 'កែ Weights រាល់ Batch', c: theme.a1},
      {en: 'Validation Loss checks held-out text', kh: 'វាស់លើអត្ថបទទុកដោយឡែក', c: theme.a2},
      {en: 'Next · Decoding Strategies', kh: 'មេរៀន 5.3', c: theme.a3},
    ]} />
  </>,
};

export const Lesson52TrainingAnLLM: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 5.2 · TRAINING AN LLM" scenes={scenes} hues={{}} />;
