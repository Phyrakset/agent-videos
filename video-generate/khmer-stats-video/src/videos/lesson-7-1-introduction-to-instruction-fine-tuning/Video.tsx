import React from 'react';
import {Img, staticFile} from 'remotion';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';
import {MusicBed, SfxTrack, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';

export const compositionId = 'Lesson71IntroductionToInstructionFineTuning';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#1f1630', bg1: '#3d2a58', ink: '#fbf6ff', dim: '#ddd0ee', a1: '#ffd27a',
  a2: '#9df0d0', a3: '#ff9fb2', gold: '#ffd27a', coral: '#ff9fb2',
  panel: '#2c2142', line: '#8f7bb3', motif: 'rings',
};
const K = makeKit(timeline as never, theme, 'lesson-7-1-introduction-to-instruction-fine-tuning');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const MONO = "'Consolas', 'DejaVu Sans Mono', monospace";
const box: React.CSSProperties = {position: 'absolute', top: 430, left: 64, right: 64};
const PROMPT = "Convert the active sentence to passive: 'The chef cooks the meal every day.'";

/** Reveal text character by character between frames a and b, with a blinking caret while typing. */
const typed = (f: number, text: string, a: number, b: number) => {
  const n = Math.round(text.length * ramp(f, a, b));
  const caret = n < text.length && f >= a && Math.floor(f / 8) % 2 === 0 ? '▍' : '';
  return text.slice(0, n) + caret;
};

const Bubble: React.FC<{who: string; color: string; children: React.ReactNode; style?: React.CSSProperties; mono?: boolean}> =
  ({who, color, children, style, mono}) =>
    <div style={{borderRadius: 26, border: `3px solid ${color}`, background: `${color}1f`, padding: '16px 22px', ...style}}>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, color}}>{who}</div>
      <div style={{fontFamily: mono ? MONO : FONT, fontSize: mono ? 28 : 31, lineHeight: 1.42, fontWeight: 600, color: theme.ink, marginTop: 6}}>{children}</div>
    </div>;

const Pretrain = ({f}: {f: number}) => {
  const s = at('l02'), d = dur('l02');
  const words = ['Every', 'effort', 'moves', 'you'];
  const second = s + Math.round(d * 0.55);
  return <>
    <Heading f={f} start={s} en="Pretrained LLM: Great at Text Completion" kh="រៀនទាយពាក្យបន្ទាប់ ម្ដងមួយពាក្យ" />
    <div style={box}>
      <Panel glow={theme.a2}>
        <Tag c={theme.a2}>Pretraining · next word</Tag>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 18, alignItems: 'center'}}>
          {words.map((w, i) => {
            const st = s + 14 + i * 16;
            const t = f < st ? 0 : pop(f, st);
            return <React.Fragment key={w}>
              {i > 0 && <span style={{fontFamily: FONT, fontSize: 30, color: theme.dim, opacity: t}}>→</span>}
              <span style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, padding: '8px 16px', borderRadius: 14,
                background: i === words.length - 1 ? `${theme.a2}44` : '#ffffff12', color: i === words.length - 1 ? theme.a2 : theme.ink,
                transform: `scale(${t})`, display: 'inline-block'}}>{w}</span>
            </React.Fragment>;
          })}
        </div>
        <div style={{fontFamily: KH, fontSize: 27, color: theme.dim, marginTop: 14}}>Text Completion ✓ · បង្កើតអត្ថបទម្ដងមួយពាក្យ</div>
      </Panel>
      <div style={{marginTop: 22, opacity: ramp(f, second, second + 12), transform: `translateY(${(1 - ease(ramp(f, second, second + 14))) * 30}px)`}}>
        <Panel glow={theme.a3}>
          <Tag c={theme.a3}>Following an Instruction</Tag>
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, marginTop: 14}}>“Rewrite this sentence in passive voice.”</div>
          <div style={{fontFamily: KH, fontSize: 30, fontWeight: 700, color: theme.a3, marginTop: 10,
            transform: `scale(${f < second + 20 ? 0 : pop(f, second + 20)})`, transformOrigin: 'left center'}}>✗ មិនទាន់ពូកែ · not yet</div>
        </Panel>
      </div>
    </div>
  </>;
};

const Example = ({f}: {f: number}) => {
  const s = at('l03'), d = dur('l03');
  return <>
    <Heading f={f} start={s} en="One Instruction We Will Follow All Chapter" kh="ឧទាហរណ៍ពី Validation Set" />
    <div style={box}>
      <Bubble who="INSTRUCTION" color={theme.a1}>{typed(f, PROMPT, s + 8, s + Math.round(d * 0.55))}</Bubble>
      <div style={{marginTop: 26, opacity: ramp(f, s + d * 0.62, s + d * 0.62 + 12)}}>
        <Bubble who="GOAL · PASSIVE VOICE" color={theme.a2} style={{borderStyle: 'dashed'}}>
          <span style={{color: theme.dim}}>The meal is cooked … by the chef.</span>
        </Bubble>
      </div>
    </div>
  </>;
};

const Answer = ({f}: {f: number}) => {
  const s = at('l05'), d = dur('l05');
  const rows: [string, boolean, string][] = [
    ['### Response:', false, ''],
    ['The chef cooks the meal every day.', true, 'echo of the input'],
    ['### Instruction:', true, 'echo of the instruction'],
    ["Convert the active sentence to passive: 'The chef cooks the", true, ''],
  ];
  return <>
    <Heading f={f} start={s} en="Before Fine-Tuning: It Echoes the Prompt" kh="Model និយាយឡើងវិញ មិនធ្វើតាម" color={theme.a3} />
    <div style={box}>
      <Panel glow={theme.a3}>
        <Tag c={theme.a3}>Notebook output · GPT-2 Medium (355M)</Tag>
        {rows.map(([text, hot, note], i) => {
          const show = ramp(f, s + 8 + i * 14, s + 20 + i * 14);
          const glow = hot ? ramp(f, s + d * 0.3 + i * 18, s + d * 0.3 + i * 18 + 14) : 0;
          return <div key={text} style={{opacity: show, marginTop: 14}}>
            <div style={{fontFamily: MONO, fontSize: 28, lineHeight: 1.4, padding: '6px 12px', borderRadius: 10,
              color: hot ? theme.ink : theme.dim, background: `rgba(255,159,178,${0.28 * glow})`, borderLeft: `6px solid rgba(255,159,178,${glow})`}}>{text}</div>
            {note && <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: theme.a3, opacity: glow, marginLeft: 18, marginTop: 4}}>↑ {note}</div>}
          </div>;
        })}
      </Panel>
    </div>
  </>;
};

const PAIRS: [string, string][] = [
  ["Identify the correct spelling of the following word. · Ocassion", "The correct spelling is 'Occasion.'"],
  ["What is an antonym of 'complicated'?", "An antonym of 'complicated' is 'simple'."],
  ["Convert the active sentence to passive: …", 'The meal is cooked by the chef every day.'],
];
const Pairs = ({f}: {f: number}) => {
  const s = at('l06'), d = dur('l06');
  const label = s + Math.round(d * 0.6);
  return <>
    <Heading f={f} start={s} en="Instruction Fine-Tuning: Learn From Answered Examples" kh="បន្ត Training លើគូ Instruction → Response" />
    <div style={box}>
      {PAIRS.map(([q, a], i) => {
        const st = s + 12 + i * 22;
        const t = f < st ? 0 : pop(f, st);
        return <div key={q} style={{marginBottom: 14, transform: `translateX(${(1 - t) * 900}px) rotate(${(1 - t) * 6}deg)`}}>
          <Panel glow={i % 2 ? theme.a2 : theme.a1} style={{padding: '14px 22px'}}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: theme.dim}}>Instruction</div>
            <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 700}}>{q}</div>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: theme.a2, marginTop: 6}}>Response ✓ {a}</div>
          </Panel>
        </div>;
      })}
      <div style={{textAlign: 'center', marginTop: 8, transform: `scale(${f < label ? 0 : pop(f, label)})`}}>
        <Tag c={theme.a1} style={{fontSize: 30, padding: '10px 24px'}}>Supervised Instruction Fine-Tuning</Tag>
      </div>
    </div>
  </>;
};

const After = ({f}: {f: number}) => {
  const s = at('l07'), d = dur('l07');
  const wipe = ease(ramp(f, s + 20, s + 50));
  return <>
    <Heading f={f} start={s} en="After Fine-Tuning: It Follows the Instruction" kh="Model ដដែល ឆ្លើយបានត្រឹមត្រូវ" color={theme.a2} />
    <div style={box}>
      <Bubble who="SAME INSTRUCTION" color={theme.a1} style={{padding: '12px 20px'}}>{PROMPT}</Bubble>
      <div style={{position: 'relative', marginTop: 22, height: 250}}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - wipe * 0.75}}>
          <Bubble who="BEFORE" color={theme.a3} mono>The chef cooks the meal every day. ### Instruction: …</Bubble>
        </div>
        <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - wipe * 100}% 0 0)`}}>
          <Bubble who="AFTER · NOTEBOOK OUTPUT" color={theme.a2} style={{background: '#1f3a3a'}}>The meal is cooked every day by the chef.</Bubble>
        </div>
      </div>
      <div style={{fontFamily: KH, fontSize: 28, color: theme.a2, opacity: ramp(f, s + d * 0.55, s + d * 0.55 + 12)}}>✓ លែងចម្លងសំណួរ · ឆ្លើយតាម Instruction</div>
    </div>
  </>;
};

const STAGES: {name: string; kh: string; c: string; steps: string[]}[] = [
  {name: 'Stage 1 · Dataset', kh: 'រៀបចំទិន្នន័យ', c: theme.a1, steps: ['1 Download & format', '2 Batching', '3 Data loaders']},
  {name: 'Stage 2 · Fine-tune', kh: 'Training', c: theme.a2, steps: ['4 Load pretrained LLM', '5 Instruction fine-tuning', '6 Inspect the loss']},
  {name: 'Stage 3 · Evaluate', kh: 'វាយតម្លៃ', c: theme.a3, steps: ['7 Extract responses', '8 Qualitative check', '9 Score responses']},
];
const Roadmap = ({f}: {f: number}) => {
  const s = at('l08'), d = dur('l08');
  const starts = [s + 10, s + Math.round(d * 0.3), s + Math.round(d * 0.62)];
  return <>
    <Heading f={f} start={s} en="Chapter 7 Roadmap: 3 Stages, 9 Steps" kh="ផែនទីជំពូក ៧" />
    <div style={{...box, display: 'flex', gap: 16}}>
      {STAGES.map((st, i) => {
        const t = f < starts[i] ? 0 : pop(f, starts[i]);
        const active = f >= starts[i] && (i === 2 || f < starts[i + 1]);
        return <div key={st.name} style={{flex: 1, opacity: 0.25 + 0.75 * Math.min(1, t), transform: `translateY(${(1 - Math.min(1, t)) * 40}px) scale(${active ? 1.03 : 1})`}}>
          <Panel glow={st.c} style={{padding: '18px 16px', minHeight: 430, boxShadow: active ? `0 0 0 4px ${st.c}55` : 'none'}}>
            <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 800, color: st.c, lineHeight: 1.2}}>{st.name}</div>
            <div style={{fontFamily: KH, fontSize: 24, color: theme.dim}}>{st.kh}</div>
            {st.steps.map((step, k) => {
              const ss = starts[i] + 12 + k * 12;
              return <div key={step} style={{marginTop: 16, padding: '12px 12px', borderRadius: 14, background: '#ffffff10', borderLeft: `6px solid ${st.c}`,
                fontFamily: FONT, fontSize: 24, fontWeight: 700, lineHeight: 1.25, opacity: ramp(f, ss, ss + 10)}}>{step}</div>;
            })}
          </Panel>
        </div>;
      })}
    </div>
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 7.1" title="Introduction to Instruction Fine-Tuning"
    sub="From text completion to following instructions" edition="Chapter 7 · Follow Instructions"
    chips={['Pretrained LLM', 'Instruction', 'Response']} />,
  pretrain: Pretrain,
  example: Example,
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l04')} en="What Does the Pretrained Model Do?" kh="GPT-2 Medium (355M) មុន Fine-Tune" />
    <Quiz f={f} snapScale={0.03} prompt="Passive-voice instruction →" options={['បំប្លែងជា Passive Voice ត្រឹមត្រូវ', 'និយាយប្រយោគ និង Instruction ឡើងវិញ']}
      correct={1} showAt={at('l04')} thinkId="h01" selectId="h02" revealAt={at('l05')} note="Prediction first · answer from the notebook" />
    <ThinkRing f={f} id="h01" x={465} y={800} />
  </>,
  answer: Answer,
  pairs: Pairs,
  after: After,
  roadmap: Roadmap,
  source: ({f}: {f: number}) => <>
    <Heading f={f} start={at('h03')} en="Follow Along With the Author's Code" kh="Chapter 7 · 01_main-chapter-code" />
    <div style={{position: 'absolute', left: 64, right: 64, top: 400, opacity: ramp(f, at('h03'), at('h03') + 12)}}>
      <Img src={staticFile('images/lesson-7-1-introduction-to-instruction-fine-tuning/author-chapter7-source.png')} style={{width: '100%', height: 550, objectFit: 'contain'}} />
      <div style={{fontFamily: FONT, fontSize: 23, color: theme.dim, marginTop: 12}}>github.com/rasbt/LLMs-from-scratch · ch07</div>
      <div style={{fontFamily: FONT, fontSize: 20, color: theme.dim}}>Sebastian Raschka · GitHub screenshot · 2026-11-22</div>
    </div>
  </>,
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l09')} en="From Completion to Instructions" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l09')} rows={[
      {en: 'Pretraining → text completion', kh: 'ចំណេះដឹងភាសា', c: theme.a1},
      {en: 'Fine-tune on instruction–response pairs', kh: 'Supervised Instruction Fine-Tuning', c: theme.a2},
      {en: 'Next · Prepare the instruction dataset', kh: 'មេរៀន 7.2', c: theme.a3},
    ]} />
  </>,
};
export const Lesson71IntroductionToInstructionFineTuning: React.FC = () =>
  <>
    <K.Shell live={false} music={false} topLabel="LESSON 7.1 · INSTRUCTION FINE-TUNING" scenes={scenes} hues={{answer: '#4a2440', after: '#1f4a46'}} />
    <SfxTrack cues={sound.cues as SfxCue[]} />
    <MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} />
  </>;
