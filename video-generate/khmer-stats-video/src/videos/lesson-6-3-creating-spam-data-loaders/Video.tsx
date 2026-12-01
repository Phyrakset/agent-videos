import React from 'react';
import {FONT, Theme, makeKit, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson63CreatingSpamDataLoaders';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#22213c', bg1: '#403964', ink: '#fff3ff', dim: '#e9dafb', a1: '#e9bcff',
  a2: '#acebd6', a3: '#ffda9c', gold: '#ffda9c', coral: '#e9bcff',
  panel: '#322a4c', line: '#a086bb', motif: 'grid',
};
const K = makeKit(timeline as never, theme, 'lesson-6-3-creating-spam-data-loaders');
const {at, Panel, Heading, Quiz, ThinkRing, Checklist, Title} = K;

const board = (cue: string, title: string, hint: string, rows: string[]) =>
  function Board({f}: {f: number}) {
    const start = at(cue);
    return <>
      <Heading f={f} start={start} en={title} kh={hint} color={theme.a1} />
      <div style={{position: 'absolute', top: 430, left: 64, right: 64}}>
        <Panel glow={theme.a2}>
          {rows.map((row, i) => {
            const reveal = ramp(f, start + 10 + i * 24, start + 27 + i * 24);
            return <div key={row} style={{padding: '16px 20px', margin: '12px 0', borderRadius: 13,
              background: '#4d416e', fontFamily: FONT, fontSize: 32, fontWeight: 800,
              opacity: reveal, transform: 'translateX(' + (1 - reveal) * 32 + 'px)'}}>{row}</div>;
          })}
        </Panel>
      </div>
    </>;
  };

const Padding = ({f}: {f: number}) => {
  const start = at('l04');
  return <>
    <Heading f={f} start={start} en="Pad the Shorter Token Sequence" kh="ឧទាហរណ៍បង្ហាញ · ៥ − ៣ = ២" color={theme.a1} />
    <div style={{position: 'absolute', top: 430, left: 64, right: 64}}>
      <Panel glow={theme.a2}>
        {['Message A · 3 tokens', 'Message B · 5 tokens'].map((label, row) => <div key={label} style={{margin: '16px 0 28px'}}>
          <div style={{fontSize: 28, fontFamily: FONT, fontWeight: 800, marginBottom: 14}}>{label}</div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14}}>
            {[0, 1, 2, 3, 4].map((column) => {
              const pad = row === 0 && column >= 3;
              const reveal = pad ? ramp(f, start + 43 + (column - 3) * 18, start + 61 + (column - 3) * 18) : 1;
              return <div key={column} style={{background: pad ? theme.a3 : theme.a2, color: theme.bg0,
                borderRadius: 13, padding: '16px 4px', textAlign: 'center', fontFamily: FONT, fontSize: 27,
                fontWeight: 900, opacity: reveal, transform: 'scale(' + (0.8 + reveal * 0.2) + ')'}}>
                {pad ? 'PAD' : 'Token ' + (column + 1)}
              </div>;
            })}
          </div>
        </div>)}
        <div style={{fontFamily: FONT, fontSize: 28, color: theme.a3, opacity: ramp(f, start + 80, start + 96)}}>
          GPT-2 padding in this lesson · end-of-text ID 50,256
        </div>
      </Panel>
    </div>
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 6.3" title="Creating Data Loaders"
    sub="How do different-length messages fit into one batch?" edition="Pack the Token Rows" />,
  length: board('l02', 'Tokenize Each Message Once', 'រាប់ប្រវែងជា Token', [
    'CSV → Text and Label', 'GPT-2 Tokenizer → Token IDs', 'SpamDataset stores the encoded text',
  ]),
  choice: board('l03', 'Choose a Common Sequence Length', 'សៀវភៅជ្រើស Padding', [
    'Truncate to the shortest → may lose text', 'Pad to the longest training message → preserve the training text',
  ]),
  pad: Padding,
  limits: board('l05', 'Use the Training Length for All Splits', 'Training កំណត់ប្រវែង 120 Token', [
    'Book run · longest training sequence = 120', 'Shorter rows → pad on the right',
    'Longer validation/test rows → truncate to 120',
  ]),
  batch: board('l06', 'Stack Eight Examples in One Batch', 'ផ្គូផ្គង Token IDs និង Label', [
    'One example · token tensor + integer label', 'Input shape · 8 × 120', 'Label shape · 8',
    'Book settings · seed 123, num_workers = 0',
  ]),
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l07')} en="Keep the Five-Message Training Batch?" kh="១,០៤៥ សារ · ៨ ក្នុងមួយ Batch" color={theme.a1} />
    <Quiz f={f} snapScale={0.025} prompt="What does the book’s Training Loader do?"
      options={['Keep it', 'Drop it']} correct={1} showAt={at('l07')} thinkId="h01" selectId="h02" revealAt={at('l08')} />
    <ThinkRing f={f} id="h01" x={465} y={820} />
  </>,
  answer: board('l08', 'Keep Every Evaluation Example', 'Training និង Evaluation មានគោលដៅខុសគ្នា', [
    'Training · shuffle, drop last → 130 batches', 'Validation · keep last 5 → 19 batches',
    'Test · keep last 4 → 38 batches', 'Validation and test keep their order',
  ]),
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l09')} en="From Messages to Batches" kh="សង្ខេបមេរៀន" color={theme.a1} />
    <Checklist f={f} start={at('l09')} rows={[
      {en: 'Tokenize → choose one length', kh: 'កំណត់ប្រវែងរួម', c: theme.a1},
      {en: 'Pad or truncate → stack inputs and labels', kh: 'បង្កើត Batch', c: theme.a2},
      {en: 'Next · Initialize from pretrained weights', kh: 'មេរៀន 6.4', c: theme.a3},
    ]} />
  </>,
};
export const Lesson63CreatingSpamDataLoaders: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 6.3 · CREATING DATA LOADERS" scenes={scenes} hues={{}} />;
