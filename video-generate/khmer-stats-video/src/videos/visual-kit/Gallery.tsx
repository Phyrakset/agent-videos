import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {loadFonts} from '../../fonts';
import {FONT, KH, Theme} from '../comparison-kit/Kit';
import {makeVisuals} from './Visuals';

/** Reference gallery of the visual kit (not a lesson). Render: node scripts/video-method/visual-kit-gallery.mjs */
export const GALLERY_SECTION = 90;
const T: Theme = {bg0: '#101820', bg1: '#1d3140', ink: '#f4f7fb', dim: '#c6d3df', a1: '#ffcf5a', a2: '#6fd3ff', a3: '#ff8fa8',
  gold: '#ffcf5a', coral: '#ff8fa8', panel: '#16283a', line: '#4f6d8a', motif: 'grid'};
const V = makeVisuals(T);

type S = {name: string; en: string; kh: string; el: (f: number, s: number) => React.ReactNode};
export const SECTIONS: S[] = [
  {name: 'RealImage', en: 'RealImage: a Licensed Photo with Credit', kh: 'រូបថតពិត មានប្រភព និងអាជ្ញាប័ណ្ណ', el: (f, s) =>
    <V.RealImage f={f} start={s} src="images/visual-kit-gallery/gpu.jpg" credit="William Hook, CC BY-SA 2.0, via Flickr (Openverse)"
      focus={{x: 0.12, y: 0.2, w: 0.5, h: 0.55, at: 20, label: 'GPU chip area'}} />},
  {name: 'BookExcerpt', en: 'RealImage: a Cited Figure From the Book', kh: 'រូបពីសៀវភៅ មានការដកស្រង់ប្រភព', el: (f, s) =>
    <V.RealImage f={f} start={s} src="images/visual-kit-gallery/fig-7-4.png" fit="contain" bg="#ffffff" zoom={0.02}
      credit="Raschka, Build a Large Language Model (From Scratch), Fig. 7.4, p. 208" focus={{x: 0.17, y: 0.36, w: 0.4, h: 0.45, at: 20, label: 'Alpaca style'}} />},
  {name: 'FlowSteps', en: 'FlowSteps: How Instruction Data Becomes Training Input', kh: 'ដំណើរការ ជាជំហាន', el: (f, s) =>
    <V.FlowSteps f={f} start={s} active={2} steps={[
      {en: 'Load JSON entries', kh: 'ផ្ទុកទិន្នន័យ', sub: '1,100 entries'},
      {en: 'Apply prompt template', kh: 'ដាក់ទម្រង់ Alpaca'},
      {en: 'Tokenize', kh: 'បំបែកជា Token', sub: 'tiktoken GPT-2'},
      {en: 'Batch + pad', kh: 'ដាក់ជា Batch'}]} />},
  {name: 'Layers', en: 'Layers: GPT Model Architecture Stack', kh: 'រចនាសម្ព័ន្ធជាន់ៗ', el: (f, s) =>
    <V.Layers f={f} start={s} highlight={2} repeat={{index: 2, label: '× 12'}} layers={[
      {en: 'Token + Positional Embedding', kh: 'បំប្លែង Token ទៅជាលេខ'},
      {en: 'Dropout'}, {en: 'Transformer Block', kh: 'Attention + Feed Forward'},
      {en: 'Final LayerNorm'}, {en: 'Output Head', kh: 'ទស្សន៍ទាយ Token បន្ទាប់'}]} />},
  {name: 'Tree', en: 'Tree: Three Ways to Fine-Tune an LLM', kh: 'មែកធាងគំនិត', el: (f, s) =>
    <V.Tree f={f} start={s} root={{en: 'Fine-Tuning', kh: 'ការបង្ហាត់បន្ថែម'}} kids={[
      {en: 'Classification', kh: 'ចាត់ថ្នាក់អត្ថបទ'}, {en: 'Instruction', kh: 'ធ្វើតាមការណែនាំ'}, {en: 'LoRA', kh: 'បង្ហាត់ផ្នែកតូច'}]} />},
  {name: 'Compare', en: 'Compare: Alpaca vs Phi-3 Prompt Style', kh: 'ប្រៀបធៀបពីរខាង', el: (f, s) =>
    <V.Compare f={f} start={s} left="Alpaca" right="Phi-3" winner="right" rows={[
      ['មានផ្នែក ### Instruction', 'ប្រើ <|user|>'], ['វែងជាង', 'ខ្លីជាង'], ['ងាយអានសម្រាប់មនុស្ស', 'Token តិចជាង']]} />},
  {name: 'BarChart', en: 'BarChart: Dataset Split (1,100 Entries)', kh: 'តារាងស្ទង់ ចំនួនពិត', el: (f, s) =>
    <V.BarChart f={f} start={s} highlight={0} bars={[{label: 'Train 85%', value: 935}, {label: 'Test 10%', value: 110}, {label: 'Validation 5%', value: 55}]} />},
  {name: 'LineChart', en: 'LineChart: Training Loss Goes Down', kh: 'ក្រាបបន្ទាត់', el: (f, s) =>
    <V.LineChart f={f} start={s} points={[3.9, 2.6, 1.9, 1.4, 1.1, 0.9]} labels={['0', '1', '2', '3', '4', '5']} mark={5}
      yLabel="Loss" xLabel="Epoch" note="ឧទាហរណ៍បង្ហាញ · illustration" />},
  {name: 'Matrix', en: 'Matrix: Attention Weights per Token', kh: 'តារាងទម្ងន់ Attention', el: (f, s) =>
    <V.Matrix f={f} start={s} rows={['Your', 'journey', 'starts']} cols={['Your', 'journey', 'starts']} highlight={[[1, 1]]}
      values={[[1, 0, 0], [0.45, 0.55, 0], [0.3, 0.33, 0.37]]} />},
  {name: 'KeyPoint', en: 'KeyPoint: The One Idea to Remember', kh: 'ចំណុចសំខាន់', el: (f, s) =>
    <V.KeyPoint f={f} start={s} en="Instruction fine-tuning teaches the model to follow requests"
      kh="យើងបង្ហាត់ Model ឱ្យធ្វើតាមការណែនាំ មិនមែនគ្រាន់តែបន្តអត្ថបទ" example='"Rewrite this sentence…" → answer' />},
  {name: 'CodeCard', en: 'CodeCard: The Exact Code From the Source', kh: 'កូដពិតពីប្រភព', el: (f, s) =>
    <V.CodeCard f={f} start={s} title="format_input.py" hl={[4, 5]} credit="rasbt/LLMs-from-scratch, ch07" code={`def format_input(entry):
    instruction_text = (
        f"Below is an instruction ..."
        f"\\n\\n### Instruction:\\n{entry['instruction']}")
    input_text = f"\\n\\n### Input:\\n{entry['input']}" \\
        if entry["input"] else ""
    return instruction_text + input_text`} />},
];

export const VisualKitGallery: React.FC = () => {
  loadFonts();
  const f = useCurrentFrame();
  const i = Math.min(SECTIONS.length - 1, Math.floor(f / GALLERY_SECTION)), s = i * GALLERY_SECTION, sec = SECTIONS[i];
  return <AbsoluteFill style={{background: `linear-gradient(160deg, ${T.bg0}, ${T.bg1})`}}>
    <div style={{position: 'absolute', top: 100, left: 64, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: T.a2, letterSpacing: 2}}>VISUAL KIT · {i + 1}/{SECTIONS.length}</div>
    <div style={{position: 'absolute', top: 178, left: 64, right: 64}}>
      <div style={{fontFamily: FONT, fontSize: 48, lineHeight: 1.18, fontWeight: 800, color: T.a1}}>{sec.en}</div>
      <div style={{fontFamily: KH, fontSize: 30, lineHeight: 1.6, color: T.ink, marginTop: 8}}>{sec.kh}</div>
    </div>
    {sec.el(f, s + 4)}
    <div style={{position: 'absolute', top: 1420, left: 64, right: 64, height: 150, borderTop: `2px dashed ${T.line}`, fontFamily: KH, fontSize: 26,
      color: T.dim, paddingTop: 16}}>Presenter (y 985–1405) and captions (y 1420–1570) stay clear of the stage.</div>
  </AbsoluteFill>;
};
