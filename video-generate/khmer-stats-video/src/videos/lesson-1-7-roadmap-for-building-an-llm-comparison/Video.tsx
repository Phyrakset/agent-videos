import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 1.7 — Roadmap for Building an LLM (Comparison Edition). Identity: "Kanban Roadmap" — warm graphite, coral/mint/gold columns, paper grid. */
export const compositionId = 'Lesson17RoadmapForBuildingAnLLMComparison';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-1-7-roadmap-for-building-an-llm-comparison';
const T: Theme = {bg0: '#14110f', bg1: '#2e2620', ink: '#fff8f0', dim: 'rgba(255,240,225,0.62)', a1: '#ff7b6b', a2: '#4fe0b0', a3: '#ffc94d',
  gold: '#ffd166', coral: '#ff7b6b', panel: 'rgba(32,26,22,0.92)', line: 'rgba(255,201,77,0.35)', motif: 'paper'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;

// Figure 1.9 steps (book §1.7); chapter map from rasbt/LLMs-from-scratch README.
const STAGES = [
  {n: 'Stage 1', en: 'Build', c: '#ff7b6b', steps: ['1 Data preparation & sampling', '2 Attention mechanism', '3 LLM architecture']},
  {n: 'Stage 2', en: 'Pretrain', c: '#4fe0b0', steps: ['4 Pretraining', '5 Training loop', '6 Model evaluation', '7 Load pretrained weights']},
  {n: 'Stage 3', en: 'Fine-tune', c: '#ffc94d', steps: ['8 Classifier (class labels)', '9 Personal assistant (instructions)']},
];

const Board: React.FC<{f: number; show: number[]; active: number; cardsFrom: number[]}> = ({f, show, active, cardsFrom}) =>
  <div style={{position: 'absolute', left: 50, right: 50, top: 430, display: 'flex', gap: 14}}>
    {STAGES.map((s, i) => <div key={s.n} style={{flex: 1, minHeight: 500, borderRadius: 22, padding: 14, border: `3px solid ${i === active ? s.c : '#ffffff22'}`, background: i === active ? `${s.c}14` : 'rgba(0,0,0,.25)',
      opacity: show.includes(i) ? 1 : .25}}>
      <div style={{fontFamily: FONT, fontSize: 22, color: s.c, fontWeight: 800}}>{s.n}</div>
      <div style={{fontFamily: FONT, fontSize: 32, color: T.ink, fontWeight: 800, marginBottom: 10}}>{s.en}</div>
      {s.steps.map((st, k) => { const t0 = cardsFrom[i] + k * 20; const on = f >= t0;
        return <div key={st} style={{background: '#fffaf2', color: '#2a221c', borderRadius: 10, padding: '10px 10px', marginBottom: 10, fontFamily: FONT, fontSize: 22, fontWeight: 700,
          borderLeft: `8px solid ${s.c}`, opacity: on ? 1 : 0, transform: `translate(${on ? (1 - pop(f, t0)) * 300 : 300}px, ${on ? (1 - pop(f, t0)) * -120 : 0}px) rotate(${on ? (1 - pop(f, t0)) * 12 : 0}deg)`}}>{st}</div>; })}
    </div>)}
  </div>;

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const p02 = at('p02');
  return <>
    <Title f={f} lesson="Lesson 1.7" title="Roadmap for Building an LLM" sub="Build a Large Language Model (From Scratch) · §1.7 · pp. 14–16" />
    {f >= p02 && <div style={{position: 'absolute', left: 64, right: 64, top: 640, display: 'flex', gap: 16}}>
      {STAGES.map((s, i) => <div key={s.n} style={{flex: 1, padding: 18, borderRadius: 18, border: `3px solid ${s.c}`, textAlign: 'center', transform: `scale(${f >= p02 + 20 + i * 18 ? pop(f, p02 + 20 + i * 18) : 0})`}}>
        <div style={{fontFamily: FONT, fontSize: 24, color: s.c, fontWeight: 800}}>{s.n}</div><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800}}>{s.en}</div></div>)}
    </div>}
  </>;
};

const Stage1: React.FC<{f: number}> = ({f}) => {
  const s = at('p03'), p04 = at('p04');
  return <>
    <Heading f={f} start={s} en="Stage 1 · Build the Model" kh="រៀបចំអត្ថបទ · Attention · ស្ថាបត្យកម្ម GPT" color={STAGES[0].c} />
    <Board f={f} show={[0]} active={0} cardsFrom={[s + 20, 1e9, 1e9]} />
    {f >= p04 && f < at('h01') && <div style={{position: 'absolute', left: 64, right: 64, top: 950, fontFamily: KH, fontSize: 26, color: T.dim, opacity: ramp(f, p04, p04 + 10)}}>លទ្ធផល៖ គំរូ + Data Pipeline សម្រាប់បង្វឹក</div>}
    <ReadCard f={f} start={at('h01')}>ផែនទីជំពូក៖ Ch 2 Working with Text Data · Ch 3 Coding Attention Mechanisms · Ch 4 Implementing a GPT Model។</ReadCard>
  </>;
};

const Stage2: React.FC<{f: number}> = ({f}) => {
  const s = at('p06'), p07 = at('p07'), p08 = at('p08'), p10 = at('p10');
  const portal = ease(ramp(f, s, s + 18));
  const g = ease(ramp(f, p08 + 10, p08 + 60));
  return <>
    <Heading f={f} start={s} en="Stage 2 · Pretrain & Evaluate" kh="ទិន្នន័យតូចសម្រាប់សិក្សា → Foundation Model" color={STAGES[1].c} />
    <div style={{position: 'absolute', inset: 0, clipPath: `circle(${portal * 75}% at 50% 35%)`}}><Board f={f} show={[0, 1]} active={1} cardsFrom={[-200, s + 10, 1e9]} /></div>
    {f >= p07 && <div style={{position: 'absolute', left: 64, top: 960, display: 'flex', gap: 20, alignItems: 'center'}}>
      <div style={{padding: '12px 20px', borderRadius: 999, background: STAGES[1].c, color: '#10241c', fontFamily: FONT, fontSize: 26, fontWeight: 800, transform: `scale(${pop(f, p07)})`}}>Foundation Model</div>
      {f >= p08 && <svg width="160" height="90" viewBox="0 0 160 90"><path d="M10 80 A70 70 0 0 1 150 80" stroke="#ffffff30" strokeWidth="14" fill="none" />
        <path d="M10 80 A70 70 0 0 1 150 80" stroke={STAGES[1].c} strokeWidth="14" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - g * .8} /></svg>}
      {f >= p08 && <span style={{fontFamily: FONT, fontSize: 24, color: STAGES[1].c}}>Evaluation</span>}
    </div>}
    {f >= p10 && <div style={{position: 'absolute', left: 64, top: 1060, fontFamily: KH, fontSize: 24, color: T.gold}}>↓ Load Model Weights ដែលមានស្រាប់</div>}
  </>;
};

const Stage3: React.FC<{f: number}> = ({f}) => {
  const s = at('p11'), p13 = at('p13');
  const z = ease(ramp(f, s, s + 16));
  return <>
    <Heading f={f} start={s} en="Stage 3 · Fine-Tune for a Task" kh="Text Classifier · Assistant ដែលធ្វើតាមសេចក្ដីណែនាំ" color={STAGES[2].c} />
    <div style={{position: 'absolute', inset: 0, transform: `scale(${1.3 - .3 * z})`, transformOrigin: '80% 35%', opacity: z}}><Board f={f} show={[0, 1, 2]} active={2} cardsFrom={[-200, -200, p13 + 10]} /></div>
    <ReadCard f={f} start={at('h02')}>Ch 5 Pretraining on Unlabeled Data · Ch 6 Finetuning for Text Classification · Ch 7 Finetuning to Follow Instructions។</ReadCard>
  </>;
};

const QuizScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('p14')} en="Quick Check · Where Does the Foundation Model Come From?" kh="ដំណាក់កាលណាផ្ដល់ Foundation Model?" color={T.gold} />
  <Quiz f={f} prompt={<span>Foundation Model ← ?</span>} promptH={70} options={['Building the architecture', 'Pretraining', 'Fine-Tuning']} correct={1} showAt={at('p16')} thinkId="h03" selectId="h04" revealAt={at('h05')}
    why="Stage 2 · Pretraining ផ្ដល់ Foundation Model ដែលអាចបង្កើតអត្ថបទ។" />
  <ThinkRing f={f} id="h03" x={180} y={1010} />
</>;
const RecapScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('h06')} en="Recap · Three Stages, Nine Steps" kh="សង្ខេប §1.7 (Figure 1.9)" color={T.a2} />
  <Checklist f={f} start={at('h06')} gap={30} top={420} rows={[
    {en: 'Stage 1 · Build (Ch 2–4)', kh: 'Data · Attention · GPT architecture', c: STAGES[0].c}, {en: 'Stage 2 · Pretrain (Ch 5)', kh: 'Training loop · Evaluation · Load weights → Foundation Model', c: STAGES[1].c},
    {en: 'Stage 3 · Fine-tune (Ch 6–7)', kh: 'Text Classifier · Instruction-following Assistant', c: STAGES[2].c}]} />
</>;

export const Lesson17RoadmapForBuildingAnLLMComparison: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 1.7 · BUILDING AN LLM · COMPARISON EDITION"
    scenes={{title: TitleScene, stage1: Stage1, stage2: Stage2, stage3: Stage3, quiz: QuizScene, recap: RecapScene}}
    hues={{title: '#4a2a20', stage1: '#4a2420', stage2: '#1d4a3a', stage3: '#4a3c18', quiz: '#4a3c18', recap: '#1d4a3a'}} />;
