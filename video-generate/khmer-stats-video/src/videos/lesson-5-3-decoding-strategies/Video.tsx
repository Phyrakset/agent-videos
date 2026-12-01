import React from 'react';
import {FONT, Theme, makeKit, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson53DecodingStrategies';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#28162d', bg1: '#472345', ink: '#fff2e7', dim: '#f6d5ec',
  a1: '#ffca8c', a2: '#97e4ff', a3: '#ffa6c7', gold: '#ffdf9d',
  coral: '#ffa6c7', panel: '#3b2443', line: '#9e709b', motif: 'paper',
};
const K = makeKit(timeline as never, theme, 'lesson-5-3-decoding-strategies');
const {at, Panel, Heading, Quiz, ThinkRing, Checklist, Title} = K;
const tokens = ['tea', 'coffee', 'shoes'];
const colors = [theme.a1, theme.a2, theme.a3];

const steps = (id: string, title: string, hint: string, rows: string[]) =>
  function Steps({f}: {f: number}) {
    const start = at(id);
    return <>
      <Heading f={f} start={start} en={title} kh={hint} color={theme.a1} />
      <div style={{position: 'absolute', top: 430, left: 64, right: 64}}>
        <Panel glow={theme.a2}>
          {rows.map((row, i) => {
            const reveal = ramp(f, start + 12 + i * 24, start + 28 + i * 24);
            return <div key={row} style={{fontFamily: FONT, fontSize: 33, fontWeight: 750, padding: 18,
              background: '#503052', borderRadius: 14, margin: '12px 0', borderLeft: '7px solid ' + colors[i % 3],
              opacity: reveal, transform: 'translateX(' + (1 - reveal) * 28 + 'px)'}}>{row}</div>;
          })}
        </Panel>
      </div>
    </>;
  };

const probabilityScene = (id: string, title: string, hint: string, base: number[], next: number[], compare: boolean) =>
  function ProbabilityScene({f}: {f: number}) {
    const start = at(id);
    const progress = ramp(f, start + 18, start + 72);
    const labelAt = start + 75;
    return <>
      <Heading f={f} start={start} en={title} kh={hint} color={theme.a1} />
      <div style={{position: 'absolute', top: 410, left: 64, right: 64}}>
        <Panel glow={theme.a2}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 29, marginBottom: 26}}>“I drink …” · illustrative probabilities</div>
          {tokens.map((token, i) => {
            const value = base[i] + (next[i] - base[i]) * progress;
            return <div key={token} style={{display: 'grid', gridTemplateColumns: '145px 1fr 133px', gap: 15,
              alignItems: 'center', margin: '22px 0', fontFamily: FONT, fontSize: 30, fontWeight: 800}}>
              <span style={{color: colors[i]}}>{token}</span>
              <div style={{position: 'relative', background: '#241829', height: 34, borderRadius: 10}}>
                <div style={{width: value * 100 + '%', height: '100%', background: colors[i], borderRadius: 10}} />
                {compare && <div style={{position: 'absolute', left: base[i] * 100 + '%', top: -3, bottom: -3,
                  borderLeft: '3px dashed #fff2e7', opacity: 0.8}} />}
              </div>
              <span style={{textAlign: 'right', color: colors[i]}}>{f >= labelAt ? (next[i] * 100).toFixed(2) + '%' : ''}</span>
            </div>;
          })}
          <div style={{color: theme.dim, fontFamily: FONT, fontSize: 24, marginTop: 24}}>
            {compare ? 'Dashed markers show the starting distribution' : 'Three candidates · percentages rounded'}
          </div>
        </Panel>
      </div>
    </>;
  };

const original = [4 / 7, 2 / 7, 1 / 7];
const cold = [16 / 21, 4 / 21, 1 / 21];
const warmWeights = [2, Math.SQRT2, 1];
const warmTotal = 3 + Math.SQRT2;
const warm = warmWeights.map((weight) => weight / warmTotal);
const filtered = [2 / 3, 1 / 3, 0];

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 5.3" title="Decoding Strategies"
    sub="How can the same prompt have different continuations?" edition="The Next-Token Draw" />,
  greedy: steps('l02', 'Greedy Decoding Picks the Highest Score', 'ជ្រើស Token ពិន្ទុខ្ពស់បំផុត',
    ['I drink … → tea', 'Same scores → same highest-ranked choice']),
  sample: steps('l03', 'Sampling Gives Each Token a Chance', 'ចាប់ឆ្នោតតាមទម្ងន់ Probability',
    ['Higher probability → picked more often', 'Lower probability → can still be picked', 'Repeated draws reveal the frequency pattern']),
  base: probabilityScene('l04', 'Read the Softmax Distribution', 'Temperature = 1', [0, 0, 0], original, false),
  cool: probabilityScene('l05', 'Lower Temperature Sharpens the Distribution', 'Temperature = 0.5', original, cold, true),
  warm: probabilityScene('l06', 'Higher Temperature Flattens the Distribution', 'Temperature = 2', original, warm, true),
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l07')} en="Does Top-2 Keep “shoes”?" kh="ទុកតែជម្រើសកំពូលពីរ" color={theme.a1} />
    <Quiz f={f} snapScale={0.025} prompt="Can “shoes” still be picked?" options={['Yes', 'No']} correct={1}
      showAt={at('l07')} thinkId="h01" selectId="h02" revealAt={at('l08')} />
    <ThinkRing f={f} id="h01" x={465} y={810} />
  </>,
  answer: steps('l08', 'Top-k Masks Scores Below the Cutoff', 'ជម្រើសក្រៅ Top-k មាន Probability សូន្យ',
    ['Keep · tea and coffee', 'Mask · shoes logit → −∞', 'Softmax · shoes → 0%']),
  renorm: probabilityScene('l09', 'Softmax Rescores the Remaining Tokens', 'Temperature = 1 · Top-k = 2', original, filtered, true),
  loop: steps('l10', 'Filter and Sample the Last-Token Scores', 'លំដាប់ក្នុង Generation Loop',
    ['1 · Keep last-position logits', '2 · Apply Top-k if configured', '3 · T > 0: divide by T, Softmax, then sample']),
  stop: steps('l11', 'Append a Token and Check When to Stop', 'ធ្វើម្ដងទៀតរហូតដល់កំណត់',
    ['T = 0 → greedy in the book’s function', 'Stop at token limit or configured EOS', 'Crop to the context window each round', 'The book runs small-model inference on CPU']),
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l12')} en="Control Odds and Eligible Tokens" kh="សង្ខេបមេរៀន" color={theme.a1} />
    <Checklist f={f} start={at('l12')} rows={[
      {en: 'Temperature changes the distribution', kh: 'កែការចែកចាយ Probability', c: theme.a1},
      {en: 'Top-k filters eligible candidates', kh: 'កំណត់ជម្រើសដែលអាចចេញ', c: theme.a2},
      {en: 'Next · Save and load model weights', kh: 'មេរៀន 5.4', c: theme.a3},
    ]} />
  </>,
};

export const Lesson53DecodingStrategies: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 5.3 · DECODING STRATEGIES" scenes={scenes} hues={{}} />;
