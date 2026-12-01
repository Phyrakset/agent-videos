import React from 'react';
import {FONT, Theme, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import {LogRegGraph} from '../appendix-kit/LogRegGraph';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';
import timeline from './timeline.json';

export const compositionId = 'LessonA3ComputationGraphs';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#0f1a17', bg1: '#20362f', ink: '#f1fbf6', dim: '#cfe5db', a1: '#6fe8b8',
  a2: '#ffd47a', a3: '#ff9b8a', gold: '#ffd47a', coral: '#ff9b8a',
  panel: '#18291f', line: '#5f8f7b', motif: 'rails',
};
const K = makeKit(timeline as never, theme, 'lesson-10-3-appendix-a-computation-graphs');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const B = makeBoards(theme, Panel, Tag);
const V = makeVisuals(theme);
// Real images (image-plan.json). Credits: source only, never "screenshot" or dates.
const IMG = 'images/lesson-10-3-appendix-a-computation-graphs/';
const EXCERPT_MAX = 240;   // book excerpts at most 8 s (real-images.md section 2a)
const Label: React.FC<{f: number; st: number; y: number; text: string}> = ({f, st, y, text}) =>
  <div style={{position: 'absolute', top: y + 8, right: 76, fontFamily: FONT, fontSize: 19, color: '#fff', background: 'rgba(0,0,0,.62)', padding: '3px 10px',
    borderRadius: 8, opacity: ramp(f, st + 6, st + 14)}}>{text}</div>;

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson A.3" title="Seeing Models as Computation Graphs" sub="What PyTorch builds behind every forward pass" edition="Appendix A · Introduction to PyTorch"
    chips={['×', '+', 'σ', 'loss']} />,
  what: ({f}: {f: number}) => {
    const s = at('l02'), d = dur('l02'), docs = s + Math.round(d * 0.55);
    return <>
      <Heading f={f} start={s} en="A Directed Graph of Operations" kh="Input → … → Output" />
      {f < docs ? <B.Steps f={f} s={s} d={Math.round(d * 0.55)} items={[['Inputs and parameters', 'tensors'], ['Operations', 'each one becomes a node'], ['Output and loss', 'end of the forward pass'], ['Gradients flow back', 'Backpropagation']]} />
        : <><V.RealImage f={f} start={docs} src={IMG + 'docs-autograd-dag.png'} fit="contain" bg="#ffffff" zoom={0.02} h={330} />
          <Label f={f} st={docs} y={430} text="docs.pytorch.org · Autograd mechanics" /></>}
    </>;
  },
  setup: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l03')} en="One Neuron: Logistic Regression" kh="ឧទាហរណ៍ពី Notebook" />
    <div style={{...box, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18}}>
      {[['x1', '1.1', 'input feature'], ['w1', '2.2', 'weight'], ['b', '0.0', 'bias'], ['y', '1.0', 'true label']].map(([k, v, sub], i) => {
        const st = at('l03') + 10 + i * dur('l03') * 0.18;
        return <div key={k} style={{transform: `scale(${f < st ? 0 : pop(f, st)})`}}><Panel glow={B.cols[i]} style={{textAlign: 'center', padding: '22px'}}>
          <div style={{fontFamily: MONO, fontSize: 34, color: B.cols[i]}}>{k}</div><div style={{fontFamily: FONT, fontSize: 70, fontWeight: 800}}>{v}</div>
          <div style={{fontFamily: FONT, fontSize: 24, color: theme.dim}}>{sub}</div></Panel></div>;
      })}
    </div>
  </>,
  forward: ({f}: {f: number}) => {
    const s = at('l04'), d = dur('l04');
    const n = f < s + d * 0.15 ? 1 : f < s + d * 0.4 ? 2 : 3;
    return <>
      <Heading f={f} start={s} en="Forward Pass: z = x1·w1 + b, a = σ(z)" kh="z = 2.42 · a ≈ 0.918" />
      <LogRegGraph f={f} T={theme} at={s + 6} state={{nodes: n, values: true}} />
      {n === 3 && <div style={{position: 'absolute', top: 530, left: 760, width: 256}}>
        <V.RealImage f={f} start={s + Math.round(d * 0.4)} src={IMG + 'sigmoid-curve.png'} fit="contain" bg="#ffffff" zoom={0.02} x={0} y={0} w={256} h={180} />
        <div style={{fontFamily: FONT, fontSize: 18, color: theme.dim, marginTop: 188}}>σ(z) · Qef, public domain</div>
      </div>}
    </>;
  },
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l05')} en="a ≈ 0.918, y = 1: Is the Loss Big or Small?" kh="Binary Cross Entropy" />
    <Quiz f={f} snapScale={0.04} prompt="loss = BCE(a, y) →" options={['ធំ · large', 'តូច · small']}
      correct={1} showAt={at('l05')} thinkId="h01" selectId="h02" revealAt={at('l06')} />
    <ThinkRing f={f} id="h01" x={465} y={800} />
  </>,
  answer: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l06')} en="Loss = 0.0852 · Small" kh="Prediction ជិត Label → Loss តូច" color={theme.a3} />
    <LogRegGraph f={f} T={theme} at={at('l06') - 99} state={{nodes: 4, values: true, hot: 3}} />
  </>,
  graph: ({f}: {f: number}) => {
    const s = at('l07'), d = dur('l07'), figEnd = s + Math.min(EXCERPT_MAX, Math.round(d * 0.4)), rest = s + d - figEnd;
    const hot = Math.min(3, Math.floor(ramp(f, figEnd + 10, figEnd + rest * 0.55) * 4));
    return <>
      <Heading f={f} start={s} en="Every Operation Is a Node" kh="បន្ទាប់៖ ដើរថយក្រោយ → Gradient" />
      {f < figEnd
        ? <V.RealImage f={f} start={s + 6} src={IMG + 'fig-a-7-computation-graph.png'} fit="contain" bg="#ffffff" zoom={0.02} h={400}
            caption="Raschka, Build a Large Language Model (From Scratch), Fig. A.7, p. 262" />
        : <LogRegGraph f={f} T={theme} at={s - 99} state={{nodes: 4, values: true, hot, backward: ramp(f, figEnd + rest * 0.6, figEnd + rest * 0.9)}} />}
    </>;
  },
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l08')} en="Graphs Make Gradients Possible" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l08')} rows={[
      {en: 'Forward pass builds the graph', kh: '× · + · σ · loss', c: theme.a1},
      {en: 'Worked example: loss = 0.0852', kh: 'x1 = 1.1 · w1 = 2.2', c: theme.a2},
      {en: 'Next · Automatic differentiation', kh: 'មេរៀន A.4', c: theme.a3},
    ]} />
  </>,
};
export const LessonA3ComputationGraphs: React.FC = () => <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live={false} music={false} topLabel="LESSON A.3 · COMPUTATION GRAPHS" scenes={scenes} hues={{answer: '#3a2a26'}} /></>;
