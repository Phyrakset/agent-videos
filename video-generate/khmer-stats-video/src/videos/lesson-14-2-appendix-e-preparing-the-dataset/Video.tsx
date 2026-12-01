import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {MONO, box, makeBoards} from '../appendix-kit/Boards';
import timeline from './timeline.json';
import sound from './sfx-cues.json';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import {makeVisuals} from '../visual-kit/Visuals';

export const compositionId = 'LessonE2PreparingTheDataset';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {bg0: '#17142e', bg1: '#2f2a5e', ink: '#f7f5ff', dim: '#d8d4f2', a1: '#b49cff', a2: '#7fe0c0', a3: '#ffb38a', gold: '#ffd36b', coral: '#ffb38a', panel: '#221e46', line: '#6d66b0', motif: 'paper'};
const K = makeKit(timeline as never, theme, 'lesson-14-2-appendix-e-preparing-the-dataset');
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
  <V.RealImage f={f} start={at(id)} src={'images/lesson-14-2-appendix-e-preparing-the-dataset/' + image} fit="contain" zoom={0} bg="#fff" h={460} caption={credit} />
</>;

void KH; void ease; void pop; void MONO; void FONT; void ramp; void box;

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson E.2" title="Preparing the Dataset" sub="Back to the chapter 6 spam classifier" edition="Appendix E · Parameter-Efficient Fine-Tuning" chips={['spam', 'not spam']} />,
  reuse: ({f}: {f: number}) => <><Heading f={f} start={at('l02')} en="Same Data Pipeline as Chapter 6" kh="LoRA ពីមុននៅចុងជំពូក 6" />
    <B.Steps f={f} s={at('l02')} d={dur('l02')} to={0.6} items={[['Download SMS Spam Collection', 'download_and_unzip_spam_data'], ['Balance spam and not spam', 'create_balanced_dataset'], ['Split train · validation · test', 'random_split'], ['Datasets and data loaders', 'SpamDataset · batch 8']]} /></>,
  listingE1: ({f}: {f: number}) => <Source f={f} id="r01" title="Downloading and Preparing the Dataset" sub="Listing E.1 · SMS Spam Collection" image="listing-e1.png" credit="Source: Sebastian Raschka, Build a Large Language Model (From Scratch), Listing E.1, p. 324" />,
  length: ({f}: {f: number}) => { const s = at('l03'); const lens = [0.55, 1, 0.35, 0.7];
    return <><Heading f={f} start={s} en="Pad Every Message to 120 Tokens" kh="ប្រវែងសារវែងបំផុតក្នុង Training Set" />
      <div style={box}><Panel glow={theme.a1}>{lens.map((l, i) => <div key={i} style={{display: 'flex', marginTop: i ? 16 : 0, height: 50}}>
        <div style={{width: `${l * 100 * ease(ramp(f, s + 10 + i * 8, s + 30 + i * 8))}%`, background: theme.a2, borderRadius: '10px 0 0 10px'}} />
        <div style={{width: `${(1 - l) * 100 * ease(ramp(f, s + 50, s + 70))}%`, background: `${theme.a3}66`, borderRadius: '0 10px 10px 0'}} /></div>)}
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 24, color: theme.dim, marginTop: 14}}><span>tokens</span><span>padding (50256) → 120</span></div></Panel></div></>; },
  listingE2E3: ({f}: {f: number}) => <Source f={f} id="r02" title="PyTorch Datasets & DataLoaders" sub="Listings E.2 & E.3 · SpamDataset & DataLoader" image="listing-e2-e3.png" credit="Source: Sebastian Raschka, Build a Large Language Model (From Scratch), Listings E.2 & E.3, p. 325" />,
  pytorchDocs: ({f}: {f: number}) => <Source f={f} id="r03" title="DataLoader Combines Dataset & Sampler" sub="torch.utils.data · batch_size = 8" image="pytorch-dataloader.png" credit="PyTorch · torch.utils.data.DataLoader · official documentation" />,
  quiz: ({f}: {f: number}) => <Q f={f} id="l04" next="l05" en="Input Batch Shape?" kh="batch_size = 8" prompt="input_batch.shape →" options={['[8, 120]', '[120, 8]']} correct={0} />,
  answer: ({f}: {f: number}) => <><Heading f={f} start={at('l05')} en="[8, 120] Inputs · [8] Labels" kh="សារ 8 × Token 120" color={theme.a2} />
    <div style={box}><Panel glow={theme.a2}><div style={{display: 'grid', gridTemplateColumns: 'repeat(30, 1fr)', gap: 3}}>
      {Array.from({length: 240}).map((_, i) => <div key={i} style={{height: 18, borderRadius: 3, background: theme.a1, opacity: ramp(f, at('l05') + 6 + (i % 30), at('l05') + 16 + (i % 30)) * 0.8}} />)}</div>
      <div style={{fontFamily: MONO, fontSize: 24, color: theme.dim, marginTop: 14}}>8 rows (messages) · 120 columns (tokens) shown as 30 groups of 4</div>
      <div style={{display: 'flex', gap: 8, marginTop: 14}}>{[1, 0, 0, 1, 0, 1, 1, 0].map((v, i) => <div key={i} style={{flex: 1, textAlign: 'center', fontFamily: MONO, fontSize: 26, padding: '6px 0', borderRadius: 8, border: `2px solid ${theme.a3}`}}>{v}</div>)}</div>
      <div style={{fontFamily: FONT, fontSize: 21, color: theme.dim, marginTop: 6}}>labels · values illustrative</div></Panel></div></>,
  counts: ({f}: {f: number}) => <><Heading f={f} start={at('l06')} en="130 · 19 · 38 Batches" kh="Train · Validation · Test" />
    <B.Bars f={f} s={at('l06')} d={dur('l06')} digits={0} rows={[['training batches', 130], ['validation batches', 19], ['test batches', 38]]} /></>,
  recap: ({f}: {f: number}) => <><Heading f={f} start={at('l07')} en="Data Ready for LoRA" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l07')} rows={[{en: 'Chapter 6 spam data, 120 tokens', kh: 'batch 8', c: theme.a1}, {en: 'LoRA also works for chapter 7', kh: 'instruction fine-tuning', c: theme.a2}, {en: 'Next · Initializing the model', kh: 'មេរៀន E.3', c: theme.a3}]} /></>,
};

export const LessonE2PreparingTheDataset: React.FC = () => <>
  <SfxTrack cues={sound.cues as SfxCue[]} />
  <MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} />
  <K.Shell live captionBudget={46} music={false} topLabel="LESSON E.2 · PREPARING THE DATASET" scenes={scenes} hues={{}} />
</>;
