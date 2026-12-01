import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 2.4 — Special Context Tokens (Comparison Edition). Identity: "Signal Flags" — harbor navy, signal red and yellow flags, dot field. */
export const compositionId = 'Lesson24SpecialContextTokensComparison';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-2-4-special-context-tokens-comparison';
const T: Theme = {bg0: '#060d1c', bg1: '#11284a', ink: '#f4f7ff', dim: 'rgba(220,228,250,0.62)', a1: '#ff4d4d', a2: '#ffd23f', a3: '#4fd1c5',
  gold: '#ffd166', coral: '#ff4d4d', panel: 'rgba(8,18,38,0.92)', line: 'rgba(255,210,63,0.35)', motif: 'dots'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;

const Flag: React.FC<{label: string; c: string; s?: number; wave?: number}> = ({label, c, s = 1, wave = 0}) =>
  <div style={{display: 'inline-flex', alignItems: 'flex-start', gap: 0, transform: `scale(${s})`, margin: 8}}>
    <div style={{width: 6, height: 110, background: '#ccd', borderRadius: 3}} />
    <div style={{padding: '12px 18px', background: c, color: '#101020', fontFamily: 'monospace', fontWeight: 800, fontSize: 30, borderRadius: '0 10px 10px 0', transform: `skewY(${Math.sin(wave / 8) * 3}deg)`}}>{label}</div>
  </div>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const p03 = at('p03');
  return <>
    <Title f={f} lesson="Lesson 2.4" title="Special Context Tokens" sub="Build a Large Language Model (From Scratch) · §2.4 · pp. 29–32" />
    {f >= p03 && <div style={{position: 'absolute', left: 64, right: 64, top: 700, display: 'flex', justifyContent: 'center', gap: 40}}>
      <div style={{textAlign: 'center'}}><Flag label="<|unk|>" c={T.a2} s={pop(f, p03 + 20)} wave={f} /><div style={{fontFamily: KH, fontSize: 24, color: T.dim}}>ពាក្យគ្មានក្នុង Vocabulary</div></div>
      <div style={{textAlign: 'center'}}><Flag label="<|endoftext|>" c={T.a1} s={f >= p03 + 60 ? pop(f, p03 + 60) : 0} wave={f + 20} /><div style={{fontFamily: KH, fontSize: 24, color: T.dim}}>ព្រំដែនរវាងឯកសារ</div></div>
    </div>}
  </>;
};

const UnkScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p04'), p05 = at('p05'), p06 = at('p06'), h01 = at('h01'), p07 = at('p07'), p08 = at('p08');
  const quiz = f >= h01 && f < p07;
  return <>
    <Heading f={f} start={s} en="Unknown Words → <|unk|>" kh="SimpleTokenizerV2 ជំនួសពាក្យមិនស្គាល់" color={T.a2} />
    {quiz ? <Quiz f={f} prompt={<span style={{fontFamily: 'monospace', fontSize: 34}}>decode(encode("Mira")) → ?</span>} promptH={70} options={['"Mira"', '"<|unk|>"', 'Error']} correct={1}
      showAt={h01} thinkId="h01" selectId="h02" revealAt={p07} mono label="ទាយមើល · Decode" /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 440}}>
        <Panel glow={T.a2} style={{minHeight: 440, textAlign: 'center'}}>
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, marginTop: 30}}>
            <span style={{fontFamily: 'monospace', fontSize: 50, padding: '10px 22px', borderRadius: 14, border: `3px dashed ${f >= p05 ? T.coral : T.ink}`, opacity: f >= p06 + 30 ? .3 : 1}}>Mira</span>
            {f >= p06 && <><span style={{fontSize: 44, color: T.dim}}>→</span><Flag label="<|unk|>" c={T.a2} s={pop(f, p06 + 30)} wave={f} /></>}
          </div>
          {f >= p07 && <div style={{fontFamily: 'monospace', fontSize: 34, marginTop: 30}}>decode → <span style={{color: T.a2}}>"&lt;|unk|&gt;"</span></div>}
          {f >= p08 && <div style={{fontFamily: KH, fontSize: 28, color: T.coral, marginTop: 20}}>ពាក្យដើម «Mira» បាត់ — ព្រោះត្រូវបានជំនួសរួច</div>}
        </Panel>
      </div>}
    <ThinkRing f={f} id="h01" x={180} y={1010} />
  </>;
};

const EotScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p09'), h03 = at('h03');
  const j = ease(ramp(f, s + 30, s + 70));
  return <>
    <Heading f={f} start={s} en="<|endoftext|> Between Documents" kh="ភ្ជាប់ឯកសារឯករាជ្យ ហើយសម្គាល់ព្រំដែន" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 440, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 * (1 - j)}}>
      <div style={{width: 300, background: '#fbf7ee', color: '#222', borderRadius: 12, padding: 16, fontFamily: FONT, fontSize: 26, transform: `translateX(${(1 - j) * -40}px)`}}>Hello, do you like tea?</div>
      <div style={{transform: `scale(${j})`}}><Flag label="<|endoftext|>" c={T.a1} wave={f} /></div>
      <div style={{width: 300, background: '#fbf7ee', color: '#222', borderRadius: 12, padding: 16, fontFamily: FONT, fontSize: 26, transform: `translateX(${(1 - j) * 40}px)`}}>In the sunlit terraces of the palace.</div>
    </div>
    <ReadCard f={f} start={h03}>Code របស់អ្នកនិពន្ធ៖ encode → [1131, 5, 355, 1126, 628, 975, 10, 1130, 55, …, 1131, 7]។ decode → «&lt;|unk|&gt;, do you like tea? &lt;|endoftext|&gt; In the sunlit terraces of the &lt;|unk|&gt;.»</ReadCard>
  </>;
};

const VocabScene: React.FC<{f: number}> = ({f}) => {
  const s = at('h04');
  const n = Math.round(1130 + 2 * ease(ramp(f, s + 40, s + 80)));
  return <>
    <Heading f={f} start={s} en="Vocabulary Grows by Two" kh="Special Tokens ពីរ ត្រូវបានបន្ថែមនៅចុងតារាង" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 440}}>
      <Panel glow={T.a3} style={{minHeight: 440, textAlign: 'center'}}>
        <div style={{fontFamily: FONT, fontSize: 90, fontWeight: 800, color: T.a3}}>{n.toLocaleString('en-US')}</div>
        <div style={{fontFamily: 'monospace', fontSize: 34, marginTop: 10}}>1,130 + 2 = 1,132</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 16, marginTop: 24, fontFamily: 'monospace', fontSize: 30}}>
          {[['<|endoftext|>', 1130, T.a1], ['<|unk|>', 1131, T.a2]].map(([t, i, c], k) => <span key={k} style={{padding: '8px 14px', borderRadius: 12, border: `3px solid ${c}`, color: c as string,
            transform: `scale(${f >= s + 80 + k * 15 ? pop(f, s + 80 + k * 15) : 0})`}}>{t as string} → {i as number}</span>)}</div>
        <div style={{fontFamily: KH, fontSize: 22, color: T.dim, marginTop: 20}}>តាម Code ផ្លូវការរបស់អ្នកនិពន្ធ (rasbt/LLMs-from-scratch)។ Regex ចាស់ (គ្មាន : ;) ផ្ដល់ 1,159 + 2 = 1,161។</div>
      </Panel>
    </div>
  </>;
};

const OthersScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p10'), p11 = at('p11'), p12 = at('p12'), p13 = at('p13');
  const toks = [' some', 'unknown', 'Place'];
  return <>
    <Heading f={f} start={s} en="Other Special Tokens · GPT-2" kh="BOS · EOS · PAD · Subword pieces" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel style={{minHeight: 500}}>
        {f < p12 ? <>
          <div style={{display: 'flex', justifyContent: 'center', flexWrap: 'wrap'}}>
            {[['[BOS]', 'ដើម', T.a3], ['[EOS]', 'ចុង', T.a1], ['[PAD]', 'បំពេញ', T.a2]].map(([l, k, c], i) => <div key={l} style={{textAlign: 'center', opacity: f >= s + i * 25 ? 1 : 0}}>
              <Flag label={l} c={c} wave={f + i * 10} /><div style={{fontFamily: KH, fontSize: 24}}>{k}</div></div>)}</div>
          {f >= p11 && <div style={{marginTop: 26, fontFamily: 'monospace', fontSize: 28}}>
            {[['The', 'cat', 'sat', 'down'], ['Hi', 'there']].map((row, r) => <div key={r} style={{display: 'flex', gap: 8, marginBottom: 8}}>{[...row, ...Array(4 - row.length).fill('[PAD]')].map((w, i) =>
              <span key={i} style={{flex: 1, textAlign: 'center', padding: '6px 4px', borderRadius: 8, border: `2px solid ${w === '[PAD]' ? T.a2 : '#ffffff40'}`, color: w === '[PAD]' ? T.a2 : T.ink,
                opacity: w === '[PAD]' ? ramp(f, p11 + 10 + i * 6, p11 + 20 + i * 6) : 1}}>{w}</span>)}</div>)}
            <div style={{fontFamily: KH, fontSize: 22, color: T.dim}}>ប្រវែងស្មើគ្នាក្នុង Batch (ឧទាហរណ៍)</div></div>}
        </> : <>
          <Tag c={T.a3}>GPT-2 Tokenizer · &lt;|endoftext|&gt; = 50256</Tag>
          <div style={{fontFamily: 'monospace', fontSize: 40, marginTop: 24}}>"someunknownPlace"</div>
          <div style={{display: 'flex', gap: 10, marginTop: 20}}>{toks.map((t, i) => <span key={t} style={{fontFamily: 'monospace', fontSize: 38, padding: '8px 14px', borderRadius: 12, border: `3px solid ${T.a3}`, color: T.a3, whiteSpace: 'pre',
            transform: `translateX(${(1 - ease(ramp(f, p12 + 30 + i * 15, p12 + 50 + i * 15))) * 60}px)`, opacity: ramp(f, p12 + 30 + i * 15, p12 + 45 + i * 15)}}>{t.replace(' ', '·')}</span>)}</div>
          <div style={{fontFamily: KH, fontSize: 24, color: T.dim, marginTop: 12}}>លទ្ធផល GPT-2 BPE ពិត (Token IDs 617 · 34680 · 27271)</div>
          {f >= p13 && <div style={{fontFamily: KH, fontSize: 28, color: T.a3, marginTop: 24}}>មិនត្រូវការ &lt;|unk|&gt; — មេរៀន 2.5 ពន្យល់ BPE</div>}
        </>}
      </Panel>
    </div>
  </>;
};

const QuizScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('p14')} en="Quick Check · Between Two Documents" kh="សញ្ញាណាដាក់ចន្លោះឯកសារពីរដែលមិនទាក់ទងគ្នា?" color={T.gold} />
  <Quiz f={f} prompt={<span style={{fontFamily: 'monospace'}}>doc A ? doc B</span>} promptH={70} options={['<|unk|>', '<|endoftext|>', '[PAD]']} correct={1} showAt={at('p15') + 30} thinkId="h05" selectId="h06" revealAt={at('h07')} mono
    why="<|endoftext|> សម្គាល់ព្រំដែនរវាងឯកសារឯករាជ្យ។" />
  <ThinkRing f={f} id="h05" x={180} y={1010} />
</>;
const RecapScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('h08')} en="Recap · Special Context Tokens" kh="សង្ខេប §2.4" color={T.a3} />
  <Checklist f={f} start={at('h08')} top={420} rows={[
    {en: '<|unk|> for unknown words', kh: 'Encode បាន ប៉ុន្តែពាក្យដើមបាត់ពេល Decode', c: T.a2}, {en: '<|endoftext|> between documents', kh: 'សម្គាល់ព្រំដែនពេលភ្ជាប់អត្ថបទ', c: T.a1},
    {en: '1,130 + 2 = 1,132', kh: 'IDs 1130 និង 1131 (Code អ្នកនិពន្ធ)', c: T.a3}, {en: 'BOS · EOS · PAD · GPT-2 subwords', kh: 'GPT-2 ប្រើ <|endoftext|> មិនត្រូវការ <|unk|>', c: T.gold}]} />
</>;

export const Lesson24SpecialContextTokensComparison: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 2.4 · SPECIAL CONTEXT TOKENS · COMPARISON EDITION"
    scenes={{title: TitleScene, unk: UnkScene, eot: EotScene, vocab: VocabScene, others: OthersScene, quiz: QuizScene, recap: RecapScene}}
    hues={{title: '#3a1418', unk: '#3a3410', eot: '#3a1418', vocab: '#0f3a38', others: '#3a3410', quiz: '#3a3410', recap: '#0f3a38'}} />;
