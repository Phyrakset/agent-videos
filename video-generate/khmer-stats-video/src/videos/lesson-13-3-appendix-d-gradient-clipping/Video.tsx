import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import {LRChart} from '../appendix-kit/LRChart';
import timeline from './timeline.json';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';

export const compositionId = 'LessonD3GradientClipping';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {bg0: '#161618', bg1: '#33282a', ink: '#fff7f4', dim: '#e6d6d2', a1: '#ff6f61', a2: '#8fd3ff', a3: '#ffd166', gold: '#ffd166', coral: '#ff6f61', panel: '#241d1f', line: '#8a6a66', motif: 'dashes'};
const K = makeKit(timeline as never, theme, 'lesson-13-3-appendix-d-gradient-clipping');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const B = makeBoards(theme, Panel, Tag);
const Q = ({f, id, next, en, kh, prompt, options, correct}: {f: number; id: string; next: string; en: string; kh: string; prompt: string; options: string[]; correct: number}) => <>
  <Heading f={f} start={at(id)} en={en} kh={kh} />
  <Quiz f={f} snapScale={0.04} prompt={prompt} options={options} correct={correct} showAt={at(id)} thinkId="h01" selectId="h02" revealAt={at(next)} />
  <ThinkRing f={f} id="h01" x={465} y={800} />
</>;
const Chart = (p: React.ComponentProps<typeof LRChart>) => <div style={box}><Panel glow={theme.a1}><LRChart {...p} /></Panel></div>;
void KH; void ease; void pop; void MONO; void FONT; void Chart;
const Arrow = ({f}: {f: number}) => { const s = at('l02'), d = dur('l02'); const shrink = ease(ramp(f, s + d * 0.45, s + d * 0.65)); const len = 360 - 270 * shrink;
  return <div style={box}><Panel glow={theme.a1}><svg width="880" height="420">
    <circle cx="300" cy="230" r="120" fill="none" stroke={theme.a3} strokeWidth="5" strokeDasharray="12 10" />
    <text x="300" y="90" textAnchor="middle" fill={theme.a3} fontSize="26" fontFamily="InterLocal" fontWeight="800">max_norm</text>
    <line x1="300" y1="230" x2={300 + len} y2="230" stroke={shrink > 0.5 ? theme.a2 : theme.a1} strokeWidth="10" />
    <polygon points={`${300 + len},210 ${330 + len},230 ${300 + len},250`} fill={shrink > 0.5 ? theme.a2 : theme.a1} />
    <text x="320" y="300" fill={theme.dim} fontSize="24" fontFamily="InterLocal">gradient · illustrative</text></svg></Panel></div>; };
const Mat = ({f, s, vals, c}: {f: number; s: number; vals: string[]; c: string}) =>
  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, width: 300}}>{vals.map((v, i) => <div key={i} style={{height: 90, borderRadius: 14, border: `3px solid ${c}`, display: 'grid', placeItems: 'center',
    fontFamily: MONO, fontSize: 36, fontWeight: 700, transform: `scale(${f < s + i * 6 ? 0 : pop(f, s + i * 6)})`}}>{v}</div>)}</div>;
const V = makeVisuals(theme);
const Read: React.FC<{f:number;id:string;title:string;sub:string;rows:[string,string][]}> = ({f,id,title,sub,rows}) => <><Heading f={f} start={at(id)} en={title} kh={sub}/><B.Steps f={f} s={at(id)} d={75} items={rows}/></>;
const Source: React.FC<{f:number;id:string;title:string;sub:string;image:string;credit:string}> = ({f,id,title,sub,image,credit}) => <><Heading f={f} start={at(id)} en={title} kh={sub}/><V.RealImage f={f} start={at(id)} src={'images/lesson-13-3-appendix-d-gradient-clipping/'+image} fit="contain" zoom={0} bg="#fff" h={460} caption={credit}/></>;
const scenes = {
 normDocs: ({f}:{f:number}) => <Source f={f} id="r01" title="One Norm Across All Parameter Gradients" sub="ដូចជា Gradient ត្រូវបានតភ្ជាប់ជាវ៉ិចទ័រមួយ" image="total-norm.png" credit="PyTorch · get_total_norm" />,
 clipDocs: ({f}:{f:number}) => <Source f={f} id="r02" title="PyTorch Changes Gradients In Place" sub="norm_type=2 · max_norm=1.0" image="clip-api.png" credit="PyTorch · clip_grad_norm_" />,
 backwardDocs: ({f}:{f:number}) => <Source f={f} id="r03" title="backward() Accumulates into .grad" sub="ត្រូវ Reset Gradient មុន Batch ថ្មី" image="backward.png" credit="PyTorch · Tensor.backward" />,
 workflow: ({f}:{f:number}) => <Read f={f} id="r04" title="Compute, Inspect, Clip, Then Update" sub="ដំណើរការក្នុង Training Loop" rows={[["zero_grad() → loss → backward()","Gradient ត្រូវបានរក្សាទុកក្នុង parameter.grad"],["Inspect non-None .grad tensors","flatten() → max() → largest positive value"],["clip_grad_norm_ → optimizer.step()","Clip Gradient មុនពេល Update Parameter"]]} />,
 limits: ({f}:{f:number}) => <Read f={f} id="r05" title="Norm, Components, and Actual Updates" sub="កុំច្រឡំតម្លៃធំបំផុតជាមួយ Norm" rows={[["G=[[1,2],[2,4]] → norm 5 → norm 1","គុណគ្រប់ធាតុដោយសមាមាត្រដូចគ្នា"],["Already below threshold? Leave it unchanged","PyTorch ប្រើ epsilon: Norm អាចទាបជាង 1 បន្តិច"],["Optimizer and LR also shape the update","Gradient bound មិនមែនជាដែនកំណត់ AdamW Update ផ្ទាល់"]]} />,
 edition: ({f}:{f:number}) => <Read f={f} id="r06" title="Two Source Runs, Different Components" sub="លទ្ធផលអាស្រ័យលើ Run · មិនមែន Norm" rows={[["2024 print: 0.0411 → 0.0185","ទំព័រ 319 · ក្រោយ Clipping"],["Current notebook (MPS): 0.0446 → 0.0201","Narration ប្រើតម្លៃពី Notebook នេះ"],["Threshold 1 applies to total L2 norm","មិនមែនកាត់តម្លៃនីមួយៗទៅ 1 ទេ"]]} />,

  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson D.3" title="Gradient Clipping" sub="Rescale gradients while preserving direction" edition="Appendix D · Bells and Whistles for Training" chips={['L2 norm', 'max_norm=1.0']} />,
  idea: ({f}: {f: number}) => <><Heading f={f} start={at('l02')} en="Too-Long Gradients Are Scaled Back" kh="L2 Norm = √(Σ x²)" /><Arrow f={f} /></>,
  example: ({f}: {f: number}) => { const s = at('l03'), d = dur('l03'); return <><Heading f={f} start={s} en="‖G‖₂ = √(1 + 4 + 4 + 16) = √25 = 5" kh="G = [[1, 2], [2, 4]]" />
    <div style={{...box, display: 'flex', alignItems: 'center', gap: 40}}><Panel glow={theme.a1} style={{padding: 30}}><Mat f={f} s={s + 8} vals={['1', '2', '2', '4']} c={theme.a1} /></Panel>
      <div style={{fontFamily: MONO, fontSize: 36, lineHeight: 1.8, opacity: ramp(f, s + d * 0.35, s + d * 0.5)}}>1² + 2² + 2² + 4²<br />= 25<br /><span style={{color: theme.a3, fontWeight: 800, opacity: ramp(f, s + d * 0.7, s + d * 0.8)}}>√25 = 5</span></div></div></>; },
  quiz: ({f}: {f: number}) => <Q f={f} id="l04" next="l05" en="Norm 5, max_norm 1: Scale by?" kh="សាកទាយ" prompt="max_norm / ‖G‖₂ →" options={['× 1/5', '× 1/25']} correct={0} />,
  answer: ({f}: {f: number}) => { const s = at('l05'); return <><Heading f={f} start={s} en="G′ = G / 5 · New Norm = 1" kh="1/5 · 2/5 · 2/5 · 4/5" color={theme.a2} />
    <div style={{...box, display: 'flex', alignItems: 'center', gap: 40}}><Panel glow={theme.a2} style={{padding: 30}}><Mat f={f} s={s + 10} vals={['1/5', '2/5', '2/5', '4/5']} c={theme.a2} /></Panel>
      <div style={{fontFamily: MONO, fontSize: 32, lineHeight: 1.8, opacity: ramp(f, s + 40, s + 52)}}>(1 + 4 + 4 + 16) / 25<br />= 1 ✓</div></div></>; },
  real: ({f}: {f: number}) => <><Heading f={f} start={at('l06')} en="Notebook Run: Largest Positive Gradient Shrinks" kh="clip_grad_norm_(…, max_norm=1.0)" />
    <B.Bars f={f} s={at('l06')} d={dur('l06')} digits={4} rows={[['before clipping', 0.0446], ['after clipping', 0.0201]]} note="max positive component, not L2 norm · notebook MPS run" /></>,
  recap: ({f}: {f: number}) => <><Heading f={f} start={at('l07')} en="Clipping Bounds the Gradient Norm" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l07')} rows={[{en: 'Compute the L2 norm', kh: '√(sum of squares)', c: theme.a1}, {en: 'If above max_norm: scale by max_norm / norm', kh: '× 1/5 in the example', c: theme.a2}, {en: 'Next · The modified training function', kh: 'មេរៀន D.4', c: theme.a3}]} /></>,
};
export const LessonD3GradientClipping: React.FC = () => <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live captionBudget={46} music={false} topLabel="LESSON D.3 · GRADIENT CLIPPING" scenes={scenes} hues={{}} /></>;
