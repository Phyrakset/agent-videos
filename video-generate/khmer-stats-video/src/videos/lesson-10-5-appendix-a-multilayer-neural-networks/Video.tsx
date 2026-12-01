import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';
import timeline from './timeline.json';

export const compositionId = 'LessonA5MultilayerNeuralNetworks';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {bg0: '#0e1c2c', bg1: '#1e3a56', ink: '#f2f8ff', dim: '#cfe0f0', a1: '#7cc4ff', a2: '#ffd06b', a3: '#ff9fb0', gold: '#ffd06b', coral: '#ff9fb0', panel: '#16293e', line: '#5a7fa3', motif: 'dots'};
const K = makeKit(timeline as never, theme, 'lesson-10-5-appendix-a-multilayer-neural-networks');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const B = makeBoards(theme, Panel, Tag);
const V = makeVisuals(theme);
// Real images (image-plan.json). Credits: source only, never "screenshot" or dates.
const IMG = 'images/lesson-10-5-appendix-a-multilayer-neural-networks/';
const EXCERPT_MAX = 240;   // book excerpts at most 8 s (real-images.md section 2a)
const Doc: React.FC<{f: number; st: number; src: string; y: number; h: number; label: string}> = ({f, st, src, y, h, label}) => <>
  <V.RealImage f={f} start={st} src={IMG + src} fit="contain" bg="#ffffff" zoom={0.02} y={y} h={h} />
  <div style={{position: 'absolute', top: y + 8, right: 76, fontFamily: FONT, fontSize: 19, color: '#fff', background: 'rgba(0,0,0,.62)', padding: '3px 10px',
    borderRadius: 8, opacity: ramp(f, st + 6, st + 14)}}>{label}</div>
</>;
const Q = ({f, id, next, en, kh, prompt, options, correct, mono}: {f: number; id: string; next: string; en: string; kh: string; prompt: string; options: string[]; correct: number; mono?: boolean}) => <>
  <Heading f={f} start={at(id)} en={en} kh={kh} />
  <Quiz f={f} snapScale={0.04} prompt={prompt} options={options} correct={correct} mono={mono} showAt={at(id)} thinkId="h01" selectId="h02" revealAt={at(next)} />
  <ThinkRing f={f} id="h01" x={465} y={800} />
</>;
void KH; void ease; void pop; void ramp; void MONO; void box; void FONT;
const LAYERS: [string, number, string][] = [['input', 50, ''], ['hidden 1', 30, 'ReLU'], ['hidden 2', 20, 'ReLU'], ['output', 3, 'logits']];
const Stack = ({f, s, d, sums}: {f: number; s: number; d: number; sums?: boolean}) =>
  <div style={{...box, display: 'flex', alignItems: 'flex-end', gap: 14, height: 470}}>
    {LAYERS.map(([n, u, act], i) => {
      const st = s + 10 + i * d * 0.16; const g = ease(ramp(f, st, st + 18));
      return <div key={n} style={{flex: 1, textAlign: 'center'}}>
        {sums && i > 0 && <div style={{fontFamily: MONO, fontSize: 21, color: theme.a2, marginBottom: 8, opacity: ramp(f, s + 20 + i * 18, s + 32 + i * 18)}}>{LAYERS[i - 1][1]}·{u}+{u}<br />= {(LAYERS[i - 1][1] * u + u).toLocaleString('en-US')}</div>}
        <div style={{height: 60 + u * 6 * g, borderRadius: 18, border: `4px solid ${B.cols[i]}`, background: `${B.cols[i]}22`, display: 'grid', placeItems: 'center',
          fontFamily: FONT, fontSize: 44, fontWeight: 800, color: theme.ink}}>{u}</div>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: B.cols[i], marginTop: 8}}>{n}</div>
        <div style={{fontFamily: MONO, fontSize: 20, color: theme.dim}}>{act}</div>
      </div>;
    })}
  </div>;
const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson A.5" title="Implementing Multilayer Neural Networks" sub="torch.nn.Module · two hidden layers" edition="Appendix A · Introduction to PyTorch" chips={['50', '30', '20', '3']} />,
  module: ({f}: {f: number}) => { const s = at('l02'), d = dur('l02'), c = s + Math.round(d * 0.35); return f < c
    ? <><Heading f={f} start={s} en="Subclass torch.nn.Module" kh="__init__ = Layer · forward = លំហូរទិន្នន័យ" />
      <Doc f={f} st={s + 6} src="docs-module-base-class.png" y={430} h={330} label="docs.pytorch.org · torch.nn.Module" /></>
    : <><Heading f={f} start={s} en="Subclass torch.nn.Module" kh="__init__ = Layer · forward = លំហូរទិន្នន័យ" />
    <B.Code f={f} s={c} d={s + d - c} hi={[1, 9]} hiAt={0.3} size={23} lines={['class NeuralNetwork(torch.nn.Module):', '    def __init__(self, num_inputs, num_outputs):', '        super().__init__()', '        self.layers = torch.nn.Sequential(', '            torch.nn.Linear(num_inputs, 30), torch.nn.ReLU(),', '            torch.nn.Linear(30, 20), torch.nn.ReLU(),', '            torch.nn.Linear(20, num_outputs),', '        )', '', '    def forward(self, x):', '        return self.layers(x)  # logits']} /></>; },
  layers: ({f}: {f: number}) => { const s = at('l03'), d = dur('l03'), fig = Math.max(s + Math.round(d * 0.55), s + d - EXCERPT_MAX); return <>
    <Heading f={f} start={s} en="NeuralNetwork(50, 3): 50 → 30 → 20 → 3" kh="ReLU រវាង Layer" />
    {f < fig ? <Stack f={f} s={s} d={Math.round(d * 0.55)} /> : <>
      <V.RealImage f={f} start={fig} src={IMG + 'fig-a-9-mlp.png'} fit="contain" bg="#ffffff" zoom={0.02} h={430}
        caption="Raschka, Build a Large Language Model (From Scratch), Fig. A.9, p. 265" />
      <div style={{position: 'absolute', top: 905, left: 64, fontFamily: FONT, fontSize: 22, color: theme.a2, opacity: ramp(f, fig + 10, fig + 20)}}>book figure: 10 → 6 → 4 → 3 for illustration · ours: 50 → 30 → 20 → 3</div>
    </>}
  </>; },
  quiz: ({f}: {f: number}) => <Q f={f} id="l04" next="l05" en="How Many Trainable Parameters?" kh="weights + biases" prompt="NeuralNetwork(50, 3) →" options={['2,150', '2,213']} correct={1} />,
  answer: ({f}: {f: number}) => <><Heading f={f} start={at('l05')} en="1,530 + 620 + 63 = 2,213" kh="Parameter សរុប" color={theme.a2} /><Stack f={f} s={at('l05') - 99} d={30} sums /></>,
  init: ({f}: {f: number}) => <><Heading f={f} start={at('l06')} en="Small Random Weights · Reproducible With a Seed" kh="Shape [30, 50]" />
    <B.Code f={f} s={at('l06')} d={dur('l06')} hi={[0, 3]} hiAt={0.45} lines={['torch.manual_seed(123)', 'model = NeuralNetwork(50, 3)', 'model.layers[0].weight.shape', '# torch.Size([30, 50])']} />
    {f >= at('l06') + Math.round(dur('l06') * 0.5) && <Doc f={f} st={at('l06') + Math.round(dur('l06') * 0.5)} src="docs-linear-weight.png" y={700} h={250} label="docs.pytorch.org · torch.nn.Linear" />}</>,
  forward: ({f}: {f: number}) => <><Heading f={f} start={at('l07')} en="Logits → Softmax → Probabilities" kh="torch.no_grad() សម្រាប់ Prediction" />
    <B.Bars f={f} s={at('l07') + dur('l07') * 0.35} d={dur('l07') * 0.6} rows={[['class 0', 0.3113], ['class 1', 0.3934], ['class 2', 0.2952]]} digits={4} max={0.5} note="logits [−0.1262, 0.1080, −0.1792] · sum ≈ 1" /></>,
  why: ({f}: {f: number}) => { const s = at('l08'), d = dur('l08'), c = s + Math.round(d * 0.4); return f < c
    ? <><Heading f={f} start={s} en="Why Return Logits?" kh="Loss Function រួម Softmax រួចហើយ" />
      <Doc f={f} st={s + 6} src="docs-cross-entropy-logits.png" y={430} h={320} label="docs.pytorch.org · CrossEntropyLoss" /></>
    : <><Heading f={f} start={s} en="Why Return Logits?" kh="Loss Function រួម Softmax រួចហើយ" />
    <B.Pair f={f} s={c} d={s + d - c} choose="right" left={['softmax in model', ['extra step', 'less stable numerically']]} right={['logits + cross_entropy', ['softmax + log inside the loss', 'faster · numerically stable', 'លឿន · ស្ថិរភាព']]} /></>; },
  recap: ({f}: {f: number}) => <><Heading f={f} start={at('l09')} en="Your First Multilayer Network" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l09')} rows={[{en: 'nn.Module: __init__ + forward', kh: 'Sequential layers', c: theme.a1}, {en: '2,213 trainable parameters', kh: '1,530 + 620 + 63', c: theme.a2}, {en: 'Next · Efficient data loaders', kh: 'មេរៀន A.6', c: theme.a3}]} /></>,
};
export const LessonA5MultilayerNeuralNetworks: React.FC = () => <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live={false} music={false} topLabel="LESSON A.5 · MULTILAYER NEURAL NETWORKS" scenes={scenes} hues={{}} /></>;
