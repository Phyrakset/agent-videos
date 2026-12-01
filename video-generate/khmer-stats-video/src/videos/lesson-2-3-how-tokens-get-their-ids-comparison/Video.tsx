import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 2.3 — How Tokens Get Their IDs (Comparison Edition). Identity: "Locker Room" — steel blue, orange numbered lockers, expanding rings. */
export const compositionId = 'Lesson23HowTokensGetTheirIDsComparison';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-2-3-how-tokens-get-their-ids-comparison';
const T: Theme = {bg0: '#081422', bg1: '#173451', ink: '#f2f8ff', dim: 'rgba(214,230,250,0.62)', a1: '#ff9a3c', a2: '#6ee7ff', a3: '#b8f36a',
  gold: '#ffd166', coral: '#ff5e5e', panel: 'rgba(10,24,40,0.92)', line: 'rgba(255,154,60,0.35)', motif: 'rings'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;

// Toy vocabulary: sorted distinct tokens of "Hello, Dara. Hello." -> {',':0, '.':1, 'Dara':2, 'Hello':3} (recomputed in Python).
const VOCAB = [[',', 0], ['.', 1], ['Dara', 2], ['Hello', 3]] as const;
const SENT = ['Hello', ',', 'Dara', '.'];
const ID: Record<string, number> = {',': 0, '.': 1, Dara: 2, Hello: 3};

const Locker: React.FC<{tok: string; id: number; hot?: boolean; s?: number}> = ({tok, id, hot, s = 1}) =>
  <div style={{width: 190, height: 170, borderRadius: 16, border: `4px solid ${hot ? T.a1 : '#ffffff40'}`, background: hot ? `${T.a1}22` : 'rgba(255,255,255,.04)', textAlign: 'center', transform: `scale(${s})`}}>
    <div style={{fontFamily: FONT, fontSize: 48, fontWeight: 800, color: T.a1, marginTop: 12}}>{id}</div>
    <div style={{fontFamily: 'monospace', fontSize: 40, marginTop: 8}}>{tok}</div></div>;

const TitleScene: React.FC<{f: number}> = ({f}) => <Title f={f} lesson="Lesson 2.3" title="How Tokens Get Their IDs" sub="Build a Large Language Model (From Scratch) · §2.3 · pp. 24–28"
  chips={['Vocabulary', 'Encode', 'Decode']} chipsAt={at('p02')} />;

const VocabScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p03'), p04 = at('p04'), p05 = at('p05'), p06 = at('p06');
  return <>
    <Heading f={f} start={s} en="Build a Vocabulary" kh="Token ខុសៗគ្នា → តម្រៀប → លេខគត់" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel style={{minHeight: 500}}>
        <div style={{fontFamily: 'monospace', fontSize: 34, color: T.dim}}>Training text: <span style={{color: T.ink}}>Hello, Dara. Hello.</span></div>
        <div style={{display: 'flex', gap: 14, marginTop: 30, justifyContent: 'center'}}>
          {VOCAB.map(([t, i], k) => <div key={t} style={{opacity: f >= p04 + k * 15 ? 1 : 0}}><Locker tok={t} id={i} s={f >= p04 + k * 15 ? pop(f, p04 + k * 15) : 0} hot={f >= p05 && t === 'Hello'} /></div>)}
        </div>
        {f >= p05 && <div style={{fontFamily: KH, fontSize: 26, color: T.a1, textAlign: 'center', marginTop: 18}}>«Hello» លេចពីរដង → ID តែមួយ = 3</div>}
        {f >= p06 && <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: T.a2, textAlign: 'center', marginTop: 16, transform: `scale(${pop(f, p06)})`}}>Vocabulary</div>}
      </Panel>
    </div>
    <ReadCard f={f} start={at('h01')}>ក្នុងសៀវភៅ៖ Vocabulary ពីរឿង The Verdict មាន 1,130 Tokens ខុសៗគ្នា ចាប់ផ្ដើម ('!', 0), ('"', 1), ("'", 2)…</ReadCard>
  </>;
};

// Book §2.3 example, recomputed with the book's regex on the author's the-verdict.txt.
const BOOK_IDS = [1, 56, 2, 850, 988, 602, 533, 746, 5, 1126, 596, 5, 1, 67, 7, 38, 851, 1108, 754, 793, 7];
const EncodeScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p07'), h02 = at('h02'), p08 = at('p08');
  const quiz = f >= h02 && f < p08;
  const h09 = at('h09');
  if (f >= h09) return <>
    <Heading f={f} start={s} en="Book Example · SimpleTokenizerV1" kh="Vocabulary ពី The Verdict (1,130 Tokens)" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={T.a2} style={{minHeight: 480}}>
        <div style={{fontFamily: 'monospace', fontSize: 27, lineHeight: 1.35}}>"It's the last he painted, you know," Mrs. Gisburn said with pardonable pride.</div>
        <div style={{fontSize: 30, color: T.dim, margin: '10px 0'}}>encode ↓</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
          {BOOK_IDS.map((n, k) => <span key={k} style={{fontFamily: 'monospace', fontSize: 30, fontWeight: 800, padding: '4px 10px', borderRadius: 10, border: `2px solid ${T.a1}`, color: T.a1,
            opacity: ramp(f, h09 + 10 + k * 4, h09 + 16 + k * 4)}}>{n}</span>)}</div>
      </Panel>
    </div>
    <ReadCard f={f} start={h09 + 100} top={1010}>Decode ផ្ដល់អត្ថបទដើមវិញ។ 21 Token IDs · ផ្ទៀងផ្ទាត់ដោយ Code លើ the-verdict.txt។</ReadCard>
  </>;
  return <>
    <Heading f={f} start={s} en="Encode: Tokens → Token IDs" kh="រកលេខក្នុង Vocabulary · រក្សាលំដាប់ដើម" color={T.a2} />
    {quiz ? <Quiz f={f} prompt={<span style={{fontFamily: 'monospace', fontSize: 34}}>Hello , Dara . → ?</span>} promptH={70} options={['[3, 0, 2, 1]', '[0, 1, 2, 3]', '[3, 2, 0, 1]']} correct={0}
      showAt={h02} thinkId="h02" selectId="h03" revealAt={p08} mono label="ទាយ Token IDs" /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
        <Panel glow={T.a2} style={{minHeight: 480}}>
          <div style={{display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap', fontFamily: 'monospace'}}>
            {VOCAB.map(([t, i]) => <span key={t} style={{fontSize: 26, padding: '6px 12px', borderRadius: 10, border: '2px solid #ffffff30'}}>{t} → {i}</span>)}</div>
          <div style={{display: 'flex', justifyContent: 'center', gap: 18, marginTop: 40}}>
            {SENT.map((t, k) => { const show = f >= p08 + k * 14; return <div key={k} style={{textAlign: 'center'}}>
              <div style={{fontFamily: 'monospace', fontSize: 42, padding: '10px 16px', borderRadius: 12, border: `3px solid ${T.a2}`}}>{t}</div>
              <div style={{fontSize: 36, color: T.dim}}>↓</div>
              <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 800, color: T.a1, opacity: show ? 1 : .15, transform: `scale(${show ? pop(f, p08 + k * 14) : 1})`}}>{show ? ID[t] : '?'}</div></div>; })}
          </div>
        </Panel>
      </div>}
    <ThinkRing f={f} id="h02" x={180} y={1010} />
  </>;
};

const DecodeScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p09'), p10 = at('p10'), p11 = at('p11');
  const z = ease(ramp(f, s, s + 16));
  const joined = f >= p11 + 60;
  return <>
    <Heading f={f} start={s} en="Decode: Token IDs → Text" kh="តារាងបញ្ច្រាស · ID → Token" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, transform: `scale(${1.3 - .3 * z})`, opacity: z}}>
      <Panel glow={T.a3} style={{minHeight: 480}}>
        <div style={{display: 'flex', gap: 6, justifyContent: 'center', fontFamily: 'monospace'}}>{VOCAB.map(([t, i]) => <span key={t} style={{fontSize: 26, padding: '6px 12px', borderRadius: 10, border: '2px solid #ffffff30'}}>{i} → {t}</span>)}</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 18, marginTop: 36}}>
          {[3, 0, 2, 1].map((id, k) => { const show = f >= p10 + k * 14; const tok = VOCAB.find(v => v[1] === id)![0];
            return <div key={k} style={{textAlign: 'center'}}><div style={{fontFamily: FONT, fontSize: 52, fontWeight: 800, color: T.a1}}>{id}</div><div style={{fontSize: 36, color: T.dim}}>↓</div>
              <div style={{fontFamily: 'monospace', fontSize: 42, color: T.a3, opacity: show ? 1 : .15}}>{show ? tok : '?'}</div></div>; })}
        </div>
        {f >= p11 && <div style={{fontFamily: 'monospace', fontSize: 50, textAlign: 'center', marginTop: 36, color: joined ? T.a3 : T.ink}}>{joined ? 'Hello, Dara.' : 'Hello , Dara .'}</div>}
        {f >= p11 && <div style={{fontFamily: KH, fontSize: 24, color: T.dim, textAlign: 'center'}}>ដកចន្លោះមុនសញ្ញាវណ្ណយុត្តិ</div>}
      </Panel>
    </div>
  </>;
};

const UnknownScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p12'), p13 = at('p13'), p14 = at('p14');
  const shake = f >= p14 && f < p14 + 20 ? Math.sin(f * 2) * 10 : 0;
  return <>
    <Heading f={f} start={s} en="When a Token Is Missing" kh="Vocabulary តូច មានដែនកំណត់" color={T.coral} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={f >= p14 ? T.coral : T.line} style={{minHeight: 440}}>
        <div style={{display: 'flex', gap: 14, justifyContent: 'center'}}>{VOCAB.map(([t, i]) => <Locker key={t} tok={t} id={i} />)}</div>
        {f >= p13 && <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 40, transform: `translateX(${shake}px)`}}>
          <span style={{fontFamily: 'monospace', fontSize: 48, padding: '10px 20px', borderRadius: 12, border: `3px dashed ${T.coral}`, color: T.coral}}>Mira</span>
          <span style={{fontFamily: FONT, fontSize: 40, color: T.coral}}>→ ? </span>
          {f >= p14 && <span style={{fontFamily: 'monospace', fontSize: 30, color: T.coral}}>no ID ✗</span>}</div>}
      </Panel>
    </div>
    <ReadCard f={f} start={at('h04')} end={at('p15')}>ក្នុងសៀវភៅ៖ «Hello, do you like tea?» Encode មិនបានជាមួយ Vocabulary ពី The Verdict ព្រោះ «Hello» មិនមានក្នុងរឿងនោះ (KeyError)។</ReadCard>
  </>;
};

const QuizScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('p16')} en="Quick Check · Decode ID 2" kh="បើ ID = 2 តើ Decode ផ្ដល់ Token មួយណា?" color={T.gold} />
  <Quiz f={f} prompt={<span style={{fontFamily: 'monospace'}}>2 → ?</span>} promptH={70} options={['Hello', 'Dara', ',', '.']} correct={1} showAt={at('p17') + 40} thinkId="h05" selectId="h06" revealAt={at('h07')} mono
    why="Vocabulary៖ 0 = «,» · 1 = «.» · 2 = «Dara» · 3 = «Hello»" />
  <ThinkRing f={f} id="h05" x={180} y={1010} />
</>;
const RecapScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('h08')} en="Recap · Tokens to IDs and Back" kh="សង្ខេប §2.3" color={T.a1} />
  <Checklist f={f} start={at('h08')} top={420} rows={[
    {en: 'Vocabulary', kh: 'Token ខុសៗគ្នា តម្រៀប → លេខគត់ (The Verdict: 1,130)', c: T.a1}, {en: 'Encode', kh: 'Hello , Dara . → [3, 0, 2, 1]', c: T.a2},
    {en: 'Decode', kh: 'តារាងបញ្ច្រាស → Hello, Dara.', c: T.a3}, {en: 'Unknown words fail', kh: '«Mira» គ្មាន ID → មេរៀនបន្ទាប់', c: T.coral}]} />
</>;

export const Lesson23HowTokensGetTheirIDsComparison: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 2.3 · TOKENS TO TOKEN IDS · COMPARISON EDITION"
    scenes={{title: TitleScene, vocab: VocabScene, encode: EncodeScene, decode: DecodeScene, unknown: UnknownScene, quiz: QuizScene, recap: RecapScene}}
    hues={{title: '#123a5a', vocab: '#4a2c10', encode: '#103e4a', decode: '#2a4a10', unknown: '#4a1414', quiz: '#4a3c10', recap: '#123a5a'}} />;
void Tag;
