import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';
import timeline from './timeline.json';

export const compositionId = 'Lesson77ExtractingAndSavingResponses';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#0f2a2c', bg1: '#1f4a4c', ink: '#fbf5e8', dim: '#d8e6e1', a1: '#ffd27f',
  a2: '#9ff0c9', a3: '#ff9f8f', gold: '#ffd27f', coral: '#ff9f8f',
  panel: '#173a3c', line: '#6fa39c', motif: 'paper',
};
const K = makeKit(timeline as never, theme, 'lesson-7-7-extracting-and-saving-responses');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const MONO = "'Consolas', 'DejaVu Sans Mono', monospace";
const box: React.CSSProperties = {position: 'absolute', top: 430, left: 64, right: 64};
const V = makeVisuals(theme);
// Real images (image-plan.json). Credits: source only, never "screenshot" or dates.
const IMG = 'images/lesson-7-7-extracting-and-saving-responses/';
const EXCERPT_MAX = 240;   // book excerpts at most 8 s (real-images.md §2a)

const Generate = ({f}: {f: number}) => {
  const s = at('l02');
  const qs = ['Rewrite the sentence using a simile.', 'What type of cloud is typically associated with thunderstorms?', "Name the author of 'Pride and Prejudice'."];
  return <>
    <Heading f={f} start={s} en="Generate Answers for the First 3 Test Prompts" kh="test_data[:3]" />
    <div style={box}>
      {qs.map((q, i) => {
        const st = s + 10 + i * 16;
        return <div key={q} style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14, opacity: ramp(f, st, st + 10), transform: `translateX(${(1 - ramp(f, st, st + 12)) * -50}px)`}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 30, color: theme.a1, width: 40}}>{i + 1}</div>
          <Panel glow={theme.line} style={{flex: 1, padding: '12px 18px'}}><div style={{fontFamily: FONT, fontSize: 27, fontWeight: 600}}>{q}</div></Panel>
        </div>;
      })}
      <div style={{display: 'flex', gap: 16, marginTop: 10}}>
        {['max_new_tokens=256', 'eos_id=50256', 'keep Response only'].map((t, i) => <div key={t} style={{flex: 1, textAlign: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, padding: '12px 6px',
          borderRadius: 14, border: `3px solid ${theme.a2}`, color: theme.a2, transform: `scale(${f < s + 70 + i * 10 ? 0 : pop(f, s + 70 + i * 10)})`}}>{t}</div>)}
      </div>
    </div>
  </>;
};

const Pair: React.FC<{f: number; st: number; q: string; ref_: string; model: string; verdict: string; c: string}> = ({f, st, q, ref_, model, verdict, c}) =>
  <div style={{marginBottom: 16, opacity: ramp(f, st, st + 12)}}>
    <Panel glow={c} style={{padding: '14px 20px'}}>
      <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 800, color: theme.dim}}>{q}</div>
      <div style={{fontFamily: FONT, fontSize: 25, marginTop: 8}}><span style={{color: theme.a1, fontWeight: 800}}>Dataset ›</span> {ref_}</div>
      <div style={{fontFamily: FONT, fontSize: 25, marginTop: 4}}><span style={{color: theme.a2, fontWeight: 800}}>Model ›</span> {model}</div>
      <div style={{marginTop: 8, transform: `scale(${f < st + 30 ? 0 : pop(f, st + 30)})`, transformOrigin: 'left center'}}><Tag c={c}>{verdict}</Tag></div>
    </Panel>
  </div>;

const Samples = ({f}: {f: number}) => {
  const s = at('l03'), d = dur('l03');
  return <>
    <Heading f={f} start={s} en="Test 1 and Test 3: Correct Answers" kh="Notebook outputs" color={theme.a2} />
    <div style={box}>
      <Pair f={f} st={s + 10} q="1 · Simile for “The car is very fast.”" ref_="The car is as fast as lightning." model="The car is as fast as a bullet." verdict="✓ correct" c={theme.a2} />
      <Pair f={f} st={s + Math.round(d * 0.6)} q="3 · Author of 'Pride and Prejudice'" ref_="Jane Austen." model="The author of 'Pride and Prejudice' is Jane Austen." verdict="✓ correct" c={theme.a2} />
    </div>
  </>;
};

const Answer = ({f}: {f: number}) => {
  const s = at('l05'), d = dur('l05');
  const contrast = s + Math.round(d * 0.62);
  return <>
    <Heading f={f} start={s} en="Test 2: Close, but Not Exact" kh="Cumulus → អាចវិវត្តជា Cumulonimbus" color={theme.a1} />
    <div style={box}>
      <Pair f={f} st={s + 4} q="2 · Cloud associated with thunderstorms" ref_="… cumulonimbus." model="… a cumulus cloud." verdict="≈ close" c={theme.a1} />
      <div style={{position: 'relative', height: 230}}>
        {([['cumulus-cloud.jpg', 'Model · cumulus', 'Glg, CC BY-SA 2.0 DE, Wikimedia Commons', 0, theme.a3],
           ['cumulonimbus-cloud.jpg', 'Correct · cumulonimbus', 'Kingshuk Mondal, CC BY 4.0, Wikimedia Commons', 486, theme.a2]] as const).map(([src, label, credit, x, c], i) =>
          <div key={src} style={{position: 'absolute', left: x, top: 0, width: 466}}>
            <V.RealImage f={f} start={s + 16 + i * 26} src={IMG + src} credit={credit} x={0} y={0} w={466} h={220} zoom={0.04} />
            <div style={{position: 'absolute', top: 8, left: 10, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#111', background: c,
              padding: '2px 10px', borderRadius: 8, opacity: ramp(f, s + 22 + i * 26, s + 30 + i * 26)}}>{label}</div>
          </div>)}
      </div>
      <div style={{marginTop: 14, opacity: ramp(f, contrast, contrast + 12)}}>
        <Panel glow={theme.line} style={{padding: '12px 18px'}}><div style={{fontFamily: KH, fontSize: 26}}>ជំពូក 6 · Spam ត្រូវ / ខុស → Accuracy · ជំពូក 7 · ចម្លើយសេរី → ពិបាកជាង</div></Panel>
      </div>
    </div>
  </>;
};

const Approaches = ({f}: {f: number}) => {
  const s = at('l06'), d = dur('l06'), s7 = at('l07');
  const cards: [string, string, string][] = [
    ['Benchmarks', 'MMLU · short answer / multiple choice', theme.a1],
    ['Human preference', 'LMSYS Chatbot Arena', theme.a2],
    ['LLM as judge', 'AlpacaEval · another LLM scores', theme.a3],
  ];
  const cardAt = (i: number) => s + 12 + i * Math.round(d * 0.25);
  const focus = ramp(f, s7, s7 + 14);
  const alpaca = f >= cardAt(2);
  return <>
    <Heading f={f} start={s} en="How Are Chatbots Evaluated?" kh="វិធីវាយតម្លៃ ៣ បែប" />
    {alpaca
      ? <V.RealImage key="alpaca" f={f} start={cardAt(2)} src={IMG + 'alpacaeval-top.png'} credit="tatsu-lab.github.io/alpaca_eval" h={270} pos="center 62%" zoom={0.03} bg="#ffffff" />
      : <V.RealImage key="mmlu" f={f} start={cardAt(0)} src={IMG + 'mmlu-arxiv-abstract.png'} credit="arxiv.org/abs/2009.03300" h={270} pos="center top" zoom={0.03} bg="#ffffff" />}
    <div style={{...box, top: 720}}>
      {cards.map(([t, sub, c], i) => {
        const st = cardAt(i);
        const chosen = i === 2;
        return <div key={t} style={{marginBottom: 10, opacity: ramp(f, st, st + 12) * (chosen ? 1 : 1 - 0.55 * focus),
          transform: `scale(${chosen ? 1 + 0.03 * focus : 1})`, transformOrigin: 'left center'}}>
          <Panel glow={c} style={{padding: '8px 20px', display: 'flex', alignItems: 'baseline', gap: 16, boxShadow: chosen && focus > 0 ? `0 0 0 ${4 * focus}px ${c}66` : 'none'}}>
            <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: c, whiteSpace: 'nowrap'}}>{t}</div>
            <div style={{fontFamily: FONT, fontSize: 22, color: theme.dim}}>{sub}</div>
            {chosen && <div style={{marginLeft: 'auto', opacity: focus}}><Tag c={theme.a1}>next lesson</Tag></div>}
          </Panel>
        </div>;
      })}
    </div>
  </>;
};

const Save = ({f}: {f: number}) => {
  const s = at('l08'), d = dur('l08');
  const key = "'model_response': 'The car is as fast as a bullet.'";
  const n = Math.round(key.length * ramp(f, s + Math.round(d * 0.35), s + Math.round(d * 0.6)));
  const prog = ease(ramp(f, s + 10, s + Math.round(d * 0.35)));
  return <>
    <Heading f={f} start={s} en="Add model_response to All 110 Test Entries" kh="instruction-data-with-response.json" />
    <div style={box}>
      <Panel glow={theme.a2}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 26, fontWeight: 800}}><span>test entries</span><span style={{color: theme.a2}}>{Math.round(110 * prog)}/110</span></div>
        <div style={{height: 22, borderRadius: 11, background: '#ffffff18', marginTop: 8, overflow: 'hidden'}}><div style={{height: '100%', width: `${prog * 100}%`, background: theme.a2}} /></div>
        <div style={{fontFamily: MONO, fontSize: 24, lineHeight: 1.5, marginTop: 20}}>
          {'{'}<br />&nbsp;&nbsp;<span style={{color: theme.a1}}>'instruction'</span>: 'Rewrite the sentence using a simile.',<br />
          &nbsp;&nbsp;<span style={{color: theme.a1}}>'input'</span>: 'The car is very fast.',<br />
          &nbsp;&nbsp;<span style={{color: theme.a1}}>'output'</span>: 'The car is as fast as lightning.',<br />
          &nbsp;&nbsp;<span style={{color: theme.a2, background: `${theme.a2}22`}}>{key.slice(0, n)}</span><br />{'}'}
        </div>
      </Panel>
    </div>
  </>;
};

const Model = ({f}: {f: number}) => {
  const s = at('l09');
  const drop = ease(ramp(f, s + 20, s + 42));
  return <>
    <Heading f={f} start={s} en="Save the Fine-Tuned Model" kh="ប្រើម្ដងទៀត ដោយមិន Train ឡើងវិញ" />
    <div style={box}>
      <Panel glow={theme.a1}>
        <div style={{fontFamily: MONO, fontSize: 26}}>torch.save(model.state_dict(), <span style={{color: theme.a1}}>"gpt2-medium355M-sft.pth"</span>)</div>
        <div style={{position: 'relative', height: 260, marginTop: 20}}>
          <div style={{position: 'absolute', left: '50%', bottom: 0, width: 300, height: 150, marginLeft: -150, borderRadius: '16px', background: `${theme.a1}33`, border: `3px solid ${theme.a1}`}} />
          <div style={{position: 'absolute', left: '50%', top: drop * 90, marginLeft: -170, width: 340, padding: '14px 10px', textAlign: 'center', borderRadius: 14, background: theme.panel,
            border: `3px solid ${theme.a2}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: theme.a2}}>gpt2-medium355M-sft.pth</div>
        </div>
      </Panel>
    </div>
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => {
    const s = at('l01'), e = s + dur('l01'), fig = Math.max(s + 105, e - EXCERPT_MAX);
    return f < fig ? <Title f={f} lesson="Lesson 7.7" title="Extracting and Saving Responses"
      sub="Answer the test set, keep the results, save the model" edition="Chapter 7 · Stage 3"
      chips={['test_data', 'model_response', '.pth']} /> : <>
      <Heading f={f} start={fig} en="Stage 3, Step 7: Extracting Responses" kh="Model បាន Fine-Tune រួច · ឥឡូវឆ្លើយ Test Set" />
      <V.RealImage f={f} start={fig + 2} src={IMG + 'fig-7-18-stage-3.png'} fit="contain" bg="#ffffff" zoom={0.02} h={520}
        credit="Raschka, Build a Large Language Model (From Scratch), Fig. 7.18, p. 234" focus={{x: 0.32, y: 0.59, w: 0.14, h: 0.16, at: 24, label: 'This lesson'}} />
    </>;
  },
  generate: Generate,
  samples: Samples,
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l04')} en="Is “Cumulus Cloud” Correct?" kh="Thunderstorm cloud · Test 2" />
    <Quiz f={f} snapScale={0.03} prompt="Model: “a cumulus cloud”" options={['ត្រឹមត្រូវពេញលេញ', 'ជិតត្រូវ ប៉ុន្តែមិនពិតប្រាកដ']}
      correct={1} showAt={at('l04')} thinkId="h01" selectId="h02" revealAt={at('l05')} />
    <ThinkRing f={f} id="h01" x={465} y={800} />
  </>,
  answer: Answer,
  approaches: Approaches,
  save: Save,
  model: Model,
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l10')} en="Responses Saved for Scoring" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l10')} rows={[
      {en: 'Generate answers for all 110 test entries', kh: 'max_new_tokens=256', c: theme.a2},
      {en: 'Open-ended answers are harder to grade', kh: 'correct · close · wrong', c: theme.a1},
      {en: 'Save JSON + model state dict', kh: 'model_response · .pth', c: theme.a3},
      {en: 'Next · Score with another LLM', kh: 'មេរៀន 7.8', c: theme.gold},
    ]} />
  </>,
};
export const Lesson77ExtractingAndSavingResponses: React.FC = () =>
  <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live={false} music={false} topLabel="LESSON 7.7 · EXTRACTING AND SAVING RESPONSES" scenes={scenes} hues={{answer: '#3d3a22', samples: '#1f4a3a'}} /></>;
