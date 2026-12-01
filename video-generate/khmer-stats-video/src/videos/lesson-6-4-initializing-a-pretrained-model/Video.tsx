import React from 'react';
import {FONT, Theme, makeKit, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson64InitializingAPretrainedModel';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#162d3b', bg1: '#375261', ink: '#fff8eb', dim: '#d9edf3', a1: '#f6d37f',
  a2: '#9de5ff', a3: '#ffa8a1', gold: '#f6d37f', coral: '#ffa8a1',
  panel: '#25434f', line: '#7596a4', motif: 'paper',
};
const K = makeKit(timeline as never, theme, 'lesson-6-4-initializing-a-pretrained-model');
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
            background: '#365462', fontFamily: FONT, fontSize: 32, fontWeight: 800,
            borderLeft: '8px solid ' + (i % 2 ? theme.a2 : theme.a1), opacity: reveal,
            transform: 'translateX(' + (1 - reveal) * 30 + 'px)'}}>{row}</div>;
        })}
      </Panel></div>
    </>;
  };

const ContextRuler = ({f}: {f: number}) => {
  const start = at('l03');
  const reveal = ramp(f, start + 16, start + 58);
  return <>
    <Heading f={f} start={start} en="Check the Input Fits the Context" kh="ប្រវែង Input មិនលើស Context Length" color={theme.a1} />
    <div style={panelStyle}><Panel glow={theme.a2}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 33, fontWeight: 800}}>
        <span>0</span><span>1,024 tokens</span>
      </div>
      <div style={{margin: '22px 0', height: 62, borderRadius: 14, background: '#3b6370'}}>
        <div style={{width: (120 / 1024) * 100 * reveal + '%', height: '100%', borderRadius: 14, background: theme.a1}} />
      </div>
      <div style={{fontFamily: FONT, fontSize: 32, color: theme.a1, opacity: reveal}}>Training input · 120 tokens</div>
      <div style={{fontFamily: FONT, fontSize: 28, marginTop: 20, opacity: reveal}}>120 ≤ 1,024 · the input fits</div>
    </Panel></div>
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 6.4" title="Initializing a Model with Pretrained Weights"
    sub="A fluent continuation and a yes/no request" edition="Two Checks for Base GPT-2" />,
  config: board('l02', 'Match the GPT-2 Small Checkpoint', 'ប្រើ Configuration ដូច Checkpoint', [
    'GPT-2 Small · 124M model label', 'Vocabulary 50,257 · Context 1,024',
    'Width 768 · 12 layers · 12 heads', 'QKV Bias on · Dropout Rate 0',
  ]),
  length: ContextRuler,
  load: board('l04', 'Load Weights and Test Continuation', 'សាក Generation ក្នុង Evaluation Mode', [
    'Matching GPT-2 model → load pretrained weights', 'Switch to Evaluation Mode',
    'Notebook prompt · “Every effort moves you”', 'Observed start · “forward.”',
  ]),
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l05')} en="Will Base GPT-2 Follow the Format?" kh="ឆ្លើយតែ Yes ឬ No" color={theme.a1} />
    <Quiz f={f} snapScale={0.025} prompt="Is this prize message spam?"
      options={['Answer only Yes or No', 'Continue or repeat prompt text']} correct={1}
      showAt={at('l05')} thinkId="h01" selectId="h02" revealAt={at('l06')} />
    <ThinkRing f={f} id="h01" x={465} y={810} />
  </>,
  answer: board('l06', 'The Model Repeats the Question', 'លទ្ធផលមួយក្នុង Notebook', [
    'Requested format · one Yes or No',
    'Observed continuation · repeats the spam question',
    'Fluent continuation does not establish instruction-following',
  ]),
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l07')} en="The Starting Point for Classification" kh="សង្ខេបមេរៀន" color={theme.a1} />
    <Checklist f={f} start={at('l07')} rows={[
      {en: 'Match the configuration and load weights', kh: 'ផ្គូផ្គង Configuration', c: theme.a1},
      {en: 'Check input length and generation', kh: 'ពិនិត្យ Context Length និង Generation', c: theme.a2},
      {en: 'Next · change the Output Layer', kh: 'មេរៀន 6.5', c: theme.a3},
    ]} />
  </>,
};
export const Lesson64InitializingAPretrainedModel: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 6.4 · INITIALIZING A PRETRAINED MODEL" scenes={scenes} hues={{}} />;
