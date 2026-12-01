import React from 'react';
import {FONT, Theme, makeKit, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson68UsingTheSpamClassifier';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#1d3641', bg1: '#346468', ink: '#fff8eb', dim: '#d9edf3', a1: '#ffcc8d',
  a2: '#adefcd', a3: '#ffa8a1', gold: '#ffcc8d', coral: '#ffa8a1',
  panel: '#25434f', line: '#7596a4', motif: 'paper',
};
const K = makeKit(timeline as never, theme, 'lesson-6-8-using-the-spam-classifier');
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
            background: '#3e6366', fontFamily: FONT, fontSize: 32, fontWeight: 800,
            borderLeft: '8px solid ' + (i % 2 ? theme.a2 : theme.a1), opacity: reveal,
            transform: 'translateX(' + (1 - reveal) * 30 + 'px)'}}>{row}</div>;
        })}
      </Panel></div>
    </>;
  };

const Inbox = ({f}: {f: number}) => {
  const start = at('l06');
  return <>
    <Heading f={f} start={start} en="Classify Two New Messages" kh="លទ្ធផលក្នុង Notebook" color={theme.a1} />
    <div style={panelStyle}><Panel glow={theme.a2}>
      <div style={{fontFamily: FONT, fontSize: 26, color: theme.dim}}>Notebook outputs · messages paraphrased</div>
      {[
        ['Prize claim · “You won a cash award.”', 'Spam', theme.a3],
        ['Dinner check-in · “Are we still on tonight?”', 'Not Spam', theme.a2],
      ].map(([message, label, color], i) => {
        const show = ramp(f, start + 8 + 28 * i, start + 24 + 28 * i);
        const stamp = ramp(f, start + 36 + 35 * i, start + 53 + 35 * i);
        return <div key={message} style={{margin: '20px 0', padding: '15px 18px', borderRadius: 14,
          background: '#34585d', fontFamily: FONT, fontSize: 30, fontWeight: 800, opacity: show}}>
          {message}
          <div style={{marginTop: 12, color, opacity: stamp, transform: 'scale('+(0.8 + stamp * 0.2)+')',
            transformOrigin: 'left center'}}>{label}</div>
        </div>;
      })}
    </Panel></div>
  </>;
};
const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 6.8" title="Using the Spam Classifier"
    sub="What happens when a new message arrives?" edition="From Inbox to Class Label" />,
  prep: board('l02', 'Prepare the Message Like Training', 'ប្រើ Tokenizer និងប្រវែងដដែល', [
    'GPT-2 Tokenizer → Token IDs', 'Use training length · 120 ≤ 1,024 context tokens',
    'Longer → truncate · Shorter → right-pad with 50,256',
  ]),
  infer: board('l03', 'Run One Message Through the Model', 'យក Logits ពីទីតាំងចុងក្រោយ', [
    'Batch size 1 · input shape 1 × 120', 'Same Device · Evaluation Mode · no Gradients',
    'Last-position logits · shape 1 × 2',
  ]),
  label: board('l04', 'Map the Winning Class to a Label', 'Argmax ជ្រើសពិន្ទុខ្ពស់បំផុត', [
    'Argmax across the two class logits', 'Class 1 → Spam', 'Class 0 → Not Spam',
  ]),
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l05')} en="How Does It Label the Prize Message?" kh="សាកទាយមុនមើលចម្លើយ" color={theme.a1} />
    <Quiz f={f} snapScale={0.025} prompt="“You won a cash award.”" options={['Spam', 'Not Spam']}
      correct={0} showAt={at('l05')} thinkId="h01" selectId="h02" revealAt={at('l06')} />
    <ThinkRing f={f} id="h01" x={465} y={810} />
  </>,
  answer: Inbox,
  save: board('l07', 'Save and Reload the Classifier', 'ប្រើ Model ដែលមានរចនាសម្ព័ន្ធដូចគ្នា', [
    'Save the Classifier State Dict', 'Restore into matching GPT-2 + classification head',
    'Map to the target Device · reuse input preprocessing',
  ]),
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l08')} en="From Inbox to Class Label" kh="សង្ខេបមេរៀន" color={theme.a1} />
    <Checklist f={f} start={at('l08')} rows={[
      {en: 'Prepare the message like training', kh: 'Tokenize និង Pad', c: theme.a1},
      {en: 'Use the last logits and Argmax', kh: 'ជ្រើស Class', c: theme.a2},
      {en: 'Next · Instruction Fine-Tuning', kh: 'ជំពូក 7', c: theme.a3},
    ]} />
  </>,
};
export const Lesson68UsingTheSpamClassifier: React.FC = () => <K.Shell live={false} topLabel="LESSON 6.8 · USING THE SPAM CLASSIFIER" scenes={scenes} hues={{}} />;
