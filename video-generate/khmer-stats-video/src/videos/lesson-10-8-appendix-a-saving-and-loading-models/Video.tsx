import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';
import timeline from './timeline.json';

export const compositionId = 'LessonA8SavingAndLoadingModels';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {bg0: '#111a2e', bg1: '#2a3554', ink: '#fbf7ee', dim: '#e2dccb', a1: '#f2c98a', a2: '#8fc9ff', a3: '#9ff0c0', gold: '#f2c98a', coral: '#ff9a8a', panel: '#1b2540', line: '#6f7ea3', motif: 'hex'};
const K = makeKit(timeline as never, theme, 'lesson-10-8-appendix-a-saving-and-loading-models');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const B = makeBoards(theme, Panel, Tag);
const Q = ({f, id, next, en, kh, prompt, options, correct, mono}: {f: number; id: string; next: string; en: string; kh: string; prompt: string; options: string[]; correct: number; mono?: boolean}) => <>
  <Heading f={f} start={at(id)} en={en} kh={kh} />
  <Quiz f={f} snapScale={0.04} prompt={prompt} options={options} correct={correct} mono={mono} showAt={at(id)} thinkId="h01" selectId="h02" revealAt={at(next)} />
  <ThinkRing f={f} id="h01" x={465} y={800} />
</>;
const V = makeVisuals(theme);
// Real images (image-plan.json). Credits: source only, never "screenshot" or dates.
const IMG = 'images/lesson-10-8-appendix-a-saving-and-loading-models/';
const Doc: React.FC<{f: number; st: number; src: string; y: number; h: number; label: string}> = ({f, st, src, y, h, label}) => <>
  <V.RealImage f={f} start={st} src={IMG + src} fit="contain" bg="#ffffff" zoom={0.02} y={y} h={h} />
  <div style={{position: 'absolute', top: y + 8, right: 76, fontFamily: FONT, fontSize: 19, color: '#fff', background: 'rgba(0,0,0,.62)', padding: '3px 10px',
    borderRadius: 8, opacity: ramp(f, st + 6, st + 14)}}>{label}</div>
</>;
void KH; void ease; void pop; void ramp; void MONO; void box; void FONT;
const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson A.8" title="Saving and Loading Models" sub="Keep the trained weights" edition="Appendix A · Introduction to PyTorch" chips={['state_dict', 'model.pth']} />,
  save: ({f}: {f: number}) => { const s = at('l02'), d = dur('l02'), a = s + Math.round(d * 0.3), b = s + Math.round(d * 0.62);
    if (f < b) return <><Heading f={f} start={s} en="torch.save(model.state_dict(), &quot;model.pth&quot;)" kh="State Dict = Layer → Parameter" />
      {f < a ? <Doc f={f} st={s + 6} src="docs-save-summary.png" y={430} h={240} label="docs.pytorch.org · torch.save" />
        : <Doc f={f} st={a} src="tutorial-what-is-state-dict.png" y={430} h={300} label="pytorch.org tutorial · What is a state_dict?" />}</>;
    return <><Heading f={f} start={s} en="torch.save(model.state_dict(), &quot;model.pth&quot;)" kh="State Dict = Layer → Parameter" />
    <B.Code f={f} s={b} d={s + d - b} title="state_dict · NeuralNetwork(2, 2)" hi={[0, 2, 4]} hiAt={0.4} lines={["'layers.0.weight': [30, 2]", "'layers.0.bias':   [30]", "'layers.2.weight': [20, 30]", "'layers.2.bias':   [20]", "'layers.4.weight': [2, 20]", "'layers.4.bias':   [2]", '            ↓ torch.save → model.pth']} /></>; },
  quiz: ({f}: {f: number}) => <Q f={f} id="l03" next="l04" en="Must the New Model Match the Original?" kh="មុន load_state_dict" prompt="new model architecture →" options={['ដូចដើមបេះបិទ', 'ខុសបន្តិចក៏បាន']} correct={0} />,
  answer: ({f}: {f: number}) => <><Heading f={f} start={at('l04')} en="Same Architecture → All Keys Match" kh="NeuralNetwork(2, 2)" color={theme.a3} />
    <B.Code f={f} s={at('l04')} d={dur('l04')} hi={[0, 1, 2, 3, 4]} hiAt={0.5} lines={['model = NeuralNetwork(2, 2)  # must match exactly', 'model.load_state_dict(', '    torch.load("model.pth", weights_only=True)', ')', '# <All keys matched successfully>']} size={24} /></>,
  safe: ({f}: {f: number}) => { const s = at('l05'), d = dur('l05'), c = s + Math.round(d * 0.45);
    if (f < c) return <><Heading f={f} start={s} en="weights_only=True: Restrict Loaded Types" kh="ដូចជំពូក 5 · 6 · 7" />
      <Doc f={f} st={s + 6} src="docs-load-weights-only.png" y={430} h={430} label="docs.pytorch.org · torch.load" /></>;
    return <><Heading f={f} start={s} en="weights_only=True: Restrict Loaded Types" kh="ដូចជំពូក 5 · 6 · 7" />
    <B.Steps f={f} s={c} d={s + d - c} items={[['weights_only=True', 'tensors and simple data only'], ['Lesson 5.4', 'GPT model weights'], ['Lessons 6.8 · 7.7', 'classifier and instruction model']]} /></>; },
  recap: ({f}: {f: number}) => <><Heading f={f} start={at('l06')} en="Save · Rebuild · Load" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l06')} rows={[{en: 'torch.save(model.state_dict())', kh: 'model.pth', c: theme.a1}, {en: 'Rebuild the same architecture, then load', kh: 'load_state_dict', c: theme.a2}, {en: 'Next · Training with GPUs', kh: 'មេរៀន A.9', c: theme.a3}]} /></>,
};
export const LessonA8SavingAndLoadingModels: React.FC = () => <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live={false} music={false} topLabel="LESSON A.8 · SAVING AND LOADING MODELS" scenes={scenes} hues={{}} /></>;
