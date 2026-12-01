import React from 'react';
import {FONT, Theme, makeKit, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson51EvaluatingGenerativeTextModels';
export const durationInFrames = timeline.durationInFrames;

const theme: Theme = {
  bg0: '#101d33', bg1: '#233d59', ink: '#fff7e3', dim: '#d6deea',
  a1: '#ffc66c', a2: '#a2e7df', a3: '#ffc4ae', gold: '#ffe39c',
  coral: '#ffc4ae', panel: '#182943', line: '#66809e', motif: 'paper',
};
const K = makeKit(timeline as never, theme, 'lesson-5-1-evaluating-generative-text-models');
const {at, Panel, Heading, Quiz, ThinkRing, Title, Checklist} = K;

const scoreRows = ['Model A  ·  50%  /  50%', 'Model B  ·  25%  /  25%'];

const SplitScene = ({f}: {f: number}) => {
  const start = at('l13');
  const reveal = ramp(f, start + 18, start + 52);
  return <>
    <Heading f={f} start={start} en="Split The Verdict in Order"
      kh="ទុក Validation ដោយឡែកពី Training" color={theme.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={theme.a2}>
        <div style={{fontSize: 34, fontWeight: 800, marginBottom: 32}}>The Verdict · character order</div>
        <div style={{display: 'flex', gap: 12 * reveal, height: 105}}>
          <div style={{width: '90%', background: theme.a1, borderRadius: 14}} />
          <div style={{width: '10%', background: theme.a2, borderRadius: 14}} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', gap: 20, marginTop: 28, opacity: reveal}}>
          <div style={{fontSize: 32, color: theme.a1}}>First 90% · Training</div>
          <div style={{fontSize: 32, color: theme.a2}}>Last 10% · Validation</div>
        </div>
      </Panel>
    </div>
  </>;
};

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
              backgroundColor: '#263e5b', borderLeft: '8px solid ' + (i === 0 ? theme.a1 : theme.a2),
              opacity: progress, transform: 'translateX(' + (1 - progress) * 34 + 'px)'}}>
              {row}
            </div>;
          })}
        </Panel>
      </div>
    </>;
  };

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 5.1"
    title="Evaluating Generative Text Models" sub="How do we score a next-token prediction?"
    edition="The Next-Token Scorecard" />,
  sample: board('l02', 'Read a Generated Sample', 'មើលលទ្ធផលជាមុន', ['Prompt → GPT → continuation', 'One sample gives a qualitative check', 'Next: score predictions across tokens']),
  setup: board('l03', 'Set the Context Length', 'ការសាកល្បងលើកុំព្យូទ័រផ្ទាល់ខ្លួន', ['GPT-2 reference · 1,024 tokens', 'Book experiment · 256 tokens', 'Starting weights · randomly initialized']),
  tokens: board('l04', 'Convert Text and Token IDs', 'បម្លែងអត្ថបទទៅជា Token IDs និងត្រឡប់វិញ', ['Text → Token IDs', 'GPT → additional Token IDs', 'Token IDs → generated text']),
  shift: board('l05', 'Align the Next-Token Targets', 'Target នៅមួយទីតាំងបន្ទាប់ពី Input', ['Text · I  /  like  /  tea', 'Input · I  /  like', 'Target · like  /  tea', 'Illustrative token sequence']),
  probs: board('l06', 'Find Each Target Probability', 'យកតែ Probability របស់ Target Token', ['Logits for the whole Vocabulary', 'Softmax → probabilities', 'After I → score like', 'After like → score tea']),
  question: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l07')} en="Which Model Has Lower Loss?" kh="ឧទាហរណ៍បង្ហាញ" color={theme.a1} />
    <Quiz f={f} prompt="Target probabilities" options={scoreRows} correct={0}
      showAt={at('l07')} thinkId="h01" selectId="h02" revealAt={at('l08')} />
    <ThinkRing f={f} id="h01" x={490} y={810} />
  </>,
  answer: board('l08', 'Model A Has Lower Loss', 'Probability ខ្ពស់ជាងសម្រាប់ Target ទាំងពីរ', scoreRows),
  loss: board('l09', 'Compute Cross-Entropy Loss', 'គណនាពិន្ទុពិន័យសម្រាប់ Target នីមួយៗ', ['1 · Select each target probability', '2 · Take its negative natural logarithm', '3 · Average across target positions']),
  calc: board('l10', 'Compare the Two Losses', 'ឧទាហរណ៍បង្ហាញ', ['Model A · mean(−ln 0.5, −ln 0.5) ≈ 0.69', 'Model B · mean(−ln 0.25, −ln 0.25) ≈ 1.39']),
  ppl: board('l11', 'Interpret Perplexity', 'ប្រើ Loss មុនពេលបង្គត់', ['Perplexity = exp(Cross-Entropy Loss)', 'Model A · exp(ln 2) = 2', 'Model B · exp(ln 4) = 4', 'Equivalent number of equally likely choices']),
  batch: board('l12', 'Score All Positions in a Batch', 'ផ្គូផ្គង Logits ជាមួយ Target ID', ['Logits · batch × positions × vocabulary', 'Flatten → one row per token position', 'Target IDs → one ID per row', 'PyTorch cross-entropy takes raw logits']),
  split: SplitScene,
  loader: board('l14', 'Build Two Data Loaders', 'បង្កើត Input និង Target រួចប្រមូលជា Batch', ['Window and stride · 256 tokens', 'Batch size · 2 windows', 'Training · shuffle, drop incomplete batch', 'Validation · ordered, keep incomplete batch']),
  eval: board('l15', 'Measure Loss Across Batches', 'វាស់ Loss ដោយមិនប្ដូរ Weights', ['1 · Evaluation mode disables Dropout', '2 · Cross-entropy for each batch', '3 · Mean of the batch losses', 'Gradients disabled during measurement']),
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l16')} en="Read Training and Validation Loss" kh="សង្ខេបមេរៀន" color={theme.a1} />
    <Checklist f={f} start={at('l16')} rows={[
      {en: 'Training Loss · data used to learn', kh: 'ទិន្នន័យសម្រាប់រៀន', c: theme.a1},
      {en: 'Validation Loss · held-out data', kh: 'ទិន្នន័យដែលទុកដោយឡែក', c: theme.a2},
      {en: 'Next · Training an LLM', kh: 'មេរៀន 5.2', c: theme.a3},
    ]} />
  </>,
};

export const Lesson51EvaluatingGenerativeTextModels: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 5.1 · EVALUATING GENERATIVE TEXT MODELS" scenes={scenes} hues={{}} />;
