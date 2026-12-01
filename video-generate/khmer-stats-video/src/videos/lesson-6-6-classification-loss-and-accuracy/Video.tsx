import React from 'react';
import {FONT, Theme, makeKit, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson66ClassificationLossAccuracy';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#162d39', bg1: '#345760', ink: '#fff8eb', dim: '#d9edf3', a1: '#fed594',
  a2: '#9ee8dc', a3: '#ffa8a1', gold: '#fed594', coral: '#ffa8a1',
  panel: '#25434f', line: '#7596a4', motif: 'paper',
};
const K = makeKit(timeline as never, theme, 'lesson-6-6-classification-loss-and-accuracy');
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
            background: '#345760', fontFamily: FONT, fontSize: 32, fontWeight: 800,
            borderLeft: '8px solid ' + (i % 2 ? theme.a2 : theme.a1), opacity: reveal,
            transform: 'translateX(' + (1 - reveal) * 30 + 'px)'}}>{row}</div>;
        })}
      </Panel></div>
    </>;
  };

const Scoreboard = ({f}: {f: number}) => {
  const start = at('l05');
  const predictions = [0, 1, 1, 0];
  const labels = [0, 1, 0, 0];
  const shown = Math.min(4, Math.max(0, Math.floor((f - start - 12) / 17) + 1));
  const correct = predictions.slice(0, shown).filter((value, i) => value === labels[i]).length;
  return <>
    <Heading f={f} start={start} en="Count the Correct Predictions" kh="ឧទាហរណ៍បង្ហាញ" color={theme.a1} />
    <div style={panelStyle}><Panel glow={theme.a2}>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, marginBottom: 16}}>Predicted label → true label</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12}}>
        {predictions.map((value, i) => <div key={i} style={{padding: '20px 10px', textAlign: 'center',
          fontFamily: FONT, fontSize: 33, fontWeight: 800, borderRadius: 12, opacity: i < shown ? 1 : 0,
          background: i === 2 ? theme.a3 : theme.a2, color: theme.bg0}}>
          {value} → {labels[i]}<br />{value === labels[i] ? '✓' : '✗'}
        </div>)}
      </div>
      <div style={{fontFamily: FONT, fontSize: 45, fontWeight: 900, color: theme.a1, marginTop: 28}}>
        {correct} correct / 4 {shown === 4 && '= 75%'}
      </div>
    </Panel></div>
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 6.6" title="Classification Loss and Accuracy" sub="One Prediction, Two Measurements" edition="Full-Section Lesson" />,
  last: board('l02', "Select the Last Position", '', ["Select last-position logits","One pair of class scores per message"]),
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l03')} en="Which Label Does Argmax Choose?" kh="សាកទាយមុនមើលចម្លើយ" color={theme.a1} />
    <Quiz f={f} snapScale={0.025} prompt={"Which class has the larger logit?"} options={["Class 0 · Not Spam · −3.5983","Class 1 · Spam · 3.9902"]} correct={1}
      showAt={at('l03')} thinkId="h01" selectId="h02" revealAt={at('l04')} />
    <ThinkRing f={f} id="h01" x={465} y={810} />
  </>,
  predict: board('l04', "The Larger Logit Wins", '', ["Notebook logits · −3.5983 / 3.9902","Argmax → Class 1","Softmax preserves the winning class"]),
  accuracy: Scoreboard,
  loss: board('l06', "Loss Responds Before Accuracy Changes", '', ["Illustrative · example 3, true class 0","Wrong-class logit nudges from 0.30 to 0.25","Still wrong · Accuracy stays 75%","Example loss falls from 0.9741 to 0.9432"]),
  batch: board('l07', "Compute Cross-Entropy from Raw Logits", '', ["Raw last-position logits + true labels","Cross-Entropy computes the training loss","Mean of the measured batch losses"]),
  baseline: board('l08', "Read the Initial Metrics", '', ["Notebook baseline · Training / Validation / Test","Accuracy · 46.25% / 45.00% / 48.75%","Loss · 2.453 / 2.583 / 2.322","Sampled batches · accuracy 10, loss 5"]),
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l09')} en="Evaluate, Then Train" kh="សង្ខេបមេរៀន" color={theme.a1} />
    <Checklist f={f} start={at('l09')} rows={["Evaluation Mode · disable gradient tracking","Accuracy reports correct predictions","Cross-Entropy supplies the training signal"].map((en) => ({en, kh: ''}))} />
  </>,
};
export const Lesson66ClassificationLossAccuracy: React.FC = () => <K.Shell live={false} topLabel="LESSON 6.6 · CLASSIFICATION LOSS AND ACCURACY" scenes={scenes} hues={{}} />;
