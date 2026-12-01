import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 1.3 — How Do We Train an LLM? (Comparison Edition). Identity: "Launch Track" — forest night, sunflower + sky rails. */
export const compositionId = 'Lesson13PretrainingAndFineTuningComparison';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-1-3-pretraining-and-fine-tuning-comparison';
const T: Theme = {bg0: '#07140f', bg1: '#123326', ink: '#f3fff8', dim: 'rgba(220,245,232,0.62)', a1: '#ffcf3f', a2: '#58c4ff', a3: '#9be564',
  gold: '#ffd166', coral: '#ff7a59', panel: 'rgba(8,28,20,0.9)', line: 'rgba(255,207,63,0.35)', motif: 'rails'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;

const Chip: React.FC<{label: string; sub?: string; c: string; scale?: number}> = ({label, sub, c, scale = 1}) =>
  <div style={{display: 'inline-block', padding: '14px 22px', borderRadius: 22, border: `4px solid ${c}`, background: T.panel, textAlign: 'center', transform: `scale(${scale})`}}>
    <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: c}}>{label}</div>{sub && <div style={{fontFamily: KH, fontSize: 22, color: T.dim}}>{sub}</div>}</div>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const p02 = at('p02');
  const t = ease(ramp(f, p02, p02 + 40));
  return <>
    <Title f={f} lesson="Lesson 1.3" title="How Do We Train an LLM?" sub="Build a Large Language Model (From Scratch) · §1.3 · pp. 5–7" />
    <div style={{position: 'absolute', left: 64, right: 64, top: 640, display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: ramp(f, p02, p02 + 10)}}>
      <Chip label="Pretraining" sub="ដំណាក់កាល 1" c={T.a1} />
      <div style={{flex: 1, height: 8, margin: '0 18px', background: '#ffffff20', borderRadius: 4}}><div style={{width: `${t * 100}%`, height: '100%', background: T.a1, borderRadius: 4}} /></div>
      <Chip label="Fine-Tuning" sub="ដំណាក់កាល 2" c={T.a2} scale={.85 + .15 * t} />
    </div>
  </>;
};

const WhyScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p03'), p04 = at('p04'), p05 = at('p05'), p06 = at('p06'), p07 = at('p07'), p08 = at('p08'), p09 = at('p09');
  return <>
    <Heading f={f} start={s} en="Why Build or Adapt Your Own LLM?" kh="យល់ពីដំណើរការ · ការងារជាក់លាក់ · ទិន្នន័យផ្ទាល់ខ្លួន" />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      {f < p06 ? <Panel style={{minHeight: 470}}>
        <div style={{display: 'flex', gap: 18}}>
          <div style={{flex: 1, fontFamily: KH, fontSize: 28, lineHeight: 1.6}}>✓ យល់ពី<b style={{color: T.a1}}> ដំណើរការ</b><br />✓ ស្គាល់<b style={{color: T.a1}}> ដែនកំណត់</b></div>
          {f >= p04 && <div style={{transform: `scale(${pop(f, p04)})`}}><Chip label="Custom LLM" sub="ការងារជាក់លាក់" c={T.a3} /></div>}
        </div>
        {f >= p05 && <div style={{display: 'flex', gap: 18, marginTop: 30}}>
          {[['BloombergGPT', 'ហិរញ្ញវត្ថុ'], ['Medical QA', 'សំណួរវេជ្ជសាស្ត្រ']].map(([e, k], i) => <div key={e} style={{flex: 1, background: '#fff8e1', color: '#222', borderRadius: 14, padding: 18,
            transform: `translateY(${(1 - pop(f, p05 + 20 + i * 24)) * 400}px) rotate(${i ? 1.5 : -1.5}deg)`}}>
            <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800}}>{e}</div><div style={{fontFamily: KH, fontSize: 26, color: '#555'}}>{k}</div></div>)}
        </div>}
      </Panel> : <Panel glow={T.a2} style={{minHeight: 470, position: 'relative'}}>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a2}}>Open-Source LLM → your data</div>
        <svg width="890" height="330" viewBox="0 0 890 330" style={{marginTop: 10}}>
          <rect x="300" y="40" width="300" height="200" rx="22" fill="#0e2a20" stroke={T.a3} strokeWidth="5" />
          <rect x="250" y="240" width="400" height="22" rx="10" fill={T.a3} />
          <text x="450" y="130" textAnchor="middle" fontSize="34" fontWeight="800" fill={T.a3} fontFamily="InterLocal">LLM</text>
          <text x="450" y="175" textAnchor="middle" fontSize="22" fill={T.dim} fontFamily="InterLocal">on your device</text>
          {f >= p07 && <g transform={`translate(640 70) scale(${pop(f, p07 + 20)})`}><rect x="0" y="40" width="80" height="64" rx="10" fill={T.a1} /><path d="M16 40 V22 a24 24 0 0 1 48 0 V40" stroke={T.a1} strokeWidth="10" fill="none" /></g>}
          {f >= p07 && <text x="680" y="210" textAnchor="middle" fontSize="22" fill={T.a1} fontFamily="NotoKhmerLocal">ទិន្នន័យនៅទីនេះ</text>}
          {f >= p08 && <g opacity={ramp(f, p08, p08 + 10)}><circle cx="160" cy="140" r="56" fill="none" stroke={T.a2} strokeWidth="6" /><path d={`M160 140 L${160 + 40 * Math.cos(f / 8)} ${140 + 40 * Math.sin(f / 8)}`} stroke={T.a2} strokeWidth="6" />
            <text x="160" y="230" textAnchor="middle" fontSize="22" fill={T.a2} fontFamily="NotoKhmerLocal">កំណត់ពេល Update</text></g>}
          {f >= p09 && <g opacity={ramp(f, p09, p09 + 10)}><path d="M40 300 H860" stroke={T.coral} strokeWidth="4" strokeDasharray="12 12" /><text x="450" y="325" textAnchor="middle" fontSize="26" fill={T.coral} fontFamily="NotoKhmerLocal">ពេលរង់ចាំតាមបណ្ដាញ ↓ · ពឹងផ្អែកលើសេវាខាងក្រៅ ↓</text></g>}
        </svg>
      </Panel>}
    </div>
    <ReadCard f={f} start={at('h01')}>ឯកជនភាព៖ ក្រុមហ៊ុនខ្លះមិនចង់ចែករំលែកទិន្នន័យសម្ងាត់ទៅអ្នកផ្ដល់ LLM ខាងក្រៅ។ គំរូតូចអាចដំណើរការលើ Laptop ឬ Smartphone។</ReadCard>
  </>;
};

const PretrainScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p10'), p12 = at('p12'), p13 = at('p13'), h04 = at('h04');
  const lines = ['The sky is blue.', 'Rain falls from clouds.', 'Once upon a time…', 'def add(a, b):', 'Phnom Penh is a city…', 'The cat sat on the mat.'];
  return <>
    <Heading f={f} start={s} en="Stage 1 · Pretraining" kh="រៀនពី Raw Text ច្រើន និងចម្រុះ" color={T.a1} />
    {f < p12 ? <div style={{position: 'absolute', left: 64, right: 64, top: 430, height: 500, overflow: 'hidden'}}>
      {lines.map((l, i) => {
        const y = ((f - s) * 3 + i * 90) % 540 - 40;
        return <div key={i} style={{position: 'absolute', left: 30 + (i % 3) * 40, top: y, fontFamily: 'monospace', fontSize: 32, padding: '8px 16px', borderRadius: 10, background: '#ffffff10', color: T.ink}}>{l}</div>;
      })}
      <div style={{position: 'absolute', right: 20, top: 150}}><Chip label="LLM" sub="Next-word" c={T.a1} /></div>
    </div> : <Quiz f={f} prompt={<span style={{fontFamily: FONT}}>The sky is <span style={{color: T.a1}}>{f >= p13 ? 'blue' : '____'}</span></span>} options={['blue', 'table', 'quickly']}
      correct={0} showAt={p12 + 60} thinkId="h02" selectId="h03" revealAt={p13} mono label="Target · ពាក្យគោលដៅ" why="«blue» មានស្រាប់ក្នុងអត្ថបទ → ជាគោលដៅ ដោយមិនត្រូវការ Label ពីមនុស្ស។" />}
    <ThinkRing f={f} id="h02" x={180} y={1010} />
    <ReadCard f={f} start={h04}>«pre» = ដំណាក់កាលដំបូង។ Raw Text = អត្ថបទធម្មតា គ្មាន Label។ គំរូបង្កើត Label ពីទិន្នន័យខ្លួនឯង (Self-Supervised Learning)។</ReadCard>
  </>;
};

const BaseScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p14'), p15 = at('p15'), p16 = at('p16'), p17 = at('p17');
  const portal = ease(ramp(f, s, s + 20));
  return <>
    <Heading f={f} start={s} en="Foundation Model (Base Model)" kh="លទ្ធផលនៃ Pretraining" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, clipPath: `circle(${portal * 90}% at 50% 30%)`}}>
      <Panel glow={T.a3} style={{minHeight: 480}}>
        <Tag c={T.a3}>GPT-3 style · ឧទាហរណ៍បង្ហាញ</Tag>
        {f >= p15 && <div style={{fontFamily: FONT, fontSize: 32, marginTop: 20}}>Once upon a time, <span style={{color: T.a3}}>{'a girl found a key…'.slice(0, Math.floor(19 * ramp(f, p15 + 10, p15 + 60)))}</span></div>}
        {f >= p16 && <div style={{marginTop: 30}}>
          <div style={{fontFamily: KH, fontSize: 24, color: T.dim}}>Few-Shot៖ ឧទាហរណ៍ប៉ុន្មាន ក្នុងអត្ថបទបញ្ចូល</div>
          {[['cat', 'ឆ្មា'], ['dog', 'ឆ្កែ'], ['bird', f >= p17 + 15 ? 'បក្សី' : '?']].map(([e, k], i) => <div key={e} style={{fontFamily: FONT, fontSize: 34, marginTop: 10, opacity: ramp(f, p16 + i * 20, p16 + i * 20 + 10),
            color: i === 2 && f >= p17 + 15 ? T.a3 : T.ink, transform: `scale(${i === 2 && f >= p17 + 15 ? 1 + .08 * Math.sin(Math.PI * ramp(f, p17 + 15, p17 + 30)) : 1})`, transformOrigin: 'left'}}>
            {e} → <span style={{fontFamily: KH}}>{k}</span></div>)}
        </div>}
      </Panel>
    </div>
  </>;
};

const FineScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p18'), p19 = at('p19'), p20 = at('p20');
  const z = ease(ramp(f, s, s + 16));
  const split = ease(ramp(f, p20, p20 + 40));
  return <>
    <Heading f={f} start={s} en="Stage 2 · Fine-Tuning" kh="បង្វឹកបន្តដោយ Labeled Dataset តូចជាង" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430, transform: `scale(${1.5 - .5 * z})`, opacity: z, transformOrigin: '50% 20%'}}>
      <Panel glow={T.a2} style={{minHeight: 480, position: 'relative'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}><Chip label="Pretrained LLM" c={T.a1} /><span style={{fontSize: 40, color: T.a2}}>+</span>
          {f >= p19 && <div style={{transform: `scale(${pop(f, p19 + 20)})`}}><Chip label="Labeled Dataset" sub="តូចជាង · ជាក់លាក់" c={T.a2} /></div>}</div>
        <svg width="890" height="250" viewBox="0 0 890 250" style={{marginTop: 20}}>
          <path d={`M60 30 V100 C60 160 ${260 - 40 * split} 160 ${260 - 40 * split} 230`} stroke={T.a2} strokeWidth="10" fill="none" />
          <path d={`M60 100 C60 160 ${560 + 60 * split} 160 ${560 + 60 * split} 230`} stroke={T.a3} strokeWidth="10" fill="none" opacity={split} />
          <text x="230" y="245" fontSize="24" fill={T.a2} fontFamily="InterLocal" opacity={split}>Instruction</text>
          <text x="560" y="245" fontSize="24" fill={T.a3} fontFamily="InterLocal" opacity={split}>Classification</text>
        </svg>
      </Panel>
    </div>
  </>;
};

const TwoScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p21'), p22 = at('p22'), p23 = at('p23'), p24 = at('p24');
  const Card: React.FC<{a: string; b: string; c: string; st: number; khA?: boolean; khB?: boolean}> = ({a, b, c, st, khA, khB}) => <div style={{display: 'flex', gap: 12, alignItems: 'center',
    transform: `translateX(${(1 - pop(f, st)) * 900}px)`, marginTop: 16}}>
    <div style={{flex: 1.4, background: '#fff8e1', color: '#222', borderRadius: 12, padding: '12px 16px', fontFamily: khA ? KH : FONT, fontSize: 26}}>{a}</div>
    <span style={{fontSize: 34, color: c}}>→</span>
    <div style={{flex: 1, borderRadius: 12, padding: '12px 16px', fontFamily: khB ? KH : FONT, fontSize: 28, fontWeight: 800, border: `3px solid ${c}`, color: c}}>{b}</div></div>;
  return <>
    <Heading f={f} start={s} en="Two Kinds of Fine-Tuning Data" kh="Instruction Pairs · Text + Class Label" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={f < p23 ? T.a2 : '#ffffff25'} style={{opacity: f < p23 ? 1 : .5}}>
        <Tag c={T.a2}>Instruction Fine-Tuning</Tag>
        {f >= p22 && <Card a="Translate “Good morning” into Khmer." b="អរុណសួស្ដី" c={T.a2} st={p22 + 10} khB />}
      </Panel>
      {f >= p23 && <Panel glow={T.a3} style={{marginTop: 20}}>
        <Tag c={T.a3}>Classification Fine-Tuning</Tag>
        {f >= p24 && <><Card a="You won a FREE prize! Click now" b="Spam" c={T.coral} st={p24 + 10} /><Card a="Club meets Friday at 3 pm." b="Not Spam" c={T.a3} st={p24 + 30} /></>}
      </Panel>}
    </div>
  </>;
};

const QuizScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('p25')} en="Quick Check · Spam Filter Data" kh="Spam Filter ត្រូវការទិន្នន័យបែបណា?" color={T.gold} />
  <Quiz f={f} prompt={<span>Spam Filter →</span>} promptH={70} options={['Instruction + Answer', 'Email + Class Label']} correct={1} showAt={at('p26')} thinkId="h05" selectId="h06" revealAt={at('h07')}
    why="Classification Fine-Tuning៖ អ៊ីមែល + ស្លាក Spam / Not Spam។" />
  <ThinkRing f={f} id="h05" x={180} y={1010} />
</>;
const RecapScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('h08')} en="Recap · Two Training Stages" kh="សង្ខេប §1.3" color={T.a3} />
  <Checklist f={f} start={at('h08')} top={420} rows={[
    {en: 'Pretraining', kh: 'Raw Text ច្រើន · ទាយពាក្យបន្ទាប់ · គ្មាន Label', c: T.a1}, {en: 'Base / Foundation Model', kh: 'បំពេញប្រយោគ · Few-Shot Learning', c: T.a3},
    {en: 'Fine-Tuning', kh: 'Labeled Dataset តូចជាង សម្រាប់ការងារជាក់លាក់', c: T.a2}, {en: 'Instruction vs Classification', kh: 'សេចក្ដីណែនាំ+ចម្លើយ · អត្ថបទ+Class Label', c: T.gold}]} />
</>;

export const Lesson13PretrainingAndFineTuningComparison: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 1.3 · STAGES OF BUILDING LLMS · COMPARISON EDITION"
    scenes={{title: TitleScene, why: WhyScene, pretrain: PretrainScene, base: BaseScene, finetune: FineScene, two: TwoScene, quiz: QuizScene, recap: RecapScene}}
    hues={{title: '#2d4a12', why: '#1d3a2a', pretrain: '#4a3d10', base: '#2b4a17', finetune: '#123a4a', two: '#123a4a', quiz: '#4a4210', recap: '#2b4a17'}} />;
