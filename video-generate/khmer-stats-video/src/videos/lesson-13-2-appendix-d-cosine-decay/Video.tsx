import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import {LRChart} from './LRChart';
import timeline from './timeline.json';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';

export const compositionId = 'LessonD2CosineDecay';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {bg0: '#0a1a2a', bg1: '#123e4e', ink: '#f0fbff', dim: '#cfe9f0', a1: '#5fe0d0', a2: '#ffd36b', a3: '#ff9fc0', gold: '#ffd36b', coral: '#ff9fc0', panel: '#102c3a', line: '#4f8a9a', motif: 'rings'};
const K = makeKit(timeline as never, theme, 'lesson-13-2-appendix-d-cosine-decay');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const B = makeBoards(theme, Panel, Tag);
const Q = ({f, id, next, en, kh, prompt, options, correct}: {f: number; id: string; next: string; en: string; kh: string; prompt: string; options: string[]; correct: number}) => <>
  <Heading f={f} start={at(id)} en={en} kh={kh} />
  <Quiz f={f} snapScale={0.04} prompt={prompt} options={options} correct={correct} showAt={at(id)} thinkId="h01" selectId="h02" revealAt={at(next)} />
  <ThinkRing f={f} id="h01" x={465} y={800} />
</>;
const Chart = (p: React.ComponentProps<typeof LRChart>) => <div style={box}><Panel glow={theme.a1}><LRChart {...p} /></Panel></div>;
void KH; void ease; void pop; void MONO; void FONT; void Chart;
const V = makeVisuals(theme);
const Read: React.FC<{f:number;id:string;title:string;sub:string;rows:[string,string][]}> = ({f,id,title,sub,rows}) => <><Heading f={f} start={at(id)} en={title} kh={sub}/><B.Steps f={f} s={at(id)} d={75} items={rows}/></>;
const Source: React.FC<{f:number;id:string;title:string;sub:string;image:string;credit:string}> = ({f,id,title,sub,image,credit}) => <><Heading f={f} start={at(id)} en={title} kh={sub}/><V.RealImage f={f} start={at(id)} src={'images/lesson-13-2-appendix-d-cosine-decay/'+image} fit="contain" zoom={0} bg="#fff" h={460} caption={credit}/></>;
const scenes = {
 bookPlot: ({f}:{f:number}) => <Source f={f} id="r01" title="The Book: Warmup, Then Cosine Decay" sub="Caption 20 ជាសំណល់ចាស់ · គណនាថ្មីប្រើ 27" image="fig-d-2.png" credit="Raschka · Build a Large Language Model (From Scratch) · Fig. D.2 · p. 317" />,
 hfDocs: ({f}:{f:number}) => <Source f={f} id="r02" title="Cosine Scheduling in Transformers" sub="API example: zero endpoints · សៀវភៅប្រើ Floor > 0" image="hf-cosine-definition.png" credit="Hugging Face · Transformers · cosine schedule with warmup" />,
 olmo: ({f}:{f:number}) => <Source f={f} id="r03" title="Linear Decay Is Used: OLMo (2024)" sub="Configuration ផ្សេង · មិនមែនច្បាប់ថា Schedule មួយឈ្នះជានិច្ច" image="olmo-linear.png" credit="Groeneveld et al. · OLMo · Section 3.2 · CC BY 4.0" />,
 progressDetails: ({f}:{f:number}) => <Read f={f} id="r04" title="Progress Measures the Decay Phase" sub="គណនាបន្ទាប់ពី Warmup" rows={[["Index 27 → progress 0 → LR 0.01","ចាប់ផ្តើម Cosine ពី Peak"],["Index 81 → progress 0.5","ពាក់កណ្ដាលដំណាក់កាល Decay"],["Apply LR to all optimizer parameter groups","កត់ត្រា LR ដើម្បីពិនិត្យគំនូសតាង"]]} />,
 boundary: ({f}:{f:number}) => <Read f={f} id="r05" title="Near the Floor Is Not Exactly Zero" sub="135 Batch · Index 0–134" rows={[["Midpoint LR = 0.005005","≈ 0.005 · មិនមែន 0.00001"],["Last sample: index 134 → LR ≈ 0.0000121131","progress = 107 ÷ 108 < 1"],["The endpoint at index 135 would equal min_lr","គ្មាន Batch លេខ 135 ក្នុងគំនូសតាងនេះទេ"]]} />,

  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson D.2" title="Cosine Decay" sub="After warmup, glide the learning rate down" edition="Appendix D · Bells and Whistles for Training" chips={['warmup ↗', 'cosine ↘']} />,
  idea: ({f}: {f: number}) => <><Heading f={f} start={at('l02')} en="Warmup Up, Half-Cosine Down" kh="Update តូចទៅៗ · មិនធានា Loss ចុះគ្រប់ជំហាន" />
    <Chart T={theme} draw={ease(ramp(f, at('l02') + 6, at('l02') + dur('l02') * 0.8))} cosine /></>,
  formula: ({f}: {f: number}) => <><Heading f={f} start={at('l03')} en="The Cosine Formula" kh="min_lr = 0.1 × initial_lr" />
    <B.Steps f={f} s={at('l03')} d={dur('l03')} items={[["progress = (index − 27) ÷ (135 − 27)","សមាមាត្រនៃដំណាក់កាល Cosine"],["w = ½ × [1 + cos(π × progress)]","w ចុះពី 1 ទៅ 0"],["LR = min_lr + (peak_lr − min_lr) × w","បន្ថែមលើ Floor វិជ្ជមាន"],["min_lr = 0.1 × 0.0001 = 0.00001","ជិតសូន្យ ប៉ុន្តែមិនស្មើសូន្យ"]]} /></>,
  quiz: ({f}: {f: number}) => <Q f={f} id="l04" next="l05" en="Learning Rate at progress = 0.5?" kh="ពាក់កណ្ដាលដំណាក់កាល Cosine" prompt="cos(π × 0.5) = 0 →" options={['≈ ពាក់កណ្ដាល Peak · 0.005', '≈ min_lr · 0.00001']} correct={0} />,
  answer: ({f}: {f: number}) => <><Heading f={f} start={at('l05')} en="Midway: About Half the Peak (0.005005)" kh="cos(π/2) = 0" color={theme.a2} />
    <Chart T={theme} draw={1} cosine marker={81} label="≈ 0.005" /></>,
  linear: ({f}: {f: number}) => <><Heading f={f} start={at('l06')} en="Cosine vs Linear Decay" kh="Cosine = teal · Linear = pink (illustrative)" />
    <Chart T={theme} draw={1} cosine linear={ramp(f, at('l06') + dur('l06') * 0.3, at('l06') + dur('l06') * 0.3 + 14)} /></>,
  recap: ({f}: {f: number}) => <><Heading f={f} start={at('l07')} en="A Full Learning-Rate Schedule" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l07')} rows={[{en: 'Linear warmup to the peak', kh: '27 steps', c: theme.a1}, {en: 'Half-cosine toward min_lr', kh: 'smooth decay', c: theme.a2}, {en: 'Next · Gradient clipping', kh: 'មេរៀន D.3', c: theme.a3}]} /></>,
};
export const LessonD2CosineDecay: React.FC = () => <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live captionBudget={46} music={false} topLabel="LESSON D.2 · COSINE DECAY" scenes={scenes} hues={{}} /></>;
