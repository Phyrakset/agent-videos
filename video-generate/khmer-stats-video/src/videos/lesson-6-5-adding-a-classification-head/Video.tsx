import React from 'react';
import {FONT, Theme, makeKit, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson65AddingAClassificationHead';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#34213d', bg1: '#623e62', ink: '#fff8eb', dim: '#d9edf3', a1: '#f6d37f',
  a2: '#9de5ff', a3: '#ffa8a1', gold: '#f6d37f', coral: '#ffa8a1',
  panel: '#422945', line: '#7596a4', motif: 'paper',
};
const K = makeKit(timeline as never, theme, 'lesson-6-5-adding-a-classification-head');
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
            background: '#543759', fontFamily: FONT, fontSize: 32, fontWeight: 800,
            borderLeft: '8px solid ' + (i % 2 ? theme.a2 : theme.a1), opacity: reveal,
            transform: 'translateX(' + (1 - reveal) * 30 + 'px)'}}>{row}</div>;
        })}
      </Panel></div>
    </>;
  };

const OutputRows = ({f, answer}: {f: number; answer: boolean}) => {
  const start = at(answer ? 'l07' : 'l05');
  return <>
    <Heading f={f} start={start} en={answer ? "Use the Last Token's Two Logits" : "Four Positions, Two Class Logits Each"}
      kh={answer ? 'ជួរចុងក្រោយអាចមើល Token ទាំងអស់' : 'Output Shape · 1 × 4 × 2'} color={theme.a1} />
    <div style={panelStyle}><Panel glow={theme.a2}>
      {['Do', 'you', 'have', 'time'].map((token, i) => {
        const shown = ramp(f, start + 10 + 14 * i, start + 24 + 14 * i);
        const focus = answer && f >= start + 52;
        return <div key={token} style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
          gap: 14, margin: '12px 0', fontFamily: FONT, fontSize: 30, fontWeight: 800,
          opacity: shown * (focus && i !== 3 ? 0.35 : 1)}}>
          {[token, 'Not Spam', 'Spam'].map((label) => <span key={label}
            style={{background: focus && i === 3 ? theme.a1 : '#543759',
              color: focus && i === 3 ? theme.bg0 : theme.ink, padding: '13px 16px', borderRadius: 10}}>{label}</span>)}
        </div>;
      })}
      <div style={{fontFamily: FONT, fontSize: 26, opacity: ramp(f, start + 64, start + 85)}}>
        {answer ? 'Final row can attend to all four input positions · shape 1 × 2' : 'Notebook input · one message, four tokens'}
      </div>
    </Panel></div>
  </>;
};
const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 6.5" title="Adding a Classification Head"
    sub="How does GPT switch from vocabulary scores to two classes?" edition="One Message, Two Logits" />,
  freeze: board('l02', 'Freeze the Pretrained Weights', 'ទុក Weights ចាស់ជាមុន', [
    'Start from the pretrained GPT-2 model', 'Freeze all existing parameters', 'Then choose which parts to train',
  ]),
  head: board('l03', 'Replace the Vocabulary Head', 'ប្ដូរ Output ពី Token ទៅ Class', [
    'Old head · 768 features → 50,257 vocabulary logits',
    'New Linear head · 768 features → 2 class logits', 'Class 0 · Not Spam   /   Class 1 · Spam',
  ]),
  train: board('l04', 'Choose Which Layers Can Learn', 'កំណត់ផ្នែកដែលអាចកែ Weights', [
    'New head · trainable · seed 123', 'Last Transformer Block · unfreeze',
    'Final LayerNorm · unfreeze', 'All other pretrained parameters stay frozen',
  ]),
  shape: ({f}: {f: number}) => <OutputRows f={f} answer={false} />,
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l06')} en="Which Row Can Use the Whole Message?" kh="សាកទាយពី Causal Attention" color={theme.a1} />
    <Quiz f={f} snapScale={0.025} prompt="One message, four token positions." options={['First row', 'Last row']}
      correct={1} showAt={at('l06')} thinkId="h01" selectId="h02" revealAt={at('l07')} />
    <ThinkRing f={f} id="h01" x={465} y={810} />
  </>,
  answer: ({f}: {f: number}) => <OutputRows f={f} answer />,
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l08')} en="Score the Message from Its Last Row" kh="សង្ខេបមេរៀន" color={theme.a1} />
    <Checklist f={f} start={at('l08')} rows={[
      {en: 'Replace vocabulary scores with two classes', kh: 'Not Spam / Spam', c: theme.a1},
      {en: 'Select the last position’s two logits', kh: 'ប្រើជួរចុងក្រោយ', c: theme.a2},
      {en: 'Next · Classification Loss and Accuracy', kh: 'មេរៀន 6.6', c: theme.a3},
    ]} />
  </>,
};
export const Lesson65AddingAClassificationHead: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 6.5 · ADDING A CLASSIFICATION HEAD" scenes={scenes} hues={{}} />;
