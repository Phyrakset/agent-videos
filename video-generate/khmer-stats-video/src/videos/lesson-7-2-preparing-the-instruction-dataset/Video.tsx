import React from 'react';
import {Img, staticFile} from 'remotion';
import {MusicBed, SfxTrack, speechSpans, type SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson72PreparingTheInstructionDataset';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#10241e', bg1: '#1f4236', ink: '#f2fbf4', dim: '#cfe6d8', a1: '#ffc36b',
  a2: '#7fe3c0', a3: '#ff9a8a', gold: '#ffc36b', coral: '#ff9a8a',
  panel: '#173229', line: '#5f9a82', motif: 'grid',
};
const K = makeKit(timeline as never, theme, 'lesson-7-2-preparing-the-instruction-dataset');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const MONO = "'Consolas', 'DejaVu Sans Mono', monospace";
const box: React.CSSProperties = {position: 'absolute', top: 430, left: 64, right: 64};
const PRE = 'Below is an instruction that describes a task. Write a response that appropriately completes the request.';

const Line: React.FC<{k: string; v: string; c: string; glow?: number}> = ({k, v, c, glow = 0}) =>
  <div style={{fontFamily: MONO, fontSize: 26, lineHeight: 1.45, padding: '2px 8px', borderRadius: 8, background: `rgba(255,154,138,${0.3 * glow})`}}>
    <span style={{color: c}}>'{k}'</span><span style={{color: theme.dim}}>: </span><span style={{color: theme.ink}}>{v}</span>
  </div>;

const Dataset = ({f}: {f: number}) => {
  const s = at('l02'), d = dur('l02');
  const n = Math.round(1100 * ease(ramp(f, s + 10, s + Math.round(d * 0.4))));
  const keys: [string, string][] = [['instruction', theme.a1], ['input', theme.a2], ['output', theme.a3]];
  return <>
    <Heading f={f} start={s} en="The Instruction Dataset: 1,100 Examples" kh="ឯកសារ JSON · Dictionary មួយក្នុងមួយឧទាហរណ៍" />
    <div style={box}>
      <Panel glow={theme.a2}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
          <div style={{width: 130, height: 160, borderRadius: 16, border: `4px solid ${theme.a2}`, display: 'grid', placeItems: 'center',
            fontFamily: FONT, fontWeight: 800, fontSize: 30, color: theme.a2, background: '#ffffff0a'}}>JSON</div>
          <div>
            <div style={{fontFamily: MONO, fontSize: 26, color: theme.dim}}>instruction-data.json</div>
            <div style={{fontFamily: FONT, fontSize: 88, fontWeight: 800, color: theme.ink, lineHeight: 1.05}}>{n.toLocaleString('en-US')}</div>
            <div style={{fontFamily: KH, fontSize: 27, color: theme.dim}}>entries · ឧទាហរណ៍</div>
          </div>
        </div>
      </Panel>
      <div style={{display: 'flex', gap: 16, marginTop: 26, justifyContent: 'center'}}>
        {keys.map(([k, c], i) => {
          const st = s + Math.round(d * 0.55) + i * 12;
          return <div key={k} style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, padding: '14px 22px', borderRadius: 16, border: `3px solid ${c}`, color: c,
            background: `${c}18`, transform: `scale(${f < st ? 0 : pop(f, st)})`}}>'{k}'</div>;
        })}
      </div>
    </div>
  </>;
};

const Entries = ({f}: {f: number}) => {
  const s = at('l03'), d = dur('l03');
  const second = s + Math.round(d * 0.58);
  const pulse = f > second + 20 ? 0.5 + 0.5 * Math.sin((f - second) / 5) : 0;
  return <>
    <Heading f={f} start={s} en="Two Real Entries: With and Without Input" kh="ធាតុលេខ 50 និង 999" />
    <div style={box}>
      <div style={{opacity: ramp(f, s + 8, s + 20)}}>
        <Panel glow={theme.a1} style={{padding: '16px 20px'}}>
          <Tag c={theme.a1}>data[50]</Tag>
          <div style={{marginTop: 8}}>
            <Line k="instruction" v="'Identify the correct spelling of the following word.'" c={theme.a1} />
            <Line k="input" v="'Ocassion'" c={theme.a2} />
            <Line k="output" v={`"The correct spelling is 'Occasion.'"`} c={theme.a3} />
          </div>
        </Panel>
      </div>
      <div style={{marginTop: 20, opacity: ramp(f, second, second + 12), transform: `translateY(${(1 - ease(ramp(f, second, second + 14))) * 40}px)`}}>
        <Panel glow={theme.a2} style={{padding: '16px 20px'}}>
          <Tag c={theme.a2}>data[999]</Tag>
          <div style={{marginTop: 8}}>
            <Line k="instruction" v={`"What is an antonym of 'complicated'?"`} c={theme.a1} />
            <Line k="input" v="''  ← empty" c={theme.a2} glow={pulse} />
            <Line k="output" v={`"An antonym of 'complicated' is 'simple'."`} c={theme.a3} />
          </div>
        </Panel>
      </div>
    </div>
  </>;
};

const Formats = ({f}: {f: number}) => {
  const s = at('l04'), d = dur('l04');
  const badge = s + Math.round(d * 0.62);
  const card = (title: string, c: string, lines: string[], st: number, chosen: boolean) =>
    <div style={{flex: 1, opacity: ramp(f, st, st + 12), transform: `translateY(${(1 - ease(ramp(f, st, st + 14))) * 40}px) scale(${chosen && f >= badge ? 1.03 : 1})`}}>
      <Panel glow={c} style={{padding: '16px 16px', minHeight: 420, opacity: !chosen && f >= badge ? 0.55 : 1}}>
        <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: c}}>{title}</div>
        {lines.map(l => <div key={l} style={{fontFamily: MONO, fontSize: 21, lineHeight: 1.4, color: l.startsWith('#') || l.startsWith('<') ? c : theme.ink, marginTop: 8}}>{l}</div>)}
        {chosen && <div style={{marginTop: 14, transform: `scale(${f < badge ? 0 : pop(f, badge)})`, transformOrigin: 'left center'}}><Tag c={theme.a1}>✓ used in this chapter</Tag></div>}
      </Panel>
    </div>;
  return <>
    <Heading f={f} start={s} en="Prompt Styles: Alpaca vs Phi-3" kh="ជំពូកនេះប្រើ Alpaca Style" />
    <div style={{...box, display: 'flex', gap: 18}}>
      {card('Alpaca', theme.a1, ['Below is an instruction that describes a task…', '### Instruction:', 'Identify the correct spelling…', '### Input:', 'Ocassion', '### Response:', "The correct spelling is 'Occasion.'"], s + 10, true)}
      {card('Phi-3', theme.a2, ['<|user|>', "Identify the correct spelling of the following word: 'Ocassion'", '<|assistant|>', "The correct spelling is 'Occasion'."], s + 26, false)}
    </div>
  </>;
};

const Template = ({f}: {f: number}) => {
  const s = at('l05'), d = dur('l05');
  const blocks: [string, string, string][] = [
    [PRE, theme.dim, 'preamble'],
    ['### Instruction:\nIdentify the correct spelling of the following word.', theme.a1, ''],
    ['### Input:\nOcassion', theme.a2, ''],
    ["### Response:\nThe correct spelling is 'Occasion.'", theme.a3, ''],
  ];
  const brk = s + Math.round(d * 0.6);
  return <>
    <Heading f={f} start={s} en="Building the Alpaca Prompt for Entry 50" kh="format_input + Response" />
    <div style={{...box, display: 'flex', gap: 14}}>
      <div style={{flex: 1}}>
        {blocks.map(([text, c], i) => {
          const st = s + 10 + i * Math.round(d * 0.11);
          const t = f < st ? 0 : pop(f, st);
          return <div key={i} style={{marginBottom: 12, padding: '10px 16px', borderRadius: 14, border: `2px solid ${c}`, background: '#ffffff0c',
            fontFamily: MONO, fontSize: 23, lineHeight: 1.4, whiteSpace: 'pre-wrap', color: i === 0 ? theme.dim : theme.ink,
            transform: `translateY(${(1 - t) * -60}px)`, opacity: Math.min(1, t)}}>{text}</div>;
        })}
      </div>
      <div style={{width: 150, flex: 'none', position: 'relative', opacity: ramp(f, brk, brk + 12)}}>
        <div style={{position: 'absolute', top: 0, height: 288, left: 0, width: 18, border: `4px solid ${theme.a1}`, borderLeft: 'none', borderRadius: '0 14px 14px 0'}} />
        <div style={{position: 'absolute', top: 112, left: 26, width: 124, fontFamily: MONO, fontSize: 21, lineHeight: 1.3, fontWeight: 700, color: theme.a1}}>format_<br />input()</div>
        <div style={{position: 'absolute', top: 300, height: 90, left: 0, width: 18, border: `4px solid ${theme.a3}`, borderLeft: 'none', borderRadius: '0 14px 14px 0'}} />
        <div style={{position: 'absolute', top: 316, left: 26, width: 124, fontFamily: FONT, fontSize: 21, lineHeight: 1.25, fontWeight: 800, color: theme.a3}}>target to learn</div>
      </div>
    </div>
  </>;
};

const Answer = ({f}: {f: number}) => {
  const s = at('l07');
  const strike = ease(ramp(f, s + 18, s + 34));
  const collapse = ease(ramp(f, s + 40, s + 58));
  return <>
    <Heading f={f} start={s} en="Empty Input → No “### Input:” Section" kh="format_input លុបផ្នែក Input ចោល" color={theme.a2} />
    <div style={box}>
      <Panel glow={theme.a2} style={{padding: '18px 20px'}}>
        <Tag c={theme.a2}>Formatted prompt · data[999]</Tag>
        <div style={{fontFamily: MONO, fontSize: 23, lineHeight: 1.42, color: theme.dim, marginTop: 12}}>{PRE}</div>
        <div style={{fontFamily: MONO, fontSize: 25, lineHeight: 1.42, marginTop: 12, whiteSpace: 'pre-wrap'}}><span style={{color: theme.a1}}>### Instruction:</span>{"\nWhat is an antonym of 'complicated'?"}</div>
        <div style={{overflow: 'hidden', height: 74 * (1 - collapse), marginTop: 12 * (1 - collapse)}}>
          <div style={{position: 'relative', fontFamily: MONO, fontSize: 25, padding: '6px 12px', borderRadius: 10, border: `2px dashed ${theme.a3}`, color: theme.a3, opacity: 1 - collapse * 0.6}}>
            ### Input: (empty)
            <div style={{position: 'absolute', left: 8, top: '50%', height: 4, width: `${strike * 95}%`, background: theme.a3}} />
          </div>
        </div>
        <div style={{fontFamily: MONO, fontSize: 25, lineHeight: 1.42, marginTop: 12, whiteSpace: 'pre-wrap'}}><span style={{color: theme.a3}}>### Response:</span>{"\nAn antonym of 'complicated' is 'simple'."}</div>
      </Panel>
    </div>
  </>;
};

const Split = ({f}: {f: number}) => {
  const s = at('l08'), d = dur('l08');
  const parts: [string, number, string, string][] = [['Training', 935, '85 %', theme.a2], ['Test', 110, '10 %', theme.a1], ['Validation', 55, '5 % (rest)', theme.a3]];
  const grow = (i: number) => ease(ramp(f, s + 12 + i * Math.round(d * 0.2), s + 30 + i * Math.round(d * 0.2)));
  const counts = s + Math.round(d * 0.7);
  return <>
    <Heading f={f} start={s} en="Split 1,100 Entries: Train · Test · Validation" kh="បែងចែកតាមលំដាប់ក្នុង Code" />
    <div style={box}>
      <Panel glow={theme.line}>
        <div style={{display: 'flex', height: 90, borderRadius: 16, overflow: 'hidden', background: '#ffffff10'}}>
          {parts.map(([name, n, , c], i) => <div key={name} style={{width: `${(n / 1100) * 100 * grow(i)}%`, background: c}} />)}
        </div>
        {parts.map(([name, n, pct, c], i) => <div key={name} style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 20, opacity: grow(i)}}>
          <div style={{width: 18, height: 18, borderRadius: 4, background: c}} />
          <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: c, width: 230}}>{name}</div>
          <div style={{fontFamily: FONT, fontSize: 30, color: theme.dim, width: 190}}>{pct}</div>
          <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, transform: `scale(${f < counts + i * 8 ? 0 : pop(f, counts + i * 8)})`}}>{n}</div>
        </div>)}
        <div style={{fontFamily: MONO, fontSize: 21, color: theme.dim, marginTop: 18}}>int(1100×0.85)=935 · int(1100×0.1)=110 · 1100−935−110=55</div>
      </Panel>
    </div>
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 7.2" title="Preparing the Instruction Dataset"
    sub="Supervised instruction fine-tuning data, step by step" edition="Chapter 7 · Stage 1"
    chips={['instruction', 'input', 'output']} />,
  dataset: Dataset,
  source: ({f}: {f: number}) => <>
    <Heading f={f} start={at('h03')} en="Get the Author's Instruction Dataset" kh="instruction-data.json · Chapter 7" />
    <div style={{position: 'absolute', left: 64, right: 64, top: 400, opacity: ramp(f, at('h03'), at('h03') + 12)}}>
      <Img src={staticFile('images/lesson-7-2-preparing-the-instruction-dataset/instruction-data-source.png')} style={{width: '100%', height: 480, objectFit: 'contain'}} />
      <div style={{fontFamily: MONO, fontSize: 25, color: theme.a2, marginTop: 20}}>Download once → json.load(file) → len(data) = 1100</div>
      <div style={{fontFamily: FONT, fontSize: 23, color: theme.dim, marginTop: 12}}>github.com/rasbt/LLMs-from-scratch · ch07</div>
      <div style={{fontFamily: FONT, fontSize: 20, color: theme.dim}}>Sebastian Raschka · GitHub screenshot · 2026-11-22</div>
    </div>
  </>,
  entries: Entries,
  formats: Formats,
  template: Template,
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l06')} en="What Happens When the Input Is Empty?" kh="សាកទាយមុនមើលចម្លើយ" />
    <Quiz f={f} snapScale={0.03} prompt="data[999] · 'input': ''" mono={false}
      options={['បង្ហាញ ### Input: ទទេ', 'លុបផ្នែក ### Input: ចោល']}
      correct={1} showAt={at('l06')} thinkId="h01" selectId="h02" revealAt={at('l07')} />
    <ThinkRing f={f} id="h01" x={465} y={800} />
  </>,
  answer: Answer,
  split: Split,
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l09')} en="Dataset Ready for Batching" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l09')} rows={[
      {en: 'Each entry: instruction · input · output', kh: 'Dictionary ក្នុង JSON', c: theme.a1},
      {en: 'Format as an Alpaca prompt', kh: 'Input ទទេ → លុបចោល', c: theme.a2},
      {en: 'Split 935 · 110 · 55', kh: 'Train · Test · Validation', c: theme.a3},
      {en: 'Next · Organize data into batches', kh: 'មេរៀន 7.3', c: theme.gold},
    ]} />
  </>,
};
export const Lesson72PreparingTheInstructionDataset: React.FC = () =>
  <>
  <K.Shell live={false} music={false} topLabel="LESSON 7.2 · PREPARING THE INSTRUCTION DATASET" scenes={scenes} hues={{answer: '#1d4a40', split: '#24413a'}} />
  <SfxTrack cues={sound.cues as SfxCue[]} />
  <MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} />
  </>;
