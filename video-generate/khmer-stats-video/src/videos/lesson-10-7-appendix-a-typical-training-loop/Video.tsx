import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';
import timeline from './timeline.json';

export const compositionId = 'LessonA7TypicalTrainingLoop';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {bg0: '#0d2016', bg1: '#1d4430', ink: '#f2fff6', dim: '#cfeedd', a1: '#8ef0a8', a2: '#ffcf6b', a3: '#ff9a8a', gold: '#ffcf6b', coral: '#ff9a8a', panel: '#153223', line: '#5f9a77', motif: 'rails'};
const K = makeKit(timeline as never, theme, 'lesson-10-7-appendix-a-typical-training-loop');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const B = makeBoards(theme, Panel, Tag);
const V = makeVisuals(theme);
// Real images (image-plan.json). Credits: source only, never "screenshot" or dates.
const IMG = 'images/lesson-10-7-appendix-a-typical-training-loop/';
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
const LOOP = ['logits = model(features)', 'loss = F.cross_entropy(logits, labels)', 'optimizer.zero_grad()', 'loss.backward()', 'optimizer.step()'];
const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson A.7" title="A Typical Training Loop" sub="Forward · loss · backward · update" edition="Appendix A · Introduction to PyTorch" chips={['zero_grad', 'backward', 'step']} />,
  setup: ({f}: {f: number}) => <><Heading f={f} start={at('l02')} en="Model, Optimizer, Epochs" kh="SGD · lr 0.5 · 3 epochs" />
    {f < at('l02') + Math.round(dur('l02') * 0.5) ? <B.Steps f={f} s={at('l02')} d={Math.round(dur('l02') * 0.5)} items={[['NeuralNetwork(2, 2)', '2 inputs · 2 classes'], ['torch.optim.SGD(lr=0.5)', 'optimizer'], ['num_epochs = 3', 'passes over the data']]} />
      : <Doc f={f} st={at('l02') + Math.round(dur('l02') * 0.5)} src="docs-sgd-summary.png" y={430} h={300} label="docs.pytorch.org · torch.optim.SGD" />}</>,
  steps: ({f}: {f: number}) => <><Heading f={f} start={at('l03')} en="Five Steps per Batch" kh="Logits → Loss → zero_grad → backward → step" />
    {f < at('l03') + Math.round(dur('l03') * 0.72) ? <B.Steps f={f} s={at('l03')} d={Math.round(dur('l03') * 0.72)} items={LOOP.map(l => [l] as [string])} />
      : <Doc f={f} st={at('l03') + Math.round(dur('l03') * 0.72)} src="docs-zero-grad-summary.png" y={430} h={220} label="docs.pytorch.org · Optimizer.zero_grad" />}</>,
  quiz: ({f}: {f: number}) => <Q f={f} id="l04" next="l05" en="Why Call zero_grad() Before backward()?" kh="សាកទាយ" prompt="optimizer.zero_grad() →" options={['ធ្វើឱ្យ Model លឿន', 'Gradient បូកបន្ថែមលើគ្នា']} correct={1} />,
  answer: ({f}: {f: number}) => { const s = at('l05'), d = dur('l05'); const st = ramp(f, s + d * 0.1, s + d * 0.22), rs = ramp(f, s + d * 0.3, s + d * 0.4);
    if (f >= s + Math.round(d * 0.6)) return <><Heading f={f} start={s} en="Gradients Accumulate by Default" kh="កំណត់ឱ្យសូន្យរាល់ Batch" color={theme.a3} />
      <Doc f={f} st={s + Math.round(d * 0.6)} src="docs-grad-accumulates.png" y={430} h={300} label="docs.pytorch.org · Tensor.grad" /></>;
    return <><Heading f={f} start={s} en="Gradients Accumulate by Default" kh="កំណត់ឱ្យសូន្យរាល់ Batch" color={theme.a3} />
      <div style={box}><Panel glow={theme.a3} style={{display: 'flex', alignItems: 'flex-end', gap: 40, height: 420, justifyContent: 'center'}}>
        {[['batch 1', 1], ['+ batch 2 (no reset)', 1 + st], ['after zero_grad()', 1 - rs]].map(([n, v], i) => <div key={n as string} style={{textAlign: 'center', width: 240}}>
          <div style={{height: (v as number) * 150, borderRadius: 12, background: i === 1 ? theme.a3 : theme.a1, opacity: 1}} />
          <div style={{fontFamily: FONT, fontSize: 23, color: theme.dim, marginTop: 10}}>{n}</div></div>)}
      </Panel><div style={{fontFamily: FONT, fontSize: 22, color: theme.dim, marginTop: 8}}>gradient size · illustrative</div></div></>; },
  modes: ({f}: {f: number}) => <><Heading f={f} start={at('l06')} en="model.train() and model.eval()" kh="ទម្លាប់ល្អ · Dropout / BatchNorm" />
    {f < at('l06') + Math.round(dur('l06') * 0.6) ? <B.Pair f={f} s={at('l06')} d={Math.round(dur('l06') * 0.6)} left={['model.train()', ['before the training batches', 'dropout active (if any)']]} right={['model.eval()', ['before evaluation', 'dropout off (if any)', 'with torch.no_grad()']]} />
      : <Doc f={f} st={at('l06') + Math.round(dur('l06') * 0.6)} src="docs-module-training-flag.png" y={430} h={260} label="docs.pytorch.org · torch.nn.Module" />}</>,
  log: ({f}: {f: number}) => <><Heading f={f} start={at('l07')} en="Loss Falls to Near Zero · 5/5 Correct" kh="Notebook log" />
    <B.Bars f={f} s={at('l07')} d={dur('l07') * 0.7} digits={2} max={0.8} rows={[['ep1 · b1', 0.75], ['ep1 · b2', 0.65], ['ep2 · b1', 0.44], ['ep2 · b2', 0.13], ['ep3 · b1', 0.03], ['ep3 · b2', 0.00]]} note="predictions [0, 0, 0, 1, 1] = y_train ✓" compact /></>,
  accuracy: ({f}: {f: number}) => <><Heading f={f} start={at('l08')} en="compute_accuracy(): Train 1.0 · Test 1.0" kh="Prediction == Label" />
    <B.Big f={f} s={at('l08')} value={100} label="accuracy (train and test)" suffix="%" sub="correct / total_examples · toy data" /></>,
  recap: ({f}: {f: number}) => <><Heading f={f} start={at('l09')} en="The Loop You Will Reuse Everywhere" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l09')} rows={[{en: 'logits → loss → zero_grad → backward → step', kh: 'every batch', c: theme.a1}, {en: 'train() for training · eval() for evaluation', kh: 'good practice', c: theme.a2}, {en: 'Next · Saving and loading models', kh: 'មេរៀន A.8', c: theme.a3}]} /></>,
};
export const LessonA7TypicalTrainingLoop: React.FC = () => <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live={false} music={false} topLabel="LESSON A.7 · A TYPICAL TRAINING LOOP" scenes={scenes} hues={{}} /></>;
