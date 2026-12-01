import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 2.5 — Byte Pair Encoding (Comparison Edition). Identity: "Merge Foundry" — deep plum, lime and amber letter tiles, hex field. */
export const compositionId = 'Lesson25BytePairEncodingComparison';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-2-5-byte-pair-encoding-comparison';
const T: Theme = {bg0: '#120a1c', bg1: '#2c1840', ink: '#fbf6ff', dim: 'rgba(236,224,250,0.64)', a1: '#b6f24a', a2: '#ffb347', a3: '#7fd4ff',
  gold: '#ffd166', coral: '#ff7a8a', panel: 'rgba(24,14,36,0.93)', line: 'rgba(182,242,74,0.35)', motif: 'hex'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;
const MONO = 'DejaVu Sans Mono, monospace';
const PAL = ['#b6f24a', '#ffb347', '#7fd4ff', '#ff7a8a', '#d9a6ff', '#ffe066'];

const Tile: React.FC<{t: string; c: string; s?: number; w?: number; glow?: boolean}> = ({t, c, s = 1, w, glow}) =>
  <div style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: w ?? 64, height: 74, padding: '0 14px', margin: 5, borderRadius: 14,
    background: c, color: '#16101e', fontFamily: MONO, fontWeight: 800, fontSize: 40, transform: `scale(${s})`, boxShadow: glow ? `0 0 28px ${c}` : '0 4px 0 rgba(0,0,0,.35)', whiteSpace: 'pre'}}>{t}</div>;

// Toy corpus (book §2.5 idea; frequent-pair rule, Sennrich et al.). Verified by own counting script: l+o 3, o+w 2, o+t 1 → lo+w 2, lo+t 1.
const TitleScene: React.FC<{f: number}> = ({f}) => {
  const p01 = at('p01'), p02 = at('p02');
  const sh = ease(ramp(f, p02 + 10, p02 + 50));
  const pieces = ['Ak', 'w', 'ir', 'w', '␣', 'ier'];
  return <>
    <Title f={f} lesson="Lesson 2.5" title="Byte Pair Encoding" sub="Build a Large Language Model (From Scratch) · §2.5 · pp. 33–34" />
    {f >= p01 + 50 && <div style={{position: 'absolute', left: 64, right: 64, top: 760, textAlign: 'center', opacity: ramp(f, p01 + 50, p01 + 64)}}>
      <div style={{fontFamily: KH, fontSize: 26, color: T.dim, marginBottom: 12}}>ពាក្យមិនស្គាល់ · unknown word</div>
      <div style={{display: 'flex', justifyContent: 'center'}}>
        {pieces.map((p, i) => <div key={i} style={{transform: `translate(${(i - 2.5) * 26 * sh}px, ${Math.sin(i * 1.7) * 30 * sh}px) rotate(${(i % 2 ? 6 : -6) * sh}deg)`}}>
          <Tile t={p} c={sh > .05 ? PAL[i] : '#f1e9ff'} w={40} /></div>)}
      </div>
    </div>}
  </>;
};

const PairRow: React.FC<{a: string; n: number; hot?: boolean; s: number}> = ({a, n, hot, s}) =>
  <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10, opacity: s, transform: `translateX(${(1 - s) * 40}px)`}}>
    <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 800, color: hot ? T.a1 : T.ink, minWidth: 140}}>{a}</span>
    <div style={{height: 26, width: n * 70 * s, background: hot ? T.a1 : '#ffffff40', borderRadius: 8}} />
    <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: hot ? T.a1 : T.dim}}>×{n}</span>
  </div>;

const MergeScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p03'), h01 = at('h01'), p04 = at('p04'), p05 = at('p05'), h03 = at('h03');
  const quiz = f >= h01 && f < p04;
  const m1 = ease(ramp(f, p04 + 40, p04 + 70)), m2 = ease(ramp(f, p05 + 40, p05 + 70));
  const words = ['low', 'low', 'lot'];
  const rowTiles = (w: string, r: number) => {
    if (m2 > .5 && r < 2) return [{t: 'low', c: T.a1, g: true}];
    if (m1 > .5) return [{t: 'lo', c: T.a2, g: m1 < 1 && f < p05}, {t: w[2], c: '#f1e9ff', g: false}];
    return w.split('').map((ch) => ({t: ch, c: '#f1e9ff', g: false}));
  };
  return <>
    <Heading f={f} start={s} en="Merge the Most Frequent Pair" kh="ឧទាហរណ៍សាមញ្ញ៖ low · low · lot" color={T.a1} />
    {quiz ? <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 34}}>low · low · lot → merge ?</span>} promptH={70} options={['o + w', 'l + o', 'o + t']} correct={1}
      showAt={h01} thinkId="h01" selectId="h02" revealAt={p04} mono label="ជ្រើសរើស Merge · Choose" /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
        <Panel glow={T.a1} style={{minHeight: 470}}>
          <div style={{display: 'flex', gap: 30}}>
            <div style={{flex: 1}}>
              {words.map((w, r) => <div key={r} style={{display: 'flex', alignItems: 'center', opacity: ramp(f, s + 10 + r * 12, s + 22 + r * 12)}}>
                <span style={{fontFamily: FONT, fontSize: 22, color: T.dim, width: 70}}>#{r + 1}</span>
                {rowTiles(w, r).map((x, i) => <Tile key={i + x.t} t={x.t} c={x.c} glow={x.g} s={x.t.length > 1 ? (x.t === 'low' ? pop(f, p05 + 40) : f < p05 ? pop(f, p04 + 40) : 1) : 1} />)}
              </div>)}
            </div>
            <div style={{flex: 1, paddingTop: 10}}>
              {f >= p04 && f < p05 + 20 && <>
                <Tag c={T.a2}>Step 1 · រាប់គូ</Tag><div style={{height: 14}} />
                <PairRow a="l + o" n={3} hot s={ease(ramp(f, p04, p04 + 12))} />
                <PairRow a="o + w" n={2} s={ease(ramp(f, p04 + 6, p04 + 18))} />
                <PairRow a="o + t" n={1} s={ease(ramp(f, p04 + 12, p04 + 24))} />
              </>}
              {f >= p05 + 20 && <>
                <Tag c={T.a1}>Step 2 · រាប់ម្ដងទៀត</Tag><div style={{height: 14}} />
                <PairRow a="lo + w" n={2} hot s={ease(ramp(f, p05 + 20, p05 + 32))} />
                <PairRow a="lo + t" n={1} s={ease(ramp(f, p05 + 26, p05 + 38))} />
              </>}
            </div>
          </div>
          {f >= p05 + 70 && <div style={{marginTop: 18, fontFamily: KH, fontSize: 26, color: T.a1, opacity: ramp(f, p05 + 70, p05 + 84)}}>Vocabulary ថ្មី៖ lo · low (ពីរ merges)</div>}
        </Panel>
      </div>}
    <ReadCard f={f} start={h03}>នេះជាឧទាហរណ៍បង្រៀនសាមញ្ញ មិនមែនជាលំដាប់ merge ពិតរបស់ GPT-2 ទេ។ GPT-2 បានរៀន merges ពី Training Data ធំ។</ReadCard>
  </>;
};

// Verified with tiktoken GPT-2 encoding (author repo vocab.bpe / encoder.json): book §2.5 sentence.
const BOOK: [string, number][] = [['Hello', 15496], [',', 11], [' do', 466], [' you', 345], [' like', 588], [' tea', 8887], ['?', 30], [' ', 220], ['<|endoftext|>', 50256],
  [' In', 554], [' the', 262], [' sun', 4252], ['lit', 18250], [' terr', 8812], ['aces', 2114], [' of', 286], [' some', 617], ['unknown', 34680], ['Place', 27271], ['.', 13]];
const vis = (t: string) => t.replace(/ /g, '·');

const TiktokenScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p06'), p07 = at('p07'), p08 = at('p08'), h04 = at('h04');
  const cnt = Math.round(50257 * ease(ramp(f, p08 + 20, p08 + 150)));
  if (f >= h04) return <>
    <Heading f={f} start={s} en="tiktoken · Book Example" kh="ប្រយោគក្នុងសៀវភៅ → 20 Token IDs" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 420, display: 'flex', flexWrap: 'wrap', gap: 8}}>
      {BOOK.map(([t, id], i) => { const st = h04 + i * 5; const on = f >= st;
        const hot = ['unknown', 'Place', ' some'].includes(t); const eot = id === 50256;
        return <div key={i} style={{opacity: on ? 1 : 0, transform: `scale(${on ? pop(f, st) : 0})`, padding: '8px 10px', borderRadius: 12, background: eot ? T.coral : hot ? T.a2 : '#f1e9ff',
          color: '#16101e', textAlign: 'center', minWidth: 60}}>
          <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, whiteSpace: 'pre'}}>{vis(t)}</div>
          <div style={{fontFamily: MONO, fontSize: 20, opacity: .75}}>{id}</div></div>; })}
    </div>
    <ReadCard f={f} start={h04 + 40} top={1000}>someunknownPlace → some · unknown · Place។ allowed_special ឲ្យ &lt;|endoftext|&gt; ទទួលបាន ID 50256។ Decode ផ្ដល់ប្រយោគដើមវិញ។</ReadCard>
  </>;
  const flow = ease(ramp(f, p07, p07 + 40)), back = ease(ramp(f, p07 + 50, p07 + 90));
  return <>
    <Heading f={f} start={s} en="GPT-2 Tokenizer with tiktoken" kh="tiktoken.get_encoding(&quot;gpt2&quot;)" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={T.a3} style={{minHeight: 470}}>
        <div style={{fontFamily: MONO, fontSize: 30, color: T.a3, transform: `scale(${pop(f, s + 8)})`, transformOrigin: 'left'}}>tokenizer = tiktoken.get_encoding("gpt2")</div>
        {f >= p07 && <div style={{marginTop: 28}}>
          <div style={{fontFamily: MONO, fontSize: 30}}>"Hello, do you like tea?"</div>
          <div style={{fontFamily: FONT, fontSize: 26, color: T.a1, margin: '10px 0'}}>encode ↓</div>
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>{BOOK.slice(0, 7).map(([, id], i) =>
            <span key={i} style={{fontFamily: MONO, fontSize: 28, padding: '4px 10px', borderRadius: 10, background: PAL[i % 6], color: '#16101e', fontWeight: 800,
              opacity: ramp(f, p07 + 10 + i * 4, p07 + 16 + i * 4), transform: `translateY(${(1 - flow) * -30}px)`}}>{id}</span>)}</div>
          {back > 0 && <><div style={{fontFamily: FONT, fontSize: 26, color: T.a2, margin: '10px 0', opacity: back}}>decode ↓</div>
            <div style={{fontFamily: MONO, fontSize: 30, opacity: back}}>"Hello, do you like tea?"</div></>}
        </div>}
        {f >= p08 && <div style={{position: 'absolute', right: 40, bottom: 30, textAlign: 'right'}}>
          <div style={{fontFamily: FONT, fontSize: 22, color: T.dim}}>Vocabulary size</div>
          <div style={{fontFamily: MONO, fontSize: 64, fontWeight: 800, color: T.a1}}>{cnt.toLocaleString('en-US')}</div>
          {f >= p08 + 60 && <div style={{display: 'inline-block', marginTop: 6, padding: '6px 14px', borderRadius: 10, background: T.coral, color: '#16101e', fontFamily: MONO, fontSize: 26, fontWeight: 800,
            transform: `scale(${pop(f, p08 + 60)})`}}>&lt;|endoftext|&gt; = 50256</div>}
        </div>}
      </Panel>
    </div>
  </>;
};

const AK: [string, number][] = [['Ak', 33901], ['w', 86], ['ir', 343], ['w', 86], [' ', 220], ['ier', 959]];
const UnknownScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p09'), p10 = at('p10'), p11 = at('p11'), p12 = at('p12'), h05 = at('h05');
  const shown = (i: number) => i < 4 ? s + 40 + i * 30 : p10 + (i - 4) * 18;
  const join = ease(ramp(f, p11, p11 + 30));
  return <>
    <Heading f={f} start={s} en="Unknown Word → Known Pieces" kh="Akwirw ier · គ្មាន &lt;|unk|&gt;" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={T.a2} style={{minHeight: 470, textAlign: 'center'}}>
        <div style={{fontFamily: MONO, fontSize: 60, fontWeight: 800, letterSpacing: 2, marginTop: 10}}>"Akwirw ier"</div>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 34, gap: 18 * (1 - join)}}>
          {AK.map(([t, id], i) => { const st = shown(i); const on = f >= st;
            return <div key={i} style={{opacity: on ? 1 : 0, transform: `translateY(${on ? (1 - pop(f, st)) * -80 : 0}px)`}}>
              <Tile t={vis(t)} c={PAL[i]} w={40} glow={join > .9} />
              <div style={{fontFamily: MONO, fontSize: 24, color: T.dim, marginTop: 6, opacity: 1 - join}}>{id}</div></div>; })}
        </div>
        {f >= p11 && <div style={{fontFamily: FONT, fontSize: 28, color: T.a1, marginTop: 20, opacity: ramp(f, p11 + 20, p11 + 34)}}>decode → "Akwirw ier"</div>}
        {f >= p12 && <div style={{display: 'inline-block', marginTop: 22, padding: '10px 22px', borderRadius: 999, border: `3px solid ${T.a1}`, fontFamily: KH, fontSize: 28, color: T.a1,
          transform: `scale(${pop(f, p12)})`}}>គំរូទទួលបាន · no &lt;|unk|&gt; needed</div>}
      </Panel>
    </div>
    <ReadCard f={f} start={h05}>Token IDs៖ 33901 · 86 · 343 · 86 · 220 · 959 (Exercise 2.1)។ ID 220 គឺចន្លោះទទេមួយ។</ReadCard>
  </>;
};

const QuizScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('p13')} en="Quick Check · Unknown Words" kh="GPT-2 ធ្វើអ្វីពេលជួបពាក្យមិនស្គាល់?" color={T.gold} />
  <Quiz f={f} prompt={<span style={{fontFamily: MONO, fontSize: 34}}>GPT-2 + "Akwirw ier" → ?</span>} promptH={70} options={['Replace with <|unk|>', 'Split into subword pieces (BPE)']} correct={1}
    showAt={at('p14')} thinkId="h06" selectId="h07" revealAt={at('h08')} mono why="BPE បំបែកជាបំណែកដែលមានក្នុង Vocabulary ដូច្នេះ GPT-2 មិនត្រូវការ &lt;|unk|&gt; ទេ។" />
  <ThinkRing f={f} id="h06" x={180} y={1010} />
</>;

const RecapScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('h09')} en="Recap · Byte Pair Encoding" kh="សង្ខេប §2.5" color={T.a1} />
  <Checklist f={f} start={at('h09')} gap={26} top={420} rows={[
    {en: 'Merge the most frequent pair', kh: 'l+o (×3) → lo, បន្ទាប់ lo+w (×2) → low', c: T.a1},
    {en: 'tiktoken · GPT-2 encoding', kh: 'encode → Token IDs · decode → អត្ថបទ', c: T.a3},
    {en: '50,257 entries · <|endoftext|> = 50256', kh: 'Vocabulary របស់ GPT-2', c: T.coral},
    {en: 'Unknown words → subword pieces', kh: 'Akwirw ier → Ak · w · ir · w · ␣ · ier', c: T.a2}]} />
</>;

export const Lesson25BytePairEncodingComparison: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 2.5 · BYTE PAIR ENCODING · COMPARISON EDITION"
    scenes={{title: TitleScene, merge: MergeScene, tiktoken: TiktokenScene, unknown: UnknownScene, quiz: QuizScene, recap: RecapScene}}
    hues={{title: '#3a1f55', merge: '#2f4a14', tiktoken: '#173a52', unknown: '#523514', quiz: '#4a3c18', recap: '#2f4a14'}} />;
