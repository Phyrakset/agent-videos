import React from 'react';
import {FONT, Theme, makeKit, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson62PreparingTheSpamDataset';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#36251b', bg1: '#67452f', ink: '#fff5e5', dim: '#f1dcc2', a1: '#ffcb7b',
  a2: '#b1e7fa', a3: '#ffaba1', gold: '#ffcb7b', coral: '#ffaba1',
  panel: '#4a3328', line: '#a48464', motif: 'paper',
};
const K = makeKit(timeline as never, theme, 'lesson-6-2-preparing-the-spam-dataset');
const {at, Panel, Heading, Quiz, ThinkRing, Checklist, Title} = K;

const panelStyle: React.CSSProperties = {position: 'absolute', top: 430, left: 64, right: 64};
const cards = (cue: string, title: string, hint: string, rows: string[]) =>
  function Cards({f}: {f: number}) {
    const start = at(cue);
    return <>
      <Heading f={f} start={start} en={title} kh={hint} color={theme.a1} />
      <div style={panelStyle}><Panel glow={theme.a2}>
        {rows.map((row, i) => {
          const progress = ramp(f, start + 10 + i * 23, start + 28 + i * 23);
          return <div key={row} style={{margin: '14px 0', padding: '18px 22px', borderRadius: 13,
            background: '#674936', color: theme.ink, fontFamily: FONT, fontSize: 33, fontWeight: 800,
            opacity: progress, transform: 'translateX(' + (1 - progress) * 32 + 'px)'}}>{row}</div>;
        })}
      </Panel></div>
    </>;
  };

const Counts = ({f, balanced}: {f: number; balanced: boolean}) => {
  const start = at(balanced ? 'l05' : 'l03');
  const progress = ramp(f, start + 16, start + 70);
  const hamWidth = balanced ? 1 + (747 / 4827 - 1) * progress : progress;
  const spamWidth = 747 / 4827 * (balanced ? 1 : progress);
  return <>
    <Heading f={f} start={start} en={balanced ? 'Undersample the Ham Class' : 'Count Ham and Spam'}
      kh={balanced ? 'ជ្រើស Ham មួយផ្នែកឲ្យស្មើ Spam' : 'រាប់សារតាម Label'} color={theme.a1} />
    <div style={panelStyle}><Panel glow={theme.a2}>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800}}>UCI SMS Spam Collection</div>
      {[
        {label: 'Ham', width: hamWidth,
          count: balanced && progress > 0 ? (progress >= 1 ? '747' : '') : '4,827', color: theme.a1},
        {label: 'Spam', width: spamWidth, count: '747', color: theme.a2},
      ].map(({label, width, count, color}) =>
        <div key={label} style={{margin: '28px 0', fontFamily: FONT, fontSize: 32, fontWeight: 800}}>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 10}}><span>{label}</span><span>{count}</span></div>
          <div style={{height: 36, borderRadius: 9, background: '#302219'}}>
            <div style={{width: width * 100 + '%', height: '100%', borderRadius: 9, background: color}} />
          </div>
        </div>)}
      {balanced && <div style={{fontSize: 28, opacity: ramp(f, start + 75, start + 93)}}>
        747 Ham + 747 Spam = 1,494 messages · Seed 123
      </div>}
    </Panel></div>
  </>;
};
const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 6.2" title="Preparing the Spam Dataset"
    sub="Read, balance, label, and split the messages" edition="From Raw SMS to Training Data" />,
  read: cards('l02', 'Read the Labeled SMS File', 'អាន Label និង Text', [
    'UCI SMS Spam Collection → unzip',
    'TSV → two columns separated by a Tab',
    'Ham = Not Spam · Spam = unwanted message',
  ]),
  count: ({f}: {f: number}) => <Counts f={f} balanced={false} />,
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l04')} en="How Does the Book Balance the Data?" kh="ទុក Dataset តូច ហើយចំនួនស្មើគ្នា" color={theme.a1} />
    <Quiz f={f} snapScale={0.025} prompt="Match the counts without adding rows." options={['Sample fewer Ham messages', 'Duplicate Spam messages']}
      correct={0} showAt={at('l04')} thinkId="h01" selectId="h02" revealAt={at('l05')} />
    <ThinkRing f={f} id="h01" x={465} y={810} />
  </>,
  balance: ({f}: {f: number}) => <Counts f={f} balanced />,
  encode: cards('l06', 'Encode Labels as Integers', 'ប្ដូរ Label ខណៈអត្ថបទនៅដដែល', [
    'Ham → 0', 'Spam → 1', 'Message text stays the same',
  ]),
  split: cards('l07', 'Shuffle, Then Split the Dataset', 'ផ្នែកទាំងបីមានតួនាទីខុសគ្នា', [
    'Training · floor(70% × 1,494) = 1,045',
    'Validation · floor(10% × 1,494) = 149',
    'Test · remaining messages = 300',
    'Seed 123 · shuffle before splitting',
  ]),
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l08')} en="Save the Three CSV Files" kh="ទុកផ្នែកទាំងបីដាច់ដោយឡែក" color={theme.a1} />
    <Checklist f={f} start={at('l08')} rows={[
      {en: 'train.csv · learn', kh: 'សម្រាប់បង្វឹក', c: theme.a1},
      {en: 'validation.csv · monitor', kh: 'សម្រាប់តាមដាន', c: theme.a2},
      {en: 'test.csv · final evaluation', kh: 'សម្រាប់វាស់ចុងក្រោយ', c: theme.a3},
    ]} />
  </>,
};
export const Lesson62PreparingTheSpamDataset: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 6.2 · PREPARING THE SPAM DATASET" scenes={scenes} hues={{}} />;
