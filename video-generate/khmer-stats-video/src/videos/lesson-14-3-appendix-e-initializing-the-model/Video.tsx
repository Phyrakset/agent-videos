import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import timeline from './timeline.json';
import sound from './sfx-cues.json';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import {makeVisuals} from '../visual-kit/Visuals';

export const compositionId = 'LessonE3InitializingTheModel';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {bg0: '#141b22', bg1: '#2a3a46', ink: '#f4f8fb', dim: '#d2dde5', a1: '#ff8a70', a2: '#7fd0ff', a3: '#b8f07a', gold: '#ffd36b', coral: '#ff8a70', panel: '#1d2a34', line: '#5f7a8c', motif: 'dots'};
const K = makeKit(timeline as never, theme, 'lesson-14-3-appendix-e-initializing-the-model');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const B = makeBoards(theme, Panel, Tag);
const V = makeVisuals(theme);

const Q = ({f, id, next, en, kh, prompt, options, correct}: {f: number; id: string; next: string; en: string; kh: string; prompt: string; options: string[]; correct: number}) => <>
  <Heading f={f} start={at(id)} en={en} kh={kh} />
  <Quiz f={f} snapScale={0.04} prompt={prompt} options={options} correct={correct} showAt={at(id)} thinkId="h01" selectId="h02" revealAt={at(next)} />
  <ThinkRing f={f} id="h01" x={465} y={800} />
</>;

const Source: React.FC<{f: number; id: string; title: string; sub: string; image: string; credit: string}> = ({f, id, title, sub, image, credit}) => <>
  <Heading f={f} start={at(id)} en={title} kh={sub} />
  <V.RealImage f={f} start={at(id)} src={'images/lesson-14-3-appendix-e-initializing-the-model/' + image} fit="contain" zoom={0} bg="#fff" h={460} caption={credit} />
</>;

void KH; void ease; void pop; void MONO; void FONT; void ramp; void box;

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson E.3" title="Initializing the Model" sub="GPT-2 small + a two-class head" edition="Appendix E · Parameter-Efficient Fine-Tuning" chips={['124M', '768 → 2']} />,
  check: ({f}: {f: number}) => { const s = at('l02'), d = dur('l02'); const txt = ' forward.\n\nThe first step is to understand the importance of your work'; const n = Math.round(txt.length * ramp(f, s + d * 0.35, s + d * 0.8));
    return <><Heading f={f} start={s} en="Sanity Check: Does It Write Coherent Text?" kh="generate_text_simple · 15 tokens" />
      <div style={box}><Panel glow={theme.a2}><div style={{fontFamily: MONO, fontSize: 30, lineHeight: 1.5, whiteSpace: 'pre-wrap'}}><span style={{color: theme.a2}}>Every effort moves you</span>{txt.slice(0, n)}</div>
        <div style={{fontFamily: FONT, fontSize: 22, color: theme.dim, marginTop: 12}}>Notebook output</div></Panel></div></>; },
  listingE4: ({f}: {f: number}) => <Source f={f} id="r01" title="Loading Pretrained Weights" sub="Listing E.4 · GPT-2 Small (124M)" image="listing-e4.png" credit="Source: Sebastian Raschka, Build a Large Language Model (From Scratch), Listing E.4, p. 326" />,
  head: ({f}: {f: number}) => <><Heading f={f} start={at('l03')} en="Swap the Output Head: 768 → 2" kh="Spam · Not Spam" />
    <B.Pair f={f} s={at('l03')} d={dur('l03')} choose="right" left={['GPT-2 out_head', ['Linear(768 → 50,257)', 'next-token logits']]} right={['Classifier head', ['Linear(768 → 2)', 'class logits', 'torch.manual_seed(123)']]} /></>,
  listingE5: ({f}: {f: number}) => <Source f={f} id="r02" title="Replacing the Output Head" sub="Listing E.5 · Classification Head" image="listing-e5.png" credit="Source: Sebastian Raschka, Build a Large Language Model (From Scratch), Listing E.5, p. 327" />,
  pytorchLinear: ({f}: {f: number}) => <Source f={f} id="r03" title="Linear Layer Maps Features to Classes" sub="torch.nn.Linear(768, 2)" image="pytorch-linear-head.png" credit="PyTorch · torch.nn.Linear · official documentation" />,
  quiz: ({f}: {f: number}) => <Q f={f} id="l04" next="l05" en="Accuracy Before Fine-Tuning?" kh="Head ថ្មី Weight ចៃដន្យ" prompt="random 2-class head →" options={['≈ 50 %', '≈ 95 %']} correct={0} />,
  answer: ({f}: {f: number}) => <><Heading f={f} start={at('l05')} en="About a Coin Flip" kh="វាស់លើ 10 Batch" color={theme.a1} />
    <B.Bars f={f} s={at('l05')} d={dur('l05')} digits={2} unit=" %" max={100} rows={[['train', 46.25], ['validation', 45.0], ['test', 48.75]]} note="expected ≈ 50 % before fine-tuning · Notebook" /></>,
  recap: ({f}: {f: number}) => <><Heading f={f} start={at('l06')} en="Model Ready for LoRA" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l06')} rows={[{en: 'GPT-2 small with OpenAI weights', kh: 'coherent text check', c: theme.a2}, {en: 'New 768 → 2 head', kh: 'accuracy ≈ 50 % before training', c: theme.a1}, {en: 'Next · Fine-tuning with LoRA', kh: 'មេរៀន E.4', c: theme.a3}]} /></>,
};

export const LessonE3InitializingTheModel: React.FC = () => <>
  <SfxTrack cues={sound.cues as SfxCue[]} />
  <MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} />
  <K.Shell live captionBudget={46} music={false} topLabel="LESSON E.3 · INITIALIZING THE MODEL" scenes={scenes} hues={{}} />
</>;
