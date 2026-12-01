import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';
import timeline from './timeline.json';

export const compositionId = 'LessonA6EfficientDataLoaders';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {bg0: '#1c1a12', bg1: '#3a3520', ink: '#fffaf0', dim: '#ece2c8', a1: '#ffd34f', a2: '#7fd8ff', a3: '#ff9a7a', gold: '#ffd34f', coral: '#ff9a7a', panel: '#2a2618', line: '#a39463', motif: 'paper'};
const K = makeKit(timeline as never, theme, 'lesson-10-6-appendix-a-efficient-data-loaders');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const B = makeBoards(theme, Panel, Tag);
const V = makeVisuals(theme);
// Real images (image-plan.json). Credits: source only, never "screenshot" or dates.
const IMG = 'images/lesson-10-6-appendix-a-efficient-data-loaders/';
const EXCERPT_MAX = 240;   // book excerpts at most 8 s (real-images.md section 2a)
const CAP = 'Raschka, Build a Large Language Model (From Scratch)';
const Q = ({f, id, next, en, kh, prompt, options, correct, mono}: {f: number; id: string; next: string; en: string; kh: string; prompt: string; options: string[]; correct: number; mono?: boolean}) => <>
  <Heading f={f} start={at(id)} en={en} kh={kh} />
  <Quiz f={f} snapScale={0.04} prompt={prompt} options={options} correct={correct} mono={mono} showAt={at(id)} thinkId="h01" selectId="h02" revealAt={at(next)} />
  <ThinkRing f={f} id="h01" x={465} y={800} />
</>;
void KH; void ease; void pop; void ramp; void MONO; void box; void FONT;
const TRAIN: [number, number, number][] = [[-1.2, 3.1, 0], [-0.9, 2.9, 0], [-0.5, 2.6, 0], [2.3, -1.1, 1], [2.7, -1.5, 1]];
const TEST: [number, number, number][] = [[-0.8, 2.8, 0], [2.6, -1.6, 1]];
const Scatter = ({f}: {f: number}) => {
  const s = at('l02'); const X = (v: number) => 160 + (v + 1.6) * 150, Y = (v: number) => 420 - (v + 2) * 70;
  return <><Heading f={f} start={s} en="A Toy Dataset: 5 Train · 2 Test" kh="Feature ពីរ · Class 0 ឬ 1" />
    <div style={box}><Panel glow={theme.a1}><svg width="880" height="440">
      <line x1="40" y1={Y(0)} x2="860" y2={Y(0)} stroke="#ffffff30" /><line x1={X(0)} y1="10" x2={X(0)} y2="430" stroke="#ffffff30" />
      {TRAIN.map(([a, b, c], i) => <circle key={i} cx={X(a)} cy={Y(b)} r={18 * Math.min(1, f < s + 10 + i * 8 ? 0 : pop(f, s + 10 + i * 8))} fill={c ? theme.a3 : theme.a2} />)}
      {TEST.map(([a, b, c], i) => <rect key={i} x={X(a) - 16} y={Y(b) - 16} width="32" height="32" fill="none" stroke={c ? theme.a3 : theme.a2} strokeWidth="5" opacity={ramp(f, s + 70, s + 80)} />)}
      <text x="60" y="30" fill={theme.dim} fontSize="24" fontFamily="InterLocal">● train   □ test   blue = 0 · coral = 1</text>
    </svg></Panel></div></>;
};
const Trays = ({f, s, drop}: {f: number; s: number; drop: number}) => {
  const batches: [string, string][][] = [[['[2.3, −1.1]', '1'], ['[−0.9, 2.9]', '0']], [['[−1.2, 3.1]', '0'], ['[−0.5, 2.6]', '0']], [['[2.7, −1.5]', '1']]];
  return <div style={{...box, display: 'flex', flexDirection: 'column', gap: 14}}>{batches.map((b, i) => {
    const g = i === 2 ? 1 - drop : 1;
    return <div key={i} style={{opacity: ramp(f, s + 8 + i * 12, s + 18 + i * 12) * (0.25 + 0.75 * g), transform: `translateX(${i === 2 ? drop * 200 : 0}px)`}}>
      <Panel glow={i === 2 ? theme.a3 : theme.a1} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 20px'}}>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: i === 2 ? theme.a3 : theme.a1, width: 140}}>Batch {i + 1}</div>
        {b.map(([x, y]) => <div key={x} style={{fontFamily: MONO, fontSize: 24, padding: '8px 12px', borderRadius: 10, border: `2px solid ${y === '1' ? theme.a3 : theme.a2}`}}>{x} → {y}</div>)}
        {i === 2 && drop > 0.5 && <div style={{fontFamily: MONO, fontSize: 24, color: theme.a3}}>drop_last</div>}
      </Panel></div>;
  })}</div>;
};
const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson A.6" title="Setting Up Efficient Data Loaders" sub="Dataset + DataLoader → batches" edition="Appendix A · Introduction to PyTorch" chips={['Dataset', 'DataLoader', 'batch']} />,
  toy: Scatter,
  dataset: ({f}: {f: number}) => { const s = at('l03'), d = dur('l03'), figEnd = s + Math.min(EXCERPT_MAX, Math.round(d * 0.4)), code = figEnd;
    if (f < figEnd) return <><Heading f={f} start={s} en="A Dataset Needs __getitem__ and __len__" kh="ឧទាហរណ៍មួយ · ចំនួនសរុប" />
      <V.RealImage f={f} start={s + 6} src={IMG + 'fig-a-10-dataset-dataloader.png'} fit="contain" bg="#ffffff" zoom={0.02} h={430} caption={`${CAP}, Fig. A.10, p. 270`} /></>;
    return <><Heading f={f} start={s} en="A Dataset Needs __getitem__ and __len__" kh="ឧទាហរណ៍មួយ · ចំនួនសរុប" />
    {f >= code + Math.round((s + d - code) * 0.55) ? <><V.RealImage f={f} start={code + Math.round((s + d - code) * 0.55)} src={IMG + 'docs-map-style-dataset.png'} fit="contain" bg="#ffffff" zoom={0.02} h={260} />
      <div style={{position: 'absolute', top: 438, right: 76, fontFamily: FONT, fontSize: 19, color: '#fff', background: 'rgba(0,0,0,.62)', padding: '3px 10px', borderRadius: 8}}>docs.pytorch.org · torch.utils.data</div></> :
    <B.Code f={f} s={code} d={s + d - code} hi={[5, 6, 7, 9, 10]} hiAt={0.3} size={23} lines={['class ToyDataset(Dataset):', '    def __init__(self, X, y):', '        self.features = X', '        self.labels = y', '', '    def __getitem__(self, index):', '        return self.features[index], self.labels[index]', '', '', '    def __len__(self):', '        return self.labels.shape[0]   # 5']} />}</>; },
  loader: ({f}: {f: number}) => <><Heading f={f} start={at('l04')} en="DataLoader Settings" kh="batch_size · shuffle · num_workers" />
    <B.Steps f={f} s={at('l04')} d={dur('l04')} items={[['batch_size=2', 'two examples per batch'], ['shuffle=True', 'training only · លាយលំដាប់'], ['num_workers=0', 'load in the main process']]} /></>,
  quiz: ({f}: {f: number}) => <Q f={f} id="l05" next="l06" en="5 Examples, Batch Size 2: How Many Batches?" kh="drop_last=False" prompt="len(train_loader) →" options={['2 batches', '3 batches']} correct={1} />,
  answer: ({f}: {f: number}) => <><Heading f={f} start={at('l06')} en="3 Batches → drop_last=True Keeps 2" kh="Batch ទីបីមានតែមួយ" color={theme.a3} /><Trays f={f} s={at('l06')} drop={ramp(f, at('l06') + dur('l06') * 0.55, at('l06') + dur('l06') * 0.55 + 20)} /></>,
  workers: ({f}: {f: number}) => { const s = at('l07'), d = dur('l07'), figEnd = s + Math.min(EXCERPT_MAX, Math.round(d * 0.5));
    if (f < figEnd) return <><Heading f={f} start={s} en="num_workers: Load Data in Parallel" kh="Dataset ធំ → Worker ច្រើន" />
      <V.RealImage f={f} start={s + 6} src={IMG + 'fig-a-11-num-workers.png'} fit="contain" bg="#ffffff" zoom={0.02} h={450} caption={`${CAP}, Fig. A.11, p. 274`} /></>;
    return <><Heading f={f} start={s} en="num_workers: Load Data in Parallel" kh="Dataset ធំ → Worker ច្រើន" />
    <B.Pair f={f} s={figEnd} d={s + d - figEnd} left={['num_workers = 0', ['main process loads data', 'simple · safe in notebooks', 'Dataset តូច']]} right={['num_workers > 0', ['background worker processes', 'GPU waits less on big datasets', 'book: num_workers=4 often good']]} /></>; },
  recap: ({f}: {f: number}) => <><Heading f={f} start={at('l08')} en="Batches on Demand" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l08')} rows={[{en: 'Dataset: __getitem__ + __len__', kh: 'ToyDataset', c: theme.a1}, {en: 'DataLoader makes batches', kh: 'drop_last removes the 1-example batch', c: theme.a2}, {en: 'Next · A typical training loop', kh: 'មេរៀន A.7', c: theme.a3}]} /></>,
};
export const LessonA6EfficientDataLoaders: React.FC = () => <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live={false} music={false} topLabel="LESSON A.6 · EFFICIENT DATA LOADERS" scenes={scenes} hues={{}} /></>;
