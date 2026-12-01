import React from 'react';
import {FONT, Theme, makeKit, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson54SavingAndLoadingModelWeights';
export const durationInFrames = timeline.durationInFrames;

const theme: Theme = {
  bg0: '#362519', bg1: '#664732', ink: '#fff6e9', dim: '#efdecd',
  a1: '#ffc080', a2: '#a8e3c3', a3: '#ecbbd5', gold: '#ffc080', coral: '#ecbbd5',
  panel: '#362519', line: '#947e7c', motif: 'paper',
};
const K = makeKit(timeline as never, theme, 'lesson-5-4-saving-and-loading-model-weights');
const {at, Panel, Heading, Quiz, ThinkRing, Checklist, Title} = K;

const cards = (cue: string, title: string, rows: string[], diagram = false) =>
  function Cards({f}: {f: number}) {
    const start = at(cue);
    const reveal = ramp(f, start + 10, start + 45);
    return <>
      <Heading f={f} start={start} en={title} kh="" color={theme.a1} />
      <div style={{position: 'absolute', top: 420, left: 64, right: 64}}>
        <Panel glow={theme.a2}>
          {diagram && (<div style={{display: 'flex', gap: 18, marginBottom: 20}}>
          {['Model state', 'Optimizer state'].map((label, i) =>
            <div key={label} style={{flex: 1, textAlign: 'center', padding: '18px 8px', borderRadius: 14,
              border: '3px solid ' + (i ? theme.a2 : theme.a1), color: i ? theme.a2 : theme.a1,
              fontFamily: FONT, fontSize: 32, fontWeight: 800,
              transform: 'translateY(' + (1 - reveal) * (i ? 30 : -30) + 'px)', opacity: reveal}}>{label}</div>)}
        </div>)}
          {rows.map((row, index) => {
            const progress = ramp(f, start + 10 + index * 22, start + 25 + index * 22);
            return <div key={row} style={{margin: '14px 0', padding: '15px 19px', borderRadius: 12,
              color: theme.ink, fontFamily: FONT, fontSize: 31, fontWeight: 750, background: theme.bg1,
              borderLeft: '7px solid ' + (index ? theme.a2 : theme.a1),
              opacity: progress, transform: 'translateX(' + (1 - progress) * 34 + 'px)'}}>{row}</div>;
          })}
        </Panel>
      </div>
    </>;
  };

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 5.4" title="Saving and Loading Model Weights"
    sub="Which state do we need to keep?" edition="Full-Section Lesson" />,
  state: cards('l02', "Save the Model State Dict", ["Trained GPT → Model State Dict","Named parameter tensors and persistent buffers","Save the state to a file"]),
  load: cards('l03', "Restore for Inference", ["Recreate the matching GPT configuration","Load the Model State Dict","Map tensors to the device · switch to Evaluation Mode"]),
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l04')} en="Choose the Resume Checkpoint" kh="សាកទាយមុនមើលចម្លើយ" color={theme.a1} />
    <Quiz f={f} snapScale={0.025} prompt={"What must a resume checkpoint carry?"} promptH={120}
      options={["Model state only","Model and optimizer state"]} correct={1}
      showAt={at('l04')} thinkId="h01" selectId="h02" revealAt={at('l05')} />
    <ThinkRing f={f} id="h01" x={465} y={840} />
  </>,
  answer: cards('l05', "Save the Model and Optimizer", ["Checkpoint = Model State + Optimizer State","Model State → learned weights","Optimizer State → running statistics and step counters"], true),
  resume: cards('l06', "Restore for Continued Training", ["Restore the Model State Dict","Create AdamW for that model","Restore the Optimizer State Dict · enter Training Mode"]),
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l07')} en="Choose What to Keep" kh="សង្ខេបមេរៀន" color={theme.a1} />
    <Checklist f={f} start={at('l07')} rows={["Inference · Model State","Continue training · Model and Optimizer State","Next · Load OpenAI pretrained weights"].map((en) => ({en, kh: ''}))} />
  </>,
};

export const Lesson54SavingAndLoadingModelWeights: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 5.4 · SAVING AND LOADING MODEL WEIGHTS" scenes={scenes} hues={{}} />;
