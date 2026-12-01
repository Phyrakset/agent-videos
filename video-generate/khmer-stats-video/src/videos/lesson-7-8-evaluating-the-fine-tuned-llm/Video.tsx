import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';
import timeline from './timeline.json';

export const compositionId = 'Lesson78EvaluatingTheFineTunedLLM';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#121016', bg1: '#2c2433', ink: '#fbf7ef', dim: '#ddd4e4', a1: '#ffcf5c',
  a2: '#b9a2ff', a3: '#7fe0b4', gold: '#ffcf5c', coral: '#ff9a8a',
  panel: '#1f1a26', line: '#7b6a8e', motif: 'dots',
};
const K = makeKit(timeline as never, theme, 'lesson-7-8-evaluating-the-fine-tuned-llm');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const MONO = "'Consolas', 'DejaVu Sans Mono', monospace";
const box: React.CSSProperties = {position: 'absolute', top: 430, left: 64, right: 64};
const V = makeVisuals(theme);
// Real images (image-plan.json). Credits: source only, never "screenshot" or dates.
const IMG = 'images/lesson-7-8-evaluating-the-fine-tuned-llm/';
const EXCERPT_MAX = 240;   // book excerpts at most 8 s (real-images.md section 2a)

const Judge = ({f}: {f: number}) => {
  const s = at('l02'), d = dur('l02');
  const slide = ease(ramp(f, s + Math.round(d * 0.4), s + Math.round(d * 0.4) + 24));
  return <>
    <Heading f={f} start={s} en="A Bigger LLM Acts as the Judge" kh="Llama 3 · 8B · instruct · local" />
    <V.RealImage f={f} start={s + 8} src={IMG + 'ollama-llama3-page.png'} credit="ollama.com/library/llama3" h={262} pos="left 33%" zoom={0.03} bg="#ffffff" />
    <div style={{...box, top: 712, height: 240}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 420, transform: `translateX(${slide * 40}px)`, opacity: ramp(f, s + 6, s + 18)}}>
        <Panel glow={theme.a3} style={{padding: '14px 20px'}}><Tag c={theme.a3}>our model · 355M</Tag>
          {['simile → …bullet.', 'cloud → …cumulus.', 'author → …Jane Austen.'].map(t => <div key={t} style={{fontFamily: MONO, fontSize: 21, marginTop: 6, color: theme.dim}}>{t}</div>)}
          <div style={{fontFamily: FONT, fontSize: 21, marginTop: 6, color: theme.a3}}>110 responses</div></Panel>
      </div>
      <div style={{position: 'absolute', left: 436, top: 70, fontFamily: FONT, fontSize: 40, color: theme.a1, opacity: slide}}>→</div>
      <div style={{position: 'absolute', right: 0, top: 0, width: 420, transform: `scale(${f < s + 20 ? 0 : pop(f, s + 20)})`}}>
        <Panel glow={theme.a1} style={{textAlign: 'center', padding: '18px 16px'}}>
          <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: theme.a1}}>Llama 3 judge</div>
          <div style={{fontFamily: FONT, fontSize: 25, color: theme.dim}}>8B · instruct · Meta AI</div>
          <div style={{marginTop: 10}}><Tag c={theme.a2}>runs locally via Ollama</Tag></div>
        </Panel>
      </div>
    </div>
  </>;
};

const Ollama = ({f}: {f: number}) => {
  const s = at('l03'), d = dur('l03');
  const tag = s + Math.round(d * 0.35), ram = s + Math.round(d * 0.65);
  const tile = (src: string, label: string, credit: string, st: number, x: number, at_: string) =>
    <div key={src} style={{position: 'absolute', top: 430, left: x, width: 452}}>
      <V.RealImage f={f} start={st} src={IMG + src} credit={credit} x={0} y={0} w={452} h={280} pos={at_} zoom={0.03} bg="#ffffff" />
      <div style={{position: 'absolute', top: 8, left: 10, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#111', background: theme.a1,
        padding: '2px 10px', borderRadius: 8, opacity: ramp(f, st + 6, st + 14)}}>{label}</div>
    </div>;
  return <>
    <Heading f={f} start={s} en="Ollama: Run LLMs Efficiently, Locally" kh="Inference ប៉ុណ្ណោះ · មិនមែន Training" />
    {tile('ollama-home-mobile.png', 'Ollama · the app', 'ollama.com', s + 10, 64, 'center 20%')}
    <div style={{position: 'absolute', top: 545, left: 516, width: 48, textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 800, color: theme.a2,
      opacity: ramp(f, s + 30, s + 40)}}>←</div>
    {tile('llama-cpp-mobile.png', 'llama.cpp · Ollama builds on it', 'github.com/ggml-org/llama.cpp', s + 24, 564, 'center 45%')}
    <div style={{...box, top: 730}}>
      <div style={{display: 'flex', gap: 14, justifyContent: 'center'}}>
        <div style={{transform: `scale(${f < tag ? 0 : pop(f, tag)})`}}><Tag c={theme.a3} style={{fontSize: 26, padding: '6px 16px'}}>✓ inference</Tag></div>
        <div style={{transform: `scale(${f < tag + 10 ? 0 : pop(f, tag + 10)})`}}><Tag c={theme.coral} style={{fontSize: 26, padding: '6px 16px'}}>✗ training / fine-tuning</Tag></div>
      </div>
      <div style={{display: 'flex', gap: 16, marginTop: 14}}>
        {[['llama3 · 8B', '16 GB RAM'], ['phi-3 · 3.8B', '8 GB RAM']].map(([m, r], i) => <div key={m} style={{flex: 1, transform: `scale(${f < ram + i * 12 ? 0 : pop(f, ram + i * 12)})`}}>
          <Panel glow={theme.a1} style={{textAlign: 'center', padding: '10px'}}><div style={{fontFamily: MONO, fontSize: 24, color: theme.a1}}>{m}</div>
            <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800}}>{r}</div></Panel></div>)}
      </div>
    </div>
  </>;
};

const Api = ({f}: {f: number}) => {
  const s = at('l04'), d = dur('l04');
  const g = ramp(f, s + Math.round(d * 0.4), s + Math.round(d * 0.4) + 14);
  const hi = (t: string) => <span style={{color: theme.a1, background: `rgba(255,207,92,${0.25 * g})`, borderRadius: 6, padding: '0 4px'}}>{t}</span>;
  return <>
    <Heading f={f} start={s} en="Query the Judge Through the REST API" kh="Deterministic settings" />
    <div style={box}><Panel glow={theme.a2} style={{opacity: ramp(f, s + 6, s + 18)}}>
      <div style={{fontFamily: MONO, fontSize: 25, color: theme.a2}}>POST http://localhost:11434/api/chat</div>
      <div style={{fontFamily: MONO, fontSize: 26, lineHeight: 1.6, marginTop: 14}}>
        {'{'} "model": "llama3",<br />&nbsp;&nbsp;"messages": [{'{'}"role": "user", "content": prompt{'}'}],<br />
        &nbsp;&nbsp;"options": {'{'}<br />&nbsp;&nbsp;&nbsp;&nbsp;{hi('"seed": 123')},<br />&nbsp;&nbsp;&nbsp;&nbsp;{hi('"temperature": 0')},<br />&nbsp;&nbsp;&nbsp;&nbsp;{hi('"num_ctx": 2048')} {'}'} {'}'}
      </div>
    </Panel></div>
  </>;
};

const Stamp: React.FC<{f: number; st: number; v: string; c: string}> = ({f, st, v, c}) => {
  if (f < st) return null;
  const t = pop(f, st);
  return <div style={{position: 'absolute', right: 40, top: '100%', marginTop: 30, width: 150, height: 150, borderRadius: '50%', border: `6px solid ${c}`, color: c, display: 'grid', placeItems: 'center',
    fontFamily: FONT, fontSize: 60, fontWeight: 800, transform: `scale(${2 - t}) rotate(-12deg)`, opacity: Math.min(1, t), background: `${theme.panel}ee`}}>{v}</div>;
};
const Prompt = ({f}: {f: number}) => {
  const s = at('l05'), d = dur('l05');
  const fill = (st: number) => ramp(f, s + st, s + st + 12);
  return <>
    <Heading f={f} start={s} en="The Scoring Prompt: 0 to 100" kh="100 = ល្អបំផុត" />
    <div style={box}><Panel glow={theme.a1} style={{position: 'relative'}}>
      <div style={{fontFamily: MONO, fontSize: 24, lineHeight: 1.55}}>
        Given the input <span style={{color: theme.a2, opacity: 0.4 + 0.6 * fill(10)}}>`Rewrite the sentence using a simile. … The car is very fast.`</span><br />
        and correct output <span style={{color: theme.a3, opacity: 0.4 + 0.6 * fill(30)}}>`The car is as fast as lightning.`</span>,<br />
        score the model response <span style={{color: theme.a1, opacity: 0.4 + 0.6 * fill(50)}}>`The car is as fast as a bullet.`</span><br />
        on a scale from 0 to 100, where 100 is the best score.
      </div>
      <Stamp f={f} st={s + Math.round(d * 0.7)} v="85" c={theme.a3} />
    </Panel></div>
  </>;
};

const Answer = ({f}: {f: number}) => {
  const s = at('l07');
  const p = ease(ramp(f, s + 10, s + 40)) * 0.4;
  const a = Math.PI * (1 - p);
  return <>
    <Heading f={f} start={s} en="Cumulus Answer: 40 / 100" kh="ពិន្ទុដោយផ្នែក · partial credit" color={theme.a1} />
    <div style={box}><Panel glow={theme.a1} style={{textAlign: 'center'}}>
      <svg width="600" height="330" viewBox="0 0 600 330">
        <path d="M60 300 A240 240 0 0 1 540 300" stroke="#ffffff22" strokeWidth="34" fill="none" strokeLinecap="round" />
        <path d="M60 300 A240 240 0 0 1 540 300" stroke={theme.a1} strokeWidth="34" fill="none" strokeLinecap="round" strokeDasharray={Math.PI * 240} strokeDashoffset={Math.PI * 240 * (1 - p)} />
        <line x1="300" y1="300" x2={300 + 200 * Math.cos(a)} y2={300 - 200 * Math.sin(a)} stroke={theme.ink} strokeWidth="8" strokeLinecap="round" />
      </svg>
      <div style={{fontFamily: FONT, fontSize: 84, fontWeight: 800, marginTop: -6}}>{Math.round(p * 100)} <span style={{fontSize: 36, color: theme.dim}}>/ 100</span></div>
      <div style={{fontFamily: KH, fontSize: 27, color: theme.dim}}>✓ ពពក · thunderstorms &nbsp; ✗ cumulus ≠ cumulonimbus</div>
    </Panel></div>
  </>;
};

const Average = ({f}: {f: number}) => {
  const s = at('l08'), d = dur('l08');
  const n = Math.round(110 * ease(ramp(f, s + 20, s + Math.round(d * 0.5))));
  const avg = s + Math.round(d * 0.6);
  return <>
    <Heading f={f} start={s} en="Average Score Over 110 Test Responses" kh="“Respond with the integer number only.”" />
    <div style={box}><Panel glow={theme.a2} style={{textAlign: 'center', padding: '30px'}}>
      <div style={{fontFamily: FONT, fontSize: 30, color: theme.dim}}>scored</div>
      <div style={{fontFamily: FONT, fontSize: 90, fontWeight: 800, color: theme.a2}}>{n} / 110</div>
      <div style={{marginTop: 18, transform: `scale(${f < avg ? 0 : pop(f, avg)})`}}>
        <div style={{fontFamily: FONT, fontSize: 30, color: theme.dim}}>average score</div>
        <div style={{fontFamily: FONT, fontSize: 110, fontWeight: 800, color: theme.a1}}>49.45</div>
        <div style={{fontFamily: KH, fontSize: 26, color: theme.dim}}>≈ 50 · Notebook run (book p. 246: 50.32)</div>
      </div>
    </Panel></div>
  </>;
};

const Compare = ({f}: {f: number}) => {
  const s = at('l09'), d = dur('l09');
  const rows: [string, number, string][] = [['Our GPT-2 Medium (fine-tuned)', 49.45, theme.a2], ['Llama 3 8B base', 58.51, theme.line], ['Llama 3 8B instruct', 82.65, theme.a1]];
  return <>
    <Heading f={f} start={s} en="A Reference Point for Comparisons" kh="Notebook reference scores" />
    <div style={box}><Panel glow={theme.a1}>
      {rows.map(([n, v, c], i) => {
        const g = ease(ramp(f, s + 12 + i * Math.round(d * 0.12), s + 36 + i * Math.round(d * 0.12)));
        return <div key={n} style={{marginTop: i ? 22 : 0}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 27, fontWeight: 700}}><span style={{color: theme.dim}}>{n}</span><span style={{color: c}}>{(v * g).toFixed(2)}</span></div>
          <div style={{height: 40, marginTop: 6, width: `${v * g}%`, borderRadius: 10, background: c}} />
        </div>;
      })}
      <div style={{fontFamily: KH, fontSize: 24, color: theme.dim, marginTop: 20, opacity: ramp(f, s + d * 0.6, s + d * 0.6 + 12)}}>Ollama មិន Deterministic ពេញលេញ · numbers may differ slightly by OS</div>
    </Panel></div>
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => {
    const s = at('l01'), e = s + dur('l01'), fig = Math.max(s + 105, e - EXCERPT_MAX);
    return f < fig ? <Title f={f} lesson="Lesson 7.8" title="Evaluating the Fine-Tuned LLM"
      sub="Let another LLM score 110 responses" edition="Chapter 7 · Stage 3"
      chips={['Llama 3', 'Ollama', '0–100']} /> : <>
      <Heading f={f} start={fig} en="Step 9 of 9: Scoring the Responses" kh="ចម្លើយ 110 · ដាក់ពិន្ទុដោយស្វ័យប្រវត្តិ" />
      <V.RealImage f={f} start={fig + 2} src={IMG + 'fig-7-19-scoring.png'} fit="contain" bg="#ffffff" zoom={0.02} h={520}
        credit="Raschka, Build a Large Language Model (From Scratch), Fig. 7.19, p. 239" focus={{x: 0.70, y: 0.59, w: 0.14, h: 0.16, at: 24, label: 'This lesson'}} />
    </>;
  },
  judge: Judge,
  ollama: Ollama,
  api: Api,
  prompt: Prompt,
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l06')} en="What Score Does the Cumulus Answer Get?" kh="Simile answer = 85" />
    <Quiz f={f} snapScale={0.05} prompt="“…a cumulus cloud.” →" options={['85 / 100', '40 / 100']}
      correct={1} showAt={at('l06')} thinkId="h01" selectId="h02" revealAt={at('l07')} />
    <ThinkRing f={f} id="h01" x={465} y={800} />
  </>,
  answer: Answer,
  average: Average,
  compare: Compare,
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l10')} en="LLM-as-a-Judge Evaluation" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l10')} rows={[
      {en: 'Llama 3 8B judges locally via Ollama', kh: 'inference only', c: theme.a1},
      {en: 'Clear 0–100 prompt · deterministic options', kh: 'seed · temperature 0', c: theme.a2},
      {en: 'Average ≈ 50 → compare settings', kh: 'base 58.51 · instruct 82.65', c: theme.a3},
      {en: 'Next · Conclusions', kh: 'មេរៀន 7.9', c: theme.coral},
    ]} />
  </>,
};
export const Lesson78EvaluatingTheFineTunedLLM: React.FC = () =>
  <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live={false} music={false} topLabel="LESSON 7.8 · EVALUATING THE FINE-TUNED LLM" scenes={scenes} hues={{answer: '#3d3320', average: '#2a2440'}} /></>;
