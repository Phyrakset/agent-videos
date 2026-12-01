import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 2.2 — Tokenizing Text (Comparison Edition). Identity: "Scissors Lab" — ink navy with hot-pink and lemon cuts, falling dashes. */
export const compositionId = 'Lesson22TokenizingTextComparison';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-2-2-tokenizing-text-comparison';
const T: Theme = {bg0: '#0a0b1e', bg1: '#1b1d44', ink: '#f6f6ff', dim: 'rgba(225,226,255,0.62)', a1: '#ff4fa3', a2: '#ffe14f', a3: '#5fd3ff',
  gold: '#ffd166', coral: '#ff6b6b', panel: 'rgba(14,15,40,0.92)', line: 'rgba(255,79,163,0.35)', motif: 'dashes'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;

const Chip: React.FC<{t: string; c?: string; s?: number; dx?: number}> = ({t, c = T.a2, s = 1, dx = 0}) =>
  <span style={{display: 'inline-block', fontFamily: 'monospace', fontSize: 40, fontWeight: 700, padding: '8px 14px', margin: 6, borderRadius: 12, border: `3px solid ${c}`, color: c,
    background: `${c}18`, transform: `translateX(${dx}px) scale(${s})`}}>{t}</span>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const p03 = at('p03'), p04 = at('p04');
  return <>
    <Title f={f} lesson="Lesson 2.2" title="Tokenizing Text" sub="Build a Large Language Model (From Scratch) · §2.2 · pp. 21–23" />
    {f >= p03 && <div style={{position: 'absolute', left: 64, right: 64, top: 600, textAlign: 'center'}}>
      {['Hello', ',', 'world', '.'].map((t, i) => <Chip key={i} t={t} c={t.length === 1 ? T.a1 : T.a2} s={f >= p03 + 20 + i * 12 ? pop(f, p03 + 20 + i * 12) : 0} />)}</div>}
    {f >= p04 && <div style={{position: 'absolute', left: 64, right: 64, top: 760, display: 'flex', justifyContent: 'center', gap: 10, alignItems: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 800}}>
      {['Tokens', 'Token IDs', 'Embeddings'].map((w, i) => <React.Fragment key={w}>{i > 0 && <span style={{color: T.dim}}>→</span>}<span style={{color: [T.a2, T.a3, T.a1][i], opacity: ramp(f, p04 + i * 20, p04 + 12 + i * 20)}}>{w}</span></React.Fragment>)}</div>}
  </>;
};

const VerdictScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p05');
  return <>
    <Heading f={f} start={s} en="Our Sample Text: The Verdict" kh="រឿងខ្លី Public Domain របស់ Edith Wharton" color={T.a2} />
    <div style={{position: 'absolute', left: 200, top: 450, width: 680, background: '#fbf6e9', color: '#2a2418', borderRadius: 12, padding: '28px 32px', transform: `rotate(-2deg) translateY(${(1 - pop(f, s + 10)) * 500}px)`}}>
      <div style={{fontFamily: 'serif', fontSize: 44, fontWeight: 700}}>The Verdict</div><div style={{fontFamily: 'serif', fontSize: 26, color: '#6a5a40'}}>Edith Wharton</div>
      <div style={{fontFamily: 'serif', fontSize: 24, lineHeight: 1.5, marginTop: 16, color: '#4a4030'}}>“I HAD always thought Jack Gisburn rather a cheap genius—though a good fellow enough…”</div>
    </div>
    <ReadCard f={f} start={at('h01')}>ឯកសារ the-verdict.txt មាន 20,479 តួអក្សរ (ពិនិត្យជាមួយ Code របស់អ្នកនិពន្ធ)។</ReadCard>
  </>;
};

const SplitScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p06'), p07 = at('p07'), h02 = at('h02'), p08 = at('p08'), p09 = at('p09'), p10 = at('p10'), p11 = at('p11');
  const quiz = f >= h02 && f < p08;
  const cut = ease(ramp(f, p08 + 30, p08 + 70));
  return <>
    <Heading f={f} start={s} en="Cut “Hello, Dara.” into Tokens" kh="ច្បាប់ទី 1៖ ចន្លោះទទេ · ច្បាប់ទី 2៖ សញ្ញាវណ្ណយុត្តិ" color={T.a1} />
    {quiz ? <Quiz f={f} prompt={<span style={{fontFamily: 'monospace'}}>Hello, Dara. → ? Tokens</span>} promptH={80} options={['2 Tokens', '3 Tokens', '4 Tokens']} correct={2} showAt={h02} thinkId="h02" selectId="h03" revealAt={p11}
      label="ទាយមើល · ច្បាប់ថ្មី" /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 440}}>
        <Panel glow={T.a1} style={{minHeight: 480}}>
          <div style={{fontFamily: 'monospace', fontSize: 52, textAlign: 'center', margin: '10px 0 24px'}}>"Hello, Dara."</div>
          {f >= p07 && f < p08 && <div style={{textAlign: 'center'}}><Tag c={T.a3}>Whitespace split</Tag><div style={{marginTop: 10}}><Chip t="Hello," c={T.a3} /><Chip t="Dara." c={T.a3} /></div>
            <div style={{fontFamily: KH, fontSize: 26, color: T.coral, marginTop: 10}}>សញ្ញានៅជាប់ពាក្យ ✗</div></div>}
          {f >= p08 && <div style={{textAlign: 'center'}}><Tag c={T.a1}>Split punctuation too</Tag><div style={{marginTop: 10}}>
            {['Hello', ',', 'Dara', '.'].map((t, i) => <Chip key={i} t={t} c={t.length === 1 ? T.a1 : T.a2} dx={(i - 1.5) * 18 * cut} s={i % 2 && f >= p11 ? 1 + .1 * Math.sin(Math.PI * ramp(f, p11 + 10, p11 + 26)) : 1} />)}</div>
            {f >= p11 && <div style={{fontFamily: KH, fontSize: 30, color: T.a2, marginTop: 10}}>4 Tokens ✓</div>}</div>}
          {f >= p09 && <div style={{display: 'flex', gap: 10, justifyContent: 'center', marginTop: 24, flexWrap: 'wrap'}}>
            {['?', '"', "'", '--', '!', ';', '(', ')'].map((c, i) => <span key={i} style={{fontFamily: 'monospace', fontSize: 34, padding: '6px 14px', borderRadius: 10, border: `2px solid ${c === '--' && f >= p10 ? T.a2 : '#ffffff40'}`,
              color: c === '--' && f >= p10 ? T.a2 : T.ink, transform: `scale(${f >= p09 + i * 5 ? pop(f, p09 + i * 5) : 0})`}}>{c}</span>)}</div>}
          {f >= p09 && <div style={{fontFamily: KH, fontSize: 22, color: T.dim, textAlign: 'center', marginTop: 10}}>Regular Expression · ឧ. "Is this-- a test?" → Is | this | -- | a | test | ?</div>}
        </Panel>
      </div>}
    <ThinkRing f={f} id="h02" x={180} y={1010} />
    <ReadCard f={f} start={at('h04')}>អនុវត្តច្បាប់ដូចគ្នាលើរឿង The Verdict ទាំងមូល → 4,690 Tokens (មិនរាប់ Whitespace)។ ផ្ទៀងផ្ទាត់ដោយ Code។</ReadCard>
  </>;
};

const CaseScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p12'), p13 = at('p13'), p14 = at('p14');
  const lower = f >= p14 + 50;
  return <>
    <Heading f={f} start={s} en="Keep Capitalization" kh="អក្សរធំ បង្ហាញឈ្មោះ ឬការចាប់ផ្ដើមប្រយោគ" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 450}}>
      <Panel glow={T.a3} style={{minHeight: 420}}>
        <div style={{textAlign: 'center'}}>{(lower ? ['hello', ',', 'dara', '.'] : ['Hello', ',', 'Dara', '.']).map((t, i) => <Chip key={i} t={t} c={!lower && f >= p13 && (i === 0 || i === 2) ? T.a3 : T.ink} />)}</div>
        {f >= p14 && <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, marginTop: 30, fontFamily: FONT, fontSize: 28}}>
          <span>lowercase all</span><div style={{width: 90, height: 46, borderRadius: 23, background: lower ? T.coral : '#ffffff22', position: 'relative'}}>
            <div style={{position: 'absolute', top: 5, left: lower ? 49 : 5, width: 36, height: 36, borderRadius: '50%', background: '#fff'}} /></div></div>}
        {lower && <div style={{fontFamily: KH, fontSize: 28, color: T.coral, textAlign: 'center', marginTop: 20}}>បាត់ព័ត៌មាន៖ ឈ្មោះ «Dara» មើលមិនដឹង ✗ → សៀវភៅរក្សាអក្សរធំ</div>}
      </Panel>
    </div>
  </>;
};

const SpaceScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p15'), p16 = at('p16'), p18 = at('p18');
  return <>
    <Heading f={f} start={s} en="Whitespace: Drop or Keep?" kh="ឧទាហរណ៍នេះដក Whitespace ចេញ" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 450}}>
      <Panel style={{minHeight: 420}}>
        {f < p16 ? <div style={{textAlign: 'center'}}>{['Hello', ',', '␣', 'Dara', '.'].map((t, i) => <Chip key={i} t={t} c={t === '␣' ? T.coral : T.a2} s={t === '␣' ? 1 - ease(ramp(f, s + 30, s + 60)) : 1} />)}
          <div style={{fontFamily: KH, fontSize: 26, color: T.dim, marginTop: 14}}>លំដាប់ខ្លីជាងមុន</div></div> :
          <div><Tag c={T.a3}>Python · Indentation</Tag>
            <pre style={{fontFamily: 'monospace', fontSize: 34, lineHeight: 1.5, margin: '16px 0', color: T.ink}}>{'def greet():\n'}<span style={{background: `${T.a2}55`}}>{'    '}</span>{'return "Hi"'}</pre>
            <div style={{fontFamily: KH, fontSize: 26, color: T.a2}}>ចន្លោះទទេមានន័យ → ត្រូវរក្សាទុក</div>
            {f >= p18 && <div style={{fontFamily: KH, fontSize: 24, color: T.dim, marginTop: 14}}>មេរៀនក្រោយ៖ Tokenizer ដែលរក្សាចន្លោះទទេ</div>}</div>}
      </Panel>
    </div>
  </>;
};

const QuizScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('p19')} en="Quick Check · Where Does the Comma Go?" kh="ក្បៀសនៅជាប់ Hello ឬក្លាយជា Token ដាច់ដោយឡែក?" color={T.gold} />
  <Quiz f={f} prompt={<span style={{fontFamily: 'monospace'}}>Hello, → ?</span>} promptH={70} options={['“Hello,” (one Token)', '“Hello” + “,” (two Tokens)']} correct={1} showAt={at('p20') + 60} thinkId="h05" selectId="h06" revealAt={at('h07')}
    why="ច្បាប់ថ្មីបំបែកសញ្ញាវណ្ណយុត្តិ → «,» ក្លាយជា Token ដាច់ដោយឡែក។" />
  <ThinkRing f={f} id="h05" x={180} y={1010} />
</>;
const RecapScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('h08')} en="Recap · Tokenizing Text" kh="សង្ខេប §2.2" color={T.a1} />
  <Checklist f={f} start={at('h08')} top={420} rows={[
    {en: 'Split on whitespace + punctuation', kh: 'Hello · , · Dara · .', c: T.a1}, {en: 'Regular Expression', kh: '? " \' -- ក៏ក្លាយជា Token', c: T.a2},
    {en: 'Keep capitalization', kh: 'ឈ្មោះ និងការចាប់ផ្ដើមប្រយោគ', c: T.a3}, {en: 'The Verdict → 4,690 Tokens', kh: '20,479 តួអក្សរ · Whitespace ត្រូវបានដកចេញ', c: T.gold}]} />
</>;

export const Lesson22TokenizingTextComparison: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 2.2 · TOKENIZING TEXT · COMPARISON EDITION"
    scenes={{title: TitleScene, verdict: VerdictScene, split: SplitScene, case: CaseScene, space: SpaceScene, quiz: QuizScene, recap: RecapScene}}
    hues={{title: '#3a1840', verdict: '#3a3410', split: '#3a1840', case: '#103a4a', space: '#3a3410', quiz: '#3a3410', recap: '#3a1840'}} />;
