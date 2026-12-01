import React from 'react';
import {FONT, Theme, makeKit, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson55LoadingOpenAIPretrainedWeights';
export const durationInFrames = timeline.durationInFrames;

const theme: Theme = {
  bg0: '#172337', bg1: '#243c58', ink: '#fff6e9', dim: '#efdecd',
  a1: '#ffd58a', a2: '#89dbeb', a3: '#f4a1b9', gold: '#ffd58a', coral: '#f4a1b9',
  panel: '#172337', line: '#947e7c', motif: 'grid',
};
const K = makeKit(timeline as never, theme, 'lesson-5-5-loading-openai-pretrained-weights');
const {at, Panel, Heading, Quiz, ThinkRing, Checklist, Title} = K;

const cards = (cue: string, title: string, rows: string[], diagram = false) =>
  function Cards({f}: {f: number}) {
    const start = at(cue);
    const reveal = ramp(f, start + 10, start + 45);
    return <>
      <Heading f={f} start={start} en={title} kh="" color={theme.a1} />
      <div style={{position: 'absolute', top: 420, left: 64, right: 64}}>
        <Panel glow={theme.a2}>
          {diagram && (<div style={{display: 'flex', gap: 6 + 25 * reveal, marginBottom: 20}}>
          {['Q', 'K', 'V'].map((label, i) =>
            <div key={label} style={{flex: 1, textAlign: 'center', padding: 14, borderRadius: 14,
              background: [theme.a1, theme.a2, theme.a3][i], color: theme.bg0, fontFamily: FONT, fontSize: 40,
              fontWeight: 900}}>{label}</div>)}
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
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 5.5" title="Loading OpenAI Pretrained GPT-2 Weights"
    sub="Fit a trained checkpoint into our GPT model" edition="Full-Section Lesson" />,
  reuse: cards('l02', "Reuse Learned GPT-2 Weights", ["Our PyTorch GPT implementation","OpenAI GPT-2 checkpoint","Load learned weights for generation"]),
  formats: cards('l03', "Read and Convert the Checkpoint", ["Original · TensorFlow checkpoint","Read tensors → map into PyTorch GPT","Alternative · pre-converted PyTorch weights"]),
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l04')} en="Match the Original GPT-2" kh="សាកទាយមុនមើលចម្លើយ" color={theme.a1} />
    <Quiz f={f} snapScale={0.025} prompt={"Which configuration should load the original checkpoint?"} promptH={120}
      options={["256-token context, QKV bias off","1,024-token context, QKV bias on"]} correct={1}
      showAt={at('l04')} thinkId="h01" selectId="h02" revealAt={at('l05')} />
    <ThinkRing f={f} id="h01" x={465} y={840} />
  </>,
  config: cards('l05', "Use the Original Configuration", ["GPT-2 Small · 124M model label","Context Length · 1,024 tokens","QKV Bias · enabled","768 embedding dimensions · 12 layers · 12 heads"]),
  qkv: cards('l06', "Split the Fused QKV Tensor", ["Fused QKV weight · 768 × 2,304","Split along the final axis → 3 × (768 × 768)","Transpose each weight for PyTorch","Split QKV bias without transposing"], true),
  map: cards('l07', "Map Tensors and Check Shapes", ["Embeddings → model input and position tables","Attention, Feed Forward, normalization → each block","Final normalization and output head → final layers","Shape mismatch → stop before assignment"]),
  test: cards('l08', "Run a Generation Smoke Test", ["Evaluation Mode → generate from a known prompt","Notebook demo · up to 25 new tokens","Top-k 50 · Temperature 1.5","Readable sample → smoke test"]),
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l09')} en="From Checkpoint to Generation" kh="សង្ខេបមេរៀន" color={theme.a1} />
    <Checklist f={f} start={at('l09')} rows={["Match the configuration","Map and shape-check each tensor","Generate a smoke-test sample"].map((en) => ({en, kh: ''}))} />
  </>,
};

export const Lesson55LoadingOpenAIPretrainedWeights: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 5.5 · LOADING OPENAI PRETRAINED GPT-2 WEIGHTS" scenes={scenes} hues={{}} />;
