import React from 'react';
import {Img, staticFile} from 'remotion';
import {MusicBed, SfxTrack, speechSpans, type SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson73OrganizingDataIntoTrainingBatches';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#0d1a2e', bg1: '#173457', ink: '#f1f7ff', dim: '#c9dbef', a1: '#f4e66a',
  a2: '#72dcf5', a3: '#ff9d7a', gold: '#f4e66a', coral: '#ff9d7a',
  panel: '#13284a', line: '#5b86b8', motif: 'tokens',
};
const K = makeKit(timeline as never, theme, 'lesson-7-3-organizing-data-into-training-batches');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const MONO = "'Consolas', 'DejaVu Sans Mono', monospace";
const box: React.CSSProperties = {position: 'absolute', top: 430, left: 64, right: 64};
const PAD = 50256;
const RAW = [[0, 1, 2, 3, 4], [5, 6], [7, 8, 9]];
const INPUTS = [[0, 1, 2, 3, 4], [5, 6, PAD, PAD, PAD], [7, 8, 9, PAD, PAD]];
const TARGETS = [[1, 2, 3, 4, PAD], [6, PAD, PAD, PAD, PAD], [8, 9, PAD, PAD, PAD]];
const MASKED = [[1, 2, 3, 4, PAD], [6, PAD, -100, -100, -100], [8, 9, PAD, -100, -100]];

/** A row of token cells. `show(i)` returns 0..1 visibility per cell; colors by value. */
const Row: React.FC<{vals: number[]; show?: (i: number) => number; hi?: (i: number) => number; w?: number}> = ({vals, show = () => 1, hi = () => 0, w = 150}) =>
  <div style={{display: 'flex', gap: 10}}>
    {vals.map((v, i) => {
      const s = show(i);
      const c = v === PAD ? theme.a1 : v === -100 ? theme.a3 : theme.a2;
      return <div key={i} style={{width: w, height: 70, borderRadius: 14, display: 'grid', placeItems: 'center', fontFamily: MONO, fontWeight: 700,
        fontSize: v === PAD || v === -100 ? 26 : 34, color: c, border: `3px solid ${c}`, background: `${c}${hi(i) > 0 ? '44' : '14'}`,
        opacity: s, transform: `scale(${0.6 + 0.4 * s}) translateY(${-8 * hi(i)}px)`}}>{v}</div>;
    })}
  </div>;

const Dataset = ({f}: {f: number}) => {
  const s = at('l02'), s3 = at('l03');
  const lens = [0.95, 0.62, 0.78];
  return <>
    <Heading f={f} start={s} en="Pre-Tokenized Examples Have Different Lengths" kh="InstructionDataset · Token ID ទុកជាមុន" />
    <div style={box}>
      <Panel glow={theme.a2}>
        <Tag c={theme.a2}>prompt + response → token IDs</Tag>
        <div style={{fontFamily: MONO, fontSize: 24, color: theme.dim, marginTop: 12}}>21106 318 281 12064 326 8477 …</div>
        {lens.map((l, i) => {
          const g = ease(ramp(f, s + 20 + i * 14, s + 50 + i * 14));
          return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 18}}>
            <div style={{fontFamily: FONT, fontSize: 24, color: theme.dim, width: 90}}>ex {i + 1}</div>
            <div style={{height: 46, width: `${l * 80 * g}%`, borderRadius: 10, background: `repeating-linear-gradient(90deg, ${theme.a2} 0 34px, ${theme.bg1} 34px 38px)`}} />
            {f >= s3 && i > 0 && <div style={{height: 46, width: `${(0.95 - l) * 80 * ease(ramp(f, s3 + 20, s3 + 40))}%`, borderRadius: 10,
              background: `repeating-linear-gradient(90deg, ${theme.a1}88 0 34px, ${theme.bg1} 34px 38px)`}} />}
          </div>;
        })}
      </Panel>
      <div style={{textAlign: 'center', marginTop: 28, transform: `scale(${f < s3 + 8 ? 0 : pop(f, s3 + 8)})`}}>
        <span style={{fontFamily: MONO, fontSize: 38, fontWeight: 700, padding: '14px 26px', borderRadius: 18, border: `4px solid ${theme.a1}`, color: theme.a1, background: `${theme.a1}18`}}>
          {'<|endoftext|>'} → {PAD}</span>
      </div>
    </div>
  </>;
};

const Collate = ({f}: {f: number}) => {
  const s = at('l04'), d = dur('l04');
  const right = s + Math.round(d * 0.4);
  const bar = (w: number, c: string, st: number, label: string) => {
    const g = ease(ramp(f, st, st + 18));
    return <div style={{marginTop: 12}}>
      <div style={{height: 34, width: `${w * g}%`, borderRadius: 8, background: c}} />
      {label && <div style={{fontFamily: MONO, fontSize: 21, color: theme.dim, marginTop: 4, opacity: g}}>{label}</div>}
    </div>;
  };
  return <>
    <Heading f={f} start={s} en="Pad per Batch, Not per Dataset" kh="Custom Collate Function" />
    <div style={{...box, display: 'flex', gap: 18}}>
      <div style={{flex: 1, opacity: f >= right ? 0.55 : 1}}>
        <Panel glow={theme.line} style={{minHeight: 430}}>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: theme.dim}}>Chapter 6</div>
          <div style={{fontFamily: KH, fontSize: 23, color: theme.dim}}>Pad ទាំងអស់ឱ្យស្មើ · illustrative</div>
          {[0, 1, 2, 3, 4].map(i => bar(100, i % 2 ? '#5b86b8' : '#7b9ccc', s + 10 + i * 6, ''))}
        </Panel>
      </div>
      <div style={{flex: 1, opacity: ramp(f, right, right + 12)}}>
        <Panel glow={theme.a2} style={{minHeight: 430, boxShadow: `0 0 0 4px ${theme.a2}44`}}>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: theme.a2}}>Chapter 7</div>
          <div style={{fontFamily: KH, fontSize: 23, color: theme.dim}}>Pad តាម Batch នីមួយៗ</div>
          {bar(61 / 91 * 100, theme.a2, right + 10, 'batch A · 8 × 61')}
          {bar(76 / 91 * 100, theme.a1, right + 30, 'batch B · 8 × 76')}
          <div style={{fontFamily: FONT, fontSize: 22, color: theme.dim, marginTop: 18, opacity: ramp(f, right + 50, right + 62)}}>Notebook train-loader shapes</div>
        </Panel>
      </div>
    </div>
  </>;
};

const Toy = ({f}: {f: number}) => {
  const s = at('l05'), d = dur('l05');
  const fill = s + Math.round(d * 0.55);
  return <>
    <Heading f={f} start={s} en="A Toy Batch: Pad to the Longest Row" kh="ជួរវែងបំផុត = 5 Token" />
    <div style={box}>
      <Panel glow={theme.a2} style={{padding: '24px 22px'}}>
        <Tag c={theme.a2}>inputs</Tag>
        {INPUTS.map((row, r) => <div key={r} style={{marginTop: 16}}>
          <Row vals={row} w={160} show={i => i < RAW[r].length ? ramp(f, s + 10 + r * 12 + i * 3, s + 20 + r * 12 + i * 3) : ramp(f, fill + (i + r) * 5, fill + 10 + (i + r) * 5)} />
        </div>)}
      </Panel>
    </div>
  </>;
};

const Targets = ({f}: {f: number}) => {
  const s = at('l06'), d = dur('l06');
  const t0 = s + Math.round(d * 0.35);
  return <>
    <Heading f={f} start={s} en="Each Input Predicts the Next Token" kh="ទាយ Token បន្ទាប់" />
    <div style={box}>
      <Panel glow={theme.a2} style={{padding: '24px 22px'}}>
        <Tag c={theme.a2}>input row 1</Tag>
        <div style={{marginTop: 14}}><Row vals={[0, 1, 2, 3, 4]} w={160} /></div>
        <div style={{display: 'flex', gap: 10, height: 70, alignItems: 'center'}}>
          {[0, 1, 2, 3, 4].map(i => <div key={i} style={{width: 160, textAlign: 'center', fontSize: 40, color: theme.a1, fontWeight: 800,
            opacity: ramp(f, t0 + i * 8, t0 + 8 + i * 8), transform: 'translateX(0px)'}}>↓</div>)}
        </div>
        <Tag c={theme.a1}>next-token target row 1</Tag>
        <div style={{marginTop: 14}}><Row vals={TARGETS[0]} w={160} show={i => ramp(f, t0 + 6 + i * 8, t0 + 16 + i * 8)} hi={i => (i === 4 ? ramp(f, t0 + 50, t0 + 60) : 0)} /></div>
        <div style={{fontFamily: MONO, fontSize: 23, color: theme.dim, marginTop: 18}}>inputs = padded[:-1] · targets = padded[1:]</div>
      </Panel>
    </div>
  </>;
};

const Answer = ({f}: {f: number}) => {
  const s = at('l08');
  return <>
    <Heading f={f} start={s} en="Keep the First 50256, Mask the Rest With −100" kh="Token ទីមួយ = បញ្ចប់ចម្លើយ" color={theme.a3} />
    <div style={box}>
      <Panel glow={theme.a3} style={{padding: '24px 22px'}}>
        <Tag c={theme.a3}>targets after masking</Tag>
        {TARGETS.map((row, r) => {
          const flip = ramp(f, s + 16 + r * 12, s + 30 + r * 12);
          const vals = flip >= 0.5 ? MASKED[r] : row;
          return <div key={r} style={{marginTop: 16, transform: r > 0 ? `perspective(800px) rotateX(${Math.sin(flip * Math.PI) * 90}deg)` : undefined}}>
            <Row vals={vals} w={160} hi={i => (MASKED[r][i] === PAD && row.indexOf(PAD) === i ? ramp(f, s + 60, s + 72) : 0)} />
          </div>;
        })}
        <div style={{fontFamily: KH, fontSize: 26, color: theme.a1, marginTop: 16, opacity: ramp(f, s + 60, s + 72)}}>↑ 50256 ទីមួយ ត្រូវរក្សាទុក · signals “end of response”</div>
      </Panel>
    </div>
  </>;
};

const Ignore = ({f}: {f: number}) => {
  const s = at('l09'), d = dur('l09');
  const cards: [string, string, string, string][] = [
    ['2 examples', 'targets [0, 1]', '1.1269', theme.a2],
    ['+ 3rd example', 'targets [0, 1, 1]', '0.7936', theme.a1],
    ['3rd label = −100', 'targets [0, 1, −100]', '1.1269', theme.a3],
  ];
  const starts = [s + Math.round(d * 0.3), s + Math.round(d * 0.5), s + Math.round(d * 0.72)];
  const eq = starts[2] + 30;
  return <>
    <Heading f={f} start={s} en="cross_entropy Ignores −100 by Default" kh="ignore_index = −100" />
    <div style={box}>
      <div style={{fontFamily: MONO, fontSize: 23, color: theme.dim, lineHeight: 1.4, marginBottom: 16}}>
        Logits: [-1, 1] · [-0.5, 1.5]<br />Added example: [-0.5, 1.5]
      </div>
      {cards.map(([a, b, v, c], i) => {
        const t = f < starts[i] ? 0 : pop(f, starts[i]);
        return <div key={a} style={{marginBottom: 14, transform: `scale(${0.8 + 0.2 * Math.min(1, t)})`, opacity: Math.min(1, t)}}>
          <Panel glow={c} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px'}}>
            <div><div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: c}}>{a}</div>
              <div style={{fontFamily: MONO, fontSize: 23, color: theme.dim}}>{b}</div></div>
            <div style={{fontFamily: FONT, fontSize: 54, fontWeight: 800}}>{v}</div>
          </Panel>
        </div>;
      })}
      <div style={{textAlign: 'center', transform: `scale(${f < eq ? 0 : pop(f, eq)})`}}><Tag c={theme.a1} style={{fontSize: 30, padding: '10px 24px'}}>loss_1 == loss_3 ✓ · Notebook</Tag></div>
    </div>
  </>;
};

const Extras = ({f}: {f: number}) => {
  const s = at('l10'), d = dur('l10');
  const second = s + Math.round(d * 0.55);
  return <>
    <Heading f={f} start={s} en="Two More Options" kh="allowed_max_length · Instruction masking" />
    <div style={box}>
      <div style={{opacity: ramp(f, s + 10, s + 22)}}>
        <Panel glow={theme.a2}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: theme.a2}}>allowed_max_length=1024</div>
          <div style={{fontFamily: KH, fontSize: 27, marginTop: 8}}>កាត់ឧទាហរណ៍វែងពេក · GPT-2 context = 1,024 tokens</div>
        </Panel>
      </div>
      <div style={{marginTop: 22, opacity: ramp(f, second, second + 12), transform: `translateX(${(1 - ease(ramp(f, second, second + 14))) * 80}px)`}}>
        <Panel glow={theme.a1}>
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: theme.a1}}>Mask instruction tokens too</div>
          <div style={{display: 'flex', gap: 8, marginTop: 12}}>
            {['### Instruction', '…', '### Response', '…'].map((t, i) => <div key={i} style={{flex: i % 2 ? 0.5 : 1.4, padding: '10px 8px', borderRadius: 10, textAlign: 'center',
              fontFamily: MONO, fontSize: 21, color: i < 2 ? theme.a3 : theme.a2, border: `2px solid ${i < 2 ? theme.a3 : theme.a2}`}}>{i < 2 ? '−100' : t}</div>)}
          </div>
          <div style={{fontFamily: KH, fontSize: 25, color: theme.dim, marginTop: 10}}>ពេញនិយមក្នុងការអនុវត្ត · reader exercise</div>
        </Panel>
      </div>
    </div>
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 7.3" title="Organizing Data into Training Batches"
    sub="Padding, shifted targets and the −100 mask" edition="Chapter 7 · Stage 1"
    chips={['collate', '50256', '−100']} />,
  dataset: Dataset,
  collate: Collate,
  toy: Toy,
  targets: Targets,
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l07')} en="Target Row 2: Which Tokens Become −100?" kh="[6, 50256, 50256, 50256, 50256]" />
    <Quiz f={f} snapScale={0.03} prompt="target row 2 →" options={['ប្ដូរ 50256 ទាំងអស់ → −100', 'ទុក 50256 ទីមួយ ប្ដូរអ្វីនៅសល់']}
      correct={1} showAt={at('l07')} thinkId="h01" selectId="h02" revealAt={at('l08')} />
    <ThinkRing f={f} id="h01" x={465} y={800} />
  </>,
  answer: Answer,
  ignore: Ignore,
  extras: Extras,
  source: ({f}: {f: number}) => <>
    <Heading f={f} start={at('h03')} en="Check the Author's Batching Code" kh="InstructionDataset · custom_collate_fn" />
    <div style={{position: 'absolute', left: 64, right: 64, top: 400, opacity: ramp(f, at('h03'), at('h03') + 12)}}>
      <Img src={staticFile('images/lesson-7-3-organizing-data-into-training-batches/author-batching-notebook.png')} style={{width: '100%', height: 450, objectFit: 'contain'}} />
      <div style={{fontFamily: MONO, fontSize: 25, color: theme.a2, marginTop: 16}}>ch07.ipynb · Section 7.3</div>
      <div style={{fontFamily: FONT, fontSize: 23, color: theme.dim, marginTop: 12}}>github.com/rasbt/LLMs-from-scratch</div>
      <div style={{fontFamily: FONT, fontSize: 20, color: theme.dim}}>Sebastian Raschka · GitHub screenshot · 2026-11-22</div>
    </div>
  </>,
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l11')} en="Batches Ready for Training" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l11')} rows={[
      {en: 'Pad each batch to its longest row', kh: 'Custom Collate · 50256', c: theme.a2},
      {en: 'Each target is the next token', kh: 'Next-token prediction', c: theme.a1},
      {en: 'Extra padding → −100 (ignored)', kh: 'ទុក 50256 ទីមួយ', c: theme.a3},
      {en: 'Next · Instruction data loaders', kh: 'មេរៀន 7.4', c: theme.gold},
    ]} />
  </>,
};
export const Lesson73OrganizingDataIntoTrainingBatches: React.FC = () =>
  <>
  <K.Shell live={false} music={false} topLabel="LESSON 7.3 · ORGANIZING DATA INTO BATCHES" scenes={scenes} hues={{answer: '#3a2a3e', ignore: '#1d3a5c'}} />
  <SfxTrack cues={sound.cues as SfxCue[]} />
  <MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} />
  </>;
