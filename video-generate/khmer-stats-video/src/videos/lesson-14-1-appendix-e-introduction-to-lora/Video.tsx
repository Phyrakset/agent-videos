import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import timeline from './timeline.json';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';

export const compositionId = 'LessonE1IntroductionToLoRA';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {bg0: '#1e0e2a', bg1: '#44205a', ink: '#fdf4ff', dim: '#e6d2f0', a1: '#ff7ad9', a2: '#8fe8ff', a3: '#ffd36b', gold: '#ffd36b', coral: '#ff8f9a', panel: '#2c163c', line: '#8a62a8', motif: 'rings'};
const K = makeKit(timeline as never, theme, 'lesson-14-1-appendix-e-introduction-to-lora');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const B = makeBoards(theme, Panel, Tag);
const Q = ({f, id, next, en, kh, prompt, options, correct}: {f: number; id: string; next: string; en: string; kh: string; prompt: string; options: string[]; correct: number}) => <>
  <Heading f={f} start={at(id)} en={en} kh={kh} />
  <Quiz f={f} snapScale={0.04} prompt={prompt} options={options} correct={correct} showAt={at(id)} thinkId="h01" selectId="h02" revealAt={at(next)} />
  <ThinkRing f={f} id="h01" x={465} y={800} />
</>;
void KH; void ease; void pop; void MONO; void FONT; void ramp; void box;
const Blocks = ({f, s, d, lora}: {f: number; s: number; d: number; lora: boolean}) => {
  const c = ease(ramp(f, s + d * 0.3, s + d * 0.6));
  const blk = (w: number, h: number, col: string, label: string, sub: string) => <div style={{textAlign: 'center', position: 'relative'}}>
    <div style={{width: w, height: h, borderRadius: 14, border: `4px solid ${col}`, background: `${col}22`, display: 'grid', placeItems: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 800, color: col}}>{label}</div>
    <div style={{fontFamily: MONO, fontSize: 21, color: theme.dim, marginTop: 12, position: 'absolute', left: '50%', transform: 'translateX(-50%)', width: 270}}>{sub}</div></div>;
  return <div style={{...box, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, height: 470}}>
    {blk(260, 260, theme.a2, 'W', lora ? '768 × 768 · frozen' : '768 × 768 · base reference')}
    <div style={{fontFamily: FONT, fontSize: 56, color: theme.dim}}>+</div>
    {!lora || c < 0.5 ? <div style={{opacity: lora ? 1 - c * 2 : 1}}>{blk(260, 260, theme.a1, 'ΔW', '768 × 768')}</div>
      : <div style={{display: 'flex', alignItems: 'center', gap: 12, opacity: (c - 0.5) * 2}}>{blk(64, 260, theme.a1, 'A', '768×16')}<div style={{fontFamily: FONT, fontSize: 40, color: theme.dim}}>×</div>{blk(260, 64, theme.a3, 'B', '16×768')}</div>}
  </div>;
};
const V = makeVisuals(theme);
const Read: React.FC<{f:number;id:string;title:string;sub:string;rows:[string,string][]}> = ({f,id,title,sub,rows}) => <><Heading f={f} start={at(id)} en={title} kh={sub}/><B.Steps f={f} s={at(id)} d={75} items={rows}/></>;
const Source: React.FC<{f:number;id:string;title:string;sub:string;image:string;credit:string}> = ({f,id,title,sub,image,credit}) => <><Heading f={f} start={at(id)} en={title} kh={sub}/><V.RealImage f={f} start={at(id)} src={'images/lesson-14-1-appendix-e-introduction-to-lora/'+image} fit="contain" zoom={0} bg="#fff" h={460} caption={credit}/></>;
const scenes = {
 microsoft: ({f}:{f:number}) => <Source f={f} id="r01" title="LoRA Freezes the Original Weights" sub="Hu et al. · Train Matrix តូចដែលបន្ថែមថ្មី" image="microsoft-lora.png" credit="Microsoft · LoRA · official repository" />,
 rankDocs: ({f}:{f:number}) => <Source f={f} id="r02" title="Rank r Controls the Update Size" sub="r ជា Hyperparameter · មិនមែនទំហំ W" image="peft-rank.png" credit="Hugging Face · PEFT · LoRA rank parameter" />,
 shapes: ({f}:{f:number}) => <Read f={f} id="r03" title="Multiply Through a Small Inner Dimension" sub="រូបរាង Schematic · មិនមែន Scale ពិត" rows={[["W:768×768 · A:768×16 · B:16×768","Book ប្រើ Row-vector Convention · x(W+AB)"],["xA: batch×16 → (xA)B: batch×768","rank(AB) ≤ 16 · r កំណត់ដែន Rank"],["Low-rank update: learn added A and B","W ត្រូវ Freeze · មិនមែនជ្រើសកែតែធាតុខ្លះក្នុង W"]]} />,
 countDetails: ({f}:{f:number}) => <Read f={f} id="r04" title="What the 24× Comparison Counts" sub="Illustrative Layer · គ្មាន Bias" rows={[["A:12,288 + B:12,288 = 24,576","768×16 + 16×768"],["Full ΔW:589,824 → ratio24","Trainable Matrix Parameters ក្នុង Layer តែមួយ"],["Not a 24× whole-model speed or memory claim","Base Weights និង Activations នៅតែត្រូវការ"]]} />,
 storage: ({f}:{f:number}) => <Read f={f} id="r05" title="One Base Model, Several Task Adapters" sub="សៀវភៅ ទំព័រ 324" rows={[["Keep W once; save each task's A and B","កុំរក្សា Model ពេញមួយច្បាប់សម្រាប់គ្រប់ Task"],["Load the matching base model plus an adapter","អាចប្ដូរ Customer ឬ Application"],["This appendix: spam classification","LoRA ក៏អាចប្រើសម្រាប់ Instruction Fine-Tuning"]]} />,
 storageDocs: ({f}:{f:number}) => <Source f={f} id="r06" title="Adapter Checkpoints Exclude Base Weights" sub="ត្រូវការទាំង Base Model និង Adapter" image="adapter-storage.png" credit="Hugging Face · PEFT · checkpoint format" />,
 scope: ({f}:{f:number}) => <Read f={f} id="r07" title="Choose Layers, Rank, and Scaling" sub="E.1 ជាផែនទីគំនិត · Implementation នៅ E.4" rows={[["LoRA can target selected or all linear layers","ជម្រើស Layer អាស្រ័យលើ Task និង Configuration"],["Book schematic: xW + xAB","Scaling Factor នឹងត្រូវបានបង្ហាញនៅ E.4"],["The base model still must fit and run","Parameter Efficiency មិនមែនជា Model ពេញតូចជាង 24 ដង"]]} />,

  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson E.1" title="Introduction to LoRA" sub="Fine-tune by training a tiny low-rank part" edition="Appendix E · Parameter-Efficient Fine-Tuning" chips={['W', 'A', 'B']} />,
  what: ({f}: {f: number}) => <><Heading f={f} start={at('l02')} en="LoRA = Low-Rank Adaptation" kh="Train តែផ្នែកតូច · Rank ទាប" />
    <B.Steps f={f} s={at('l02')} d={dur('l02')} items={[['Lo · Low', 'small inner dimension (rank)'], ['R · Rank', 'how many directions we learn'], ['A · Adaptation', 'adapt a pretrained model to new data']]} /></>,
  full: ({f}: {f: number}) => <><Heading f={f} start={at('l03')} en="Full Fine-Tuning: W + ΔW" kh="ΔW ធំស្មើ W" /><Blocks f={f} s={at('l03')} d={dur('l03')} lora={false} /></>,
  lora: ({f}: {f: number}) => <><Heading f={f} start={at('l04')} en="LoRA: W + A·B" kh="Hu et al. · ΔW ≈ AB" color={theme.a1} /><Blocks f={f} s={at('l04')} d={dur('l04')} lora /></>,
  quiz: ({f}: {f: number}) => <Q f={f} id="l05" next="l06" en="Rank 16 on a 768 × 768 Layer: A + B = ?" kh="Parameter សរុប" prompt="768·16 + 16·768 →" options={['24,576', '589,824']} correct={0} />,
  answer: ({f}: {f: number}) => <><Heading f={f} start={at('l06')} en="24× Fewer Trainable Matrix Parameters" kh="One 768 × 768 layer · rank 16 · calculated example" color={theme.a3} />
    <B.Bars f={f} s={at('l06')} d={dur('l06')} digits={0} rows={[['ΔW (full)', 589824], ['A + B (rank 16)', 24576]]} note="589,824 ÷ 24,576 = 24" /></>,
  split: ({f}: {f: number}) => <><Heading f={f} start={at('l07')} en="x(W + AB) = xW + xAB" kh="W ដើមមិនប្រែប្រួល" />
    <B.Pair f={f} s={at('l07')} d={dur('l07')} left={['xW', ['pretrained path', 'weights stay frozen', 'មិនកែ W']]} right={['xAB', ['LoRA path', 'added on the fly', 'trainable · tiny']]} /></>,
  recap: ({f}: {f: number}) => <><Heading f={f} start={at('l08')} en="LoRA in One Picture" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l08')} rows={[{en: 'Replace big ΔW with small A·B', kh: 'low rank', c: theme.a1}, {en: 'Keep W frozen and separate', kh: 'xW + xAB', c: theme.a2}, {en: 'Next · Preparing the dataset', kh: 'មេរៀន E.2', c: theme.a3}]} /></>,
};
export const LessonE1IntroductionToLoRA: React.FC = () => <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live captionBudget={46} music={false} topLabel="LESSON E.1 · INTRODUCTION TO LORA" scenes={scenes} hues={{}} /></>;
