import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 1.4 — Inside the Transformer (Comparison Edition). Identity: "Twin Towers" — deep navy, magenta + cyan, hex field. */
export const compositionId = 'Lesson14InsideTheTransformerComparison';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-1-4-inside-the-transformer-comparison';
const T: Theme = {bg0: '#070b1d', bg1: '#13204a', ink: '#f2f5ff', dim: 'rgba(220,228,255,0.62)', a1: '#ff5fd2', a2: '#3fe0ff', a3: '#b6ff6b',
  gold: '#ffd166', coral: '#ff7a59', panel: 'rgba(10,16,42,0.9)', line: 'rgba(63,224,255,0.35)', motif: 'hex'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;

const Tower: React.FC<{label: string; c: string; glow: number; x: number; w?: number; h?: number}> = ({label, c, glow, x, w = 300, h = 360}) =>
  <div style={{position: 'absolute', left: x, top: 0, width: w, height: h, borderRadius: 26, border: `4px solid ${c}`, background: `${c}${glow > .5 ? '26' : '0d'}`, boxShadow: glow > .5 ? `0 0 40px ${c}66` : 'none'}}>
    {[0, 1, 2, 3].map(i => <div key={i} style={{margin: '18px 22px 0', height: 46, borderRadius: 12, border: `2px solid ${c}88`, fontFamily: FONT, fontSize: 18, color: `${c}`, display: 'grid', placeItems: 'center'}}>layer {i + 1}</div>)}
    <div style={{position: 'absolute', bottom: 12, width: '100%', textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: c}}>{label}</div>
  </div>;

const TitleScene: React.FC<{f: number}> = ({f}) => <Title f={f} lesson="Lesson 1.4" title="Inside the Transformer" sub="Build a Large Language Model (From Scratch) · §1.4 · pp. 7–9"
  chips={['Encoder', 'Decoder', 'Self-Attention']} chipsAt={at('p02')} />;

const ArchScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p03'), p04 = at('p04'), p05 = at('p05'), p06 = at('p06'), p07 = at('p07');
  const out = ['ខ្ញុំ', 'ចូលចិត្ត', 'សៀវភៅ'];
  return <>
    <Heading f={f} start={s} en="Encoder → Decoder" kh="Transformer ដើម (2017) សម្រាប់ Machine Translation" color={T.a2} />
    {f < p04 && <div style={{position: 'absolute', left: 200, top: 470, width: 680, background: '#fbf7ee', color: '#222', borderRadius: 14, padding: 30, transform: `rotate(-2deg) scale(${pop(f, s)})`}}>
      <div style={{fontFamily: 'serif', fontSize: 40, fontWeight: 700}}>Attention Is All You Need</div><div style={{fontFamily: FONT, fontSize: 24, color: '#555', marginTop: 8}}>Vaswani et al. · 2017 · Machine Translation</div></div>}
    {f >= p04 && <div style={{position: 'absolute', left: 64, right: 64, top: 430, height: 540}}>
      <div style={{fontFamily: FONT, fontSize: 30, color: T.ink, marginBottom: 8}}>“I like books.”</div>
      <div style={{position: 'relative', height: 380, marginTop: 10}}>
        <Tower label="Encoder" c={T.a2} glow={f < p06 ? 1 : 0} x={0} />
        <Tower label="Decoder" c={T.a1} glow={f >= p06 ? 1 : 0} x={650} w={300} />
        {/* vectors bridge */}
        {f >= p05 && Array.from({length: 4}).map((_, i) => {
          const t = ease(ramp(f, p05 + i * 8, p05 + 30 + i * 8));
          return <div key={i} style={{position: 'absolute', left: 310 + t * 280, top: 80 + i * 60, display: 'flex', gap: 4, opacity: f >= p06 + 40 ? .5 : 1}}>
            {[0, 1, 2, 3, 4].map(k => <div key={k} style={{width: 10, height: 14 + ((i * 7 + k * 13) % 30), background: T.a3, borderRadius: 3, alignSelf: 'flex-end'}} />)}</div>;
        })}
      </div>
      {f >= p05 && <div style={{fontFamily: KH, fontSize: 26, color: T.a3}}>Vectors = ក្រុមលេខ តំណាងពាក្យតាមបរិបទ</div>}
      {f >= p07 && <div style={{display: 'flex', gap: 12, marginTop: 10, justifyContent: 'flex-end'}}>
        {out.map((w, i) => { const st = p07 + 10 + i * 22; return f >= st ? <div key={w} style={{fontFamily: KH, fontSize: 32, padding: '6px 16px', borderRadius: 12, border: `2px solid ${T.a1}`, color: T.a1, transform: `scale(${pop(f, st)})`}}>{w}</div> : null; })}
        <span style={{fontFamily: KH, fontSize: 22, color: T.dim, alignSelf: 'center'}}>មួយជំហានម្ដងៗ</span></div>}
    </div>}
    <ReadCard f={f} start={at('h01')}>Encoder និង Decoder មានស្រទាប់ (layers) ជាច្រើន ភ្ជាប់គ្នាដោយ Self-Attention។ ឯកសារដើម៖ «Attention Is All You Need» (2017)។</ReadCard>
  </>;
};

const AttnScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p08'), h02 = at('h02'), p09 = at('p09'), p10 = at('p10');
  const words = ['She', 'deposited', 'cash', 'at', 'the', 'bank'];
  const xs = [40, 140, 330, 460, 540, 650];
  const beam = ease(ramp(f, p09 + 20, p09 + 60));
  return <>
    <Heading f={f} start={s} en="Self-Attention" kh="ពាក្យមួយប្រើព័ត៌មានពីពាក្យដែលពាក់ព័ន្ធ" color={T.a1} />
    {f >= h02 && f < p09 ? <Quiz f={f} prompt={<span style={{fontFamily: FONT, fontSize: 34}}>She deposited cash at the <u>bank</u></span>} options={['She · at', 'deposited · cash', 'the · at']} correct={1}
      showAt={h02} thinkId="h02" selectId="h03" revealAt={p09} label="ពាក្យណាបញ្ជាក់ន័យ «bank»?" /> : <div style={{position: 'absolute', left: 64, right: 64, top: 440}}>
      <Panel glow={T.a1} style={{height: 460, position: 'relative'}}>
        <div style={{fontFamily: KH, fontSize: 26, color: T.dim}}>ឧទាហរណ៍បង្ហាញ · គ្មានលេខទម្ងន់ពិត</div>
        <svg width="890" height="300" viewBox="0 0 890 300" style={{position: 'absolute', left: 10, top: 70}}>
          {[1, 2].map(i => <path key={i} d={`M${xs[i] + 60} 220 C ${xs[i] + 60} 60, ${xs[5] + 50} 60, ${xs[5] + 50} 215`} stroke={T.a1} strokeWidth={10} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - beam} />)}
        </svg>
        <div style={{position: 'absolute', left: 30, right: 30, top: 300, display: 'flex', gap: 12}}>
          {words.map((w, i) => { const hot = f >= p09 && (i === 1 || i === 2); return <div key={w} style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, padding: '8px 12px', borderRadius: 12,
            background: i === 5 ? `${T.a2}33` : hot ? `${T.a1}33` : '#ffffff0d', color: i === 5 ? T.a2 : hot ? T.a1 : T.ink, border: `2px solid ${i === 5 ? T.a2 : hot ? T.a1 : 'transparent'}`}}>{w}</div>; })}
        </div>
        {f >= p10 && <div style={{position: 'absolute', bottom: 24, left: 30, fontFamily: KH, fontSize: 28, color: T.a2, opacity: ramp(f, p10, p10 + 12)}}>bank = ធនាគារ (មិនមែនមាត់ទន្លេ) · ទោះនៅឆ្ងាយពីគ្នា</div>}
      </Panel>
    </div>}
    <ThinkRing f={f} id="h02" x={180} y={1010} />
  </>;
};

const BertGptScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p11'), p12 = at('p12'), p13 = at('p13'), p14 = at('p14');
  const gptOn = f >= p13 + 100;
  return <>
    <Heading f={f} start={s} en="BERT (Encoder) vs GPT (Decoder)" kh="ទាយពាក្យដែលលាក់ · ទាយ Token បន្ទាប់" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, display: 'flex', gap: 20}}>
      <Panel glow={!gptOn ? T.a2 : '#ffffff25'} style={{flex: 1, minHeight: 470}}>
        <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: T.a2}}>BERT</div><Tag c={T.a2}>Encoder</Tag>
        {f >= p12 && <div style={{fontFamily: FONT, fontSize: 28, marginTop: 30, lineHeight: 1.6}}>The club meets on <span style={{padding: '2px 10px', borderRadius: 8, background: f >= p12 + 40 ? `${T.a2}44` : '#ffffff22', color: T.a2}}>{f >= p12 + 40 ? 'Friday' : '[MASK]'}</span>.</div>}
        {f >= p13 && <div style={{fontFamily: KH, fontSize: 24, color: T.dim, marginTop: 20}}>ល្អសម្រាប់ Text Classification</div>}
      </Panel>
      <Panel glow={gptOn ? T.a1 : '#ffffff25'} style={{flex: 1, minHeight: 470, opacity: f >= p13 + 100 ? 1 : .35}}>
        <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: T.a1}}>GPT</div><Tag c={T.a1}>Decoder</Tag>
        {f >= p14 && <div style={{fontFamily: FONT, fontSize: 28, marginTop: 30, lineHeight: 1.6}}>The club meets {['on', 'Friday', 'at', 'noon'].slice(0, 1 + Math.floor(ramp(f, p14, p14 + 80) * 3)).map((w, i, a) =>
          <span key={i} style={{color: i === a.length - 1 ? T.a1 : T.ink}}>{w} </span>)}</div>}
      </Panel>
    </div>
    <ReadCard f={f} start={at('h04')}>BERT = Bidirectional Encoder Representations from Transformers · GPT = Generative Pretrained Transformer។ X (Twitter) ប្រើ BERT ដើម្បីរកមាតិកាពុល (toxic content)។</ReadCard>
  </>;
};

const ShotsScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p15'), p16 = at('p16'), p17 = at('p17'), p18 = at('p18');
  const take = ease(ramp(f, s, s + 16));
  const Bubble: React.FC<{lines: string[]; c: string; st: number; tag: string}> = ({lines, c, st, tag}) => <div style={{marginTop: 18, transform: `scale(${pop(f, st)})`, transformOrigin: 'left'}}>
    <Tag c={c}>{tag}</Tag>
    <div style={{marginTop: 8, padding: '14px 18px', borderRadius: 18, border: `3px solid ${f >= p18 ? T.gold : c}`, fontFamily: FONT, fontSize: 27, lineHeight: 1.55}}>{lines.map((l, i) => <div key={i}>{l}</div>)}</div></div>;
  return <>
    <Heading f={f} start={s} en="Zero-Shot vs Few-Shot" kh="ឧទាហរណ៍ស្ថិតក្នុង Prompt" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 420, transform: `translateY(${(1 - take) * 800}px)`}}>
      <Panel glow={T.a2} style={{minHeight: 500}}>
        <div style={{fontFamily: FONT, fontSize: 20, color: T.dim}}>Prompt · ឧទាហរណ៍បង្ហាញ</div>
        {f >= p16 && <Bubble tag="Zero-Shot" c={T.a2} st={p16} lines={['Translate to Khmer: “thank you” →']} />}
        {f >= p17 && <Bubble tag="Few-Shot" c={T.a1} st={p17} lines={['cat → ឆ្មា', 'dog → ឆ្កែ', 'book → ?']} />}
      </Panel>
    </div>
    <ReadCard f={f} start={at('h05')}>Zero-Shot៖ ធ្វើការងារថ្មីដោយគ្មានឧទាហរណ៍។ Few-Shot៖ រៀនពីឧទាហរណ៍តិចតួចក្នុង Prompt។</ReadCard>
  </>;
};

const DiffScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p19'), p20 = at('p20'), p21 = at('p21');
  const o = ease(ramp(f, s, s + 30));
  return <>
    <Heading f={f} start={s} en="Transformer ≠ LLM" kh="ពាក្យទាំងពីរ សំដៅលើរឿងខុសគ្នា" color={T.gold} />
    <svg width="1080" height="560" style={{position: 'absolute', top: 420, left: 0}}>
      <circle cx={420 - 60 * o} cy="260" r="210" fill={`${T.a2}22`} stroke={T.a2} strokeWidth="5" />
      <circle cx={660 + 60 * o} cy="260" r="210" fill={`${T.a1}22`} stroke={T.a1} strokeWidth="5" />
      <text x={300 - 60 * o} y="100" fontSize="34" fontWeight="800" fill={T.a2} fontFamily="InterLocal" textAnchor="middle">Transformer</text>
      <text x={790 + 60 * o} y="100" fontSize="34" fontWeight="800" fill={T.a1} fontFamily="InterLocal" textAnchor="middle">LLM</text>
      <text x="540" y="270" fontSize="28" fill={T.ink} fontFamily="InterLocal" textAnchor="middle" opacity={o}>GPT · BERT</text>
      {f >= p20 && <text x={260 - 60 * o} y="280" fontSize="28" fill={T.a2} fontFamily="InterLocal" textAnchor="middle" opacity={ramp(f, p20, p20 + 12)}>Computer</text>}
      {f >= p20 && <text x={260 - 60 * o} y="316" fontSize="28" fill={T.a2} fontFamily="InterLocal" textAnchor="middle" opacity={ramp(f, p20, p20 + 12)}>Vision</text>}
      {f >= p21 && <text x={830 + 60 * o} y="270" fontSize="28" fill={T.a1} fontFamily="InterLocal" textAnchor="middle" opacity={ramp(f, p21, p21 + 12)}>RNN</text>}
      {f >= p21 && <text x={830 + 60 * o} y="310" fontSize="28" fill={T.a1} fontFamily="InterLocal" textAnchor="middle" opacity={ramp(f, p21 + 20, p21 + 32)}>CNN</text>}
    </svg>
  </>;
};

const QuizScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('p22')} en="Quick Check · Which Part Writes the Output?" kh="Transformer ដើមសម្រាប់បកប្រែ" color={T.gold} />
  <Quiz f={f} prompt={<span>ផ្នែកណាបង្កើតអត្ថបទចេញ?</span>} options={['Encoder', 'Decoder']} correct={1} showAt={at('p22') + 60} thinkId="h06" selectId="h07" revealAt={at('h08')}
    why="Decoder បង្កើតការបកប្រែមួយជំហានម្ដងៗ ដោយប្រើ Vectors ពី Encoder។" />
  <ThinkRing f={f} id="h06" x={180} y={1010} />
</>;
const RecapScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('h09')} en="Recap · Transformer Architecture" kh="សង្ខេប §1.4" color={T.a3} />
  <Checklist f={f} start={at('h09')} top={420} rows={[
    {en: 'Encoder → Vectors', kh: 'អានអត្ថបទ បម្លែងជាក្រុមលេខតាមបរិបទ', c: T.a2}, {en: 'Decoder → output', kh: 'បង្កើតអត្ថបទមួយជំហានម្ដងៗ', c: T.a1},
    {en: 'Self-Attention', kh: 'ពាក្យប្រើព័ត៌មានពីពាក្យពាក់ព័ន្ធ', c: T.gold}, {en: 'BERT · GPT · Zero/Few-Shot', kh: 'Encoder ទាយពាក្យលាក់ · Decoder ទាយ Token បន្ទាប់', c: T.a3}]} />
</>;

export const Lesson14InsideTheTransformerComparison: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 1.4 · THE TRANSFORMER ARCHITECTURE · COMPARISON EDITION"
    scenes={{title: TitleScene, arch: ArchScene, attn: AttnScene, bertgpt: BertGptScene, shots: ShotsScene, diff: DiffScene, quiz: QuizScene, recap: RecapScene}}
    hues={{title: '#2a1d5c', arch: '#123a55', attn: '#4a1a4a', bertgpt: '#1d3a2a', shots: '#123a55', diff: '#3a2a10', quiz: '#3a3410', recap: '#1d3a2a'}} />;
