import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import {LRChart} from './LRChart';
import timeline from './timeline.json';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';

export const compositionId = 'LessonD1LearningRateWarmup';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {bg0: '#24122a', bg1: '#5a2a3a', ink: '#fff6f2', dim: '#f0d6d8', a1: '#ffb35c', a2: '#9fe7ff', a3: '#ff8fa8', gold: '#ffd77a', coral: '#ff8fa8', panel: '#341a30', line: '#a3707f', motif: 'waves'};
const K = makeKit(timeline as never, theme, 'lesson-13-1-appendix-d-learning-rate-warmup');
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
const Source: React.FC<{f:number;id:string;title:string;sub:string;image:string;credit:string}> = ({f,id,title,sub,image,credit}) => <><Heading f={f} start={at(id)} en={title} kh={sub}/><V.RealImage f={f} start={at(id)} src={'images/lesson-13-1-appendix-d-learning-rate-warmup/'+image} fit="contain" zoom={0} bg="#fff" h={460} caption={credit}/></>;
const scenes = {
 hf: ({f}:{f:number}) => <Source f={f} id="r01" title="Warmup, Then a Constant Learning Rate" sub="API starts at 0 · សៀវភៅនេះចាប់ផ្តើមពី 0.0001" image="hf-warmup-definition.png" credit="Hugging Face · Transformers · constant schedule with warmup" />,
 context: ({f}:{f:number}) => <Read f={f} id="r02" title="Reuse the Chapter 5 Setup" sub="Model និង Data Loader ដដែល" rows={[["GPT_CONFIG_124M · context length 256","Model ពីជំពូក 5"],["The Verdict · batch size 2","90 % train · 10 % validation"],["Schedule demonstration","គ្មានលទ្ធផល Benchmark ថ្មីនៅទីនេះ"]]} />,
 docs: ({f}:{f:number}) => <Source f={f} id="r03" title="Linear Learning-Rate Scheduling" sub="PyTorch API comparison · សៀវភៅគណនាក្នុង Loop ដោយខ្លួនឯង" image="linear-lr-summary.png" credit="docs.pytorch.org · LinearLR" />,
 printFigure: ({f}:{f:number}) => <Source f={f} id="r04" title="Check the Figure Against the Calculation" sub="Print caption: 20 (leftover) · Notebook: 27 ត្រឹមត្រូវ" image="fig-d-1.png" credit="Raschka · Build a Large Language Model (From Scratch) · Fig. D.1 · p. 316" />,
 optimizer: ({f}:{f:number}) => <Read f={f} id="r05" title="Apply and Record One LR Each Step" sub="គំនូសតាងនេះបង្ហាញ Schedule មិនមែនលទ្ធផល Training" rows={[["Increment = (0.01 − 0.0001) ÷ 27","≈ 0.0003667 ក្នុងមួយជំហាន"],["Set LR for every optimizer parameter group","កត់ត្រា LR សម្រាប់គូរគំនូសតាង"],["Template omits loss and weight updates","AdamW · weight decay 0.1; មិនមែន Full Training Loop"]]} />,
 boundary: ({f}:{f:number}) => <Read f={f} id="r06" title="Read the Zero-Based Step Index" sub="ជំហានចាប់ផ្តើមពីលេខ 0" rows={[["Index 0 → LR 0.0001","Index 26 → LR ≈ 0.0096333"],["Index 27 → LR 0.01","Batch ទី 28 · Peak ដំបូង"],["Indices 27–134 stay at the peak","135 Batch សរុប · D.2 បន្ថែម Cosine Decay"]]} />,

  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson D.1" title="Learning Rate Warmup" sub="Start small, then climb to the peak" edition="Appendix D · Bells and Whistles for Training" chips={['warmup', 'cosine', 'clipping']} />,
  why: ({f}: {f: number}) => <><Heading f={f} start={at('l02')} en="Why Warm Up the Learning Rate?" kh="Update ដំបូងធំពេក → មិនស្ថិរ" />
    <B.Pair f={f} s={at('l02')} d={dur('l02')} choose="right" at={0.5} left={['Full LR at step 0', ['large first updates', 'risk of unstable training', 'illustrative']]} right={['Warmup', ['tiny LR first', 'climb gradually to peak_lr', 'ឡើងបន្តិចម្ដងៗ']]} /></>,
  setup: ({f}: {f: number}) => <><Heading f={f} start={at('l03')} en="Settings From the Notebook" kh="GPT Model + Data Loader ពីជំពូក 5" />
    <B.Steps f={f} s={at('l03')} d={dur('l03')} items={[['initial_lr = 0.0001', 'start'], ['peak_lr = 0.01', 'maximum'], ['n_epochs = 15', '9 batches per epoch']]} /></>,
  share: ({f}: {f: number}) => { const s = at('l04'), d = dur('l04'); const m = ease(ramp(f, s + d * 0.5, s + d * 0.8));
    return <><Heading f={f} start={s} en="Book Guidance: 0.1 %–20 % of Steps" kh="យើងជ្រើស 20 %" />
      <div style={box}><Panel glow={theme.a1} style={{padding: '40px 30px'}}>
        <div style={{position: 'relative', height: 40, borderRadius: 20, background: '#ffffff18'}}>
          <div style={{position: 'absolute', left: '0.5%', width: `${99.5 * ramp(f, s + 10, s + d * 0.4)}%`, top: 0, bottom: 0, borderRadius: 20, background: `linear-gradient(90deg, ${theme.a2}, ${theme.a1})`}} />
          <div style={{position: 'absolute', left: `calc(${m * 100}% - 20px)`, top: -14, width: 40, height: 68, borderRadius: 12, background: theme.ink, opacity: m > 0 ? 1 : 0}} /></div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 30, fontWeight: 800, marginTop: 20}}><span style={{color: theme.a2}}>0.1 %</span><span style={{color: theme.a1}}>20 %</span></div>
      </Panel></div></>; },
  quiz: ({f}: {f: number}) => <Q f={f} id="l05" next="l06" en="9 Batches × 15 Epochs → 20 % = ?" kh="warmup_steps" prompt="int(0.2 × total_steps) →" options={['27 steps', '30 steps']} correct={0} />,
  answer: ({f}: {f: number}) => <><Heading f={f} start={at('l06')} en="135 Steps × 20 % = 27 Warmup Steps" kh="Notebook prints 27" color={theme.a1} />
    <B.Big f={f} s={at('l06')} value={27} label="warmup_steps" sub="9 × 15 = 135 · int(0.2 × 135) = 27" /></>,
  ramp: ({f}: {f: number}) => <><Heading f={f} start={at('l07')} en="Linear Ramp, Then Hold at the Peak" kh="≈ +0.0003667 ក្នុងមួយជំហាន" />
    <Chart T={theme} draw={ease(ramp(f, at('l07') + 6, at('l07') + dur('l07') * 0.7))} cosine={false} marker={27} label="peak 0.01" /></>,
  recap: ({f}: {f: number}) => <><Heading f={f} start={at('l08')} en="What Comes After Warmup?" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l08')} rows={[{en: 'Start at initial_lr, climb to peak_lr', kh: '0.0001 → 0.01', c: theme.a1}, {en: '27 warmup steps of 135', kh: 'lr_increment = Δ / warmup_steps', c: theme.a2}, {en: 'Next · Cosine decay', kh: 'មេរៀន D.2', c: theme.a3}]} /></>,
};
export const LessonD1LearningRateWarmup: React.FC = () => <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-calm" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live={false} music={false} topLabel="LESSON D.1 · LEARNING RATE WARMUP" scenes={scenes} hues={{}} /></>;
