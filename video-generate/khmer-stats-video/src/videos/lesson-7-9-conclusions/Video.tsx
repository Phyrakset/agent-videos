import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import {makeVisuals} from '../visual-kit/Visuals';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import sound from './sfx-cues.json';
import timeline from './timeline.json';

export const compositionId = 'Lesson79Conclusions';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#0b1430', bg1: '#1b2c5e', ink: '#f6f6ff', dim: '#ccd4f2', a1: '#ffd36b',
  a2: '#8fd8ff', a3: '#ffa3c4', gold: '#ffd36b', coral: '#ffa3c4',
  panel: '#15224a', line: '#6378b8', motif: 'rings',
};
const K = makeKit(timeline as never, theme, 'lesson-7-9-conclusions');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const box: React.CSSProperties = {position: 'absolute', top: 430, left: 64, right: 64};
const V = makeVisuals(theme);
// Real images (image-plan.json). Credits: source only, never "screenshot" or dates.
const IMG = 'images/lesson-7-9-conclusions/';
const EXCERPT_MAX = 240;   // book excerpts at most 8 s (real-images.md section 2a)

const STATIONS: [string, string, string, string][] = [
  ['Stage 1', 'Build the LLM', 'ch 2–4 · data, attention, GPT', theme.a2],
  ['Stage 2', 'Pretrain', 'ch 5 · training loop, weights', theme.a1],
  ['Stage 3', 'Fine-tune', 'ch 6 classification · ch 7 instructions', theme.a3],
];
const Path: React.FC<{f: number; start: number; span: number; branch?: number}> = ({f, start, span, branch = 0}) =>
  <div style={{position: 'relative'}}>
    {STATIONS.map(([st, t, sub, c], i) => {
      const a = start + i * span; const on = f >= a; const p = on ? pop(f, a) : 0;
      return <div key={st} style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 18}}>
        <div style={{width: 74, height: 74, borderRadius: '50%', border: `5px solid ${c}`, background: on ? c : 'transparent', color: theme.bg0, display: 'grid', placeItems: 'center',
          fontFamily: FONT, fontWeight: 800, fontSize: 32, transform: `scale(${0.7 + 0.3 * Math.min(1, p)})`}}>{on ? '✓' : i + 1}</div>
        <div style={{flex: 1, opacity: 0.35 + 0.65 * Math.min(1, p)}}>
          <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: c}}>{st} · {t}</div>
          <div style={{fontFamily: FONT, fontSize: 24, color: theme.dim}}>{sub}</div>
        </div>
      </div>;
    })}
    {branch > 0 && <div style={{marginLeft: 90, marginTop: -4, opacity: branch, transform: `translateX(${(1 - branch) * 60}px)`}}>
      <Panel glow={theme.a1} style={{padding: '14px 20px', borderStyle: 'dashed'}}>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: theme.a1}}>+ Preference fine-tuning (optional)</div>
        <div style={{fontFamily: FONT, fontSize: 24, color: theme.dim}}>align with user preferences · DPO bonus notebook</div>
      </Panel></div>}
  </div>;

const Cycle = ({f}: {f: number}) => {
  const s = at('l02'), d = dur('l02'), figEnd = s + Math.min(EXCERPT_MAX, Math.round(d * 0.55));
  return <>
    <Heading f={f} start={s} en="The LLM Development Cycle You Built" kh="Build → Pretrain → Fine-tune" />
    {f < figEnd
      ? <V.RealImage f={f} start={s + 6} src={IMG + 'fig-7-21-three-stages.png'} fit="contain" bg="#ffffff" zoom={0.02} h={470}
          caption="Raschka, Build a Large Language Model (From Scratch), Fig. 7.21, p. 248" focus={{x: 0.655, y: 0.6, w: 0.12, h: 0.11, at: 60, label: 'Chapter 7'}} />
      : <div style={box}><Path f={f} start={figEnd} span={Math.round((s + d - figEnd) * 0.3)} /></div>}
  </>;
};

const Chapter = ({f}: {f: number}) => {
  const s = at('l03'), d = dur('l03');
  const moves: [string, string, string][] = [['Alpaca prompts', '7.2', theme.a2], ['Pad + mask (−100)', '7.3–7.4', theme.a1], ['Fine-tune GPT-2 Medium', '7.5–7.6', theme.a3], ['Llama 3 as judge', '7.7–7.8', theme.a2]];
  return <>
    <Heading f={f} start={s} en="Chapter 7 in Four Moves" kh="Instruction fine-tuning" />
    <div style={{...box, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16}}>
      {moves.map(([t, n, c], i) => {
        const st = s + 10 + i * Math.round(d * 0.18);
        return <div key={t} style={{transform: `scale(${f < st ? 0 : pop(f, st)})`}}>
          <Panel glow={c} style={{minHeight: 190, padding: '20px'}}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: theme.dim}}>Lesson {n}</div>
            <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: c, marginTop: 10, lineHeight: 1.2}}>{t}</div>
          </Panel></div>;
      })}
    </div>
  </>;
};

const Answer = ({f}: {f: number}) => {
  const s = at('l05'), d = dur('l05'), repo = s + Math.round(d * 0.5);
  return <>
    <Heading f={f} start={s} en="Optional Next Step: Preference Fine-Tuning" kh="កែសម្រួលតាមចំណូលចិត្តអ្នកប្រើ" color={theme.a1} />
    {f < repo
      ? <div style={box}><Path f={f} start={s - 999} span={1} branch={ease(ramp(f, s + 14, s + 34))} /></div>
      : <V.RealImage f={f} start={repo} src={IMG + 'dpo-folder-files.png'} credit="github.com/rasbt/LLMs-from-scratch · ch07/04_preference-tuning-with-dpo" h={500} fit="contain" zoom={0.02} bg="#ffffff" />}
  </>;
};

const UpToDate = ({f}: {f: number}) => {
  const s = at('l06'), d = dur('l06');
  const cards: [string, string, string][] = [['Recent research papers', 'e.g. arXiv preprints', theme.a2], ['Researcher & practitioner communities', 'follow the discussion', theme.a3]];
  return <>
    <Heading f={f} start={s} en="Staying Up to Date in a Fast-Moving Field" kh="វិស័យនេះផ្លាស់ប្ដូរលឿន" />
    <div style={box}>
      {cards.map(([t, sub, c], i) => {
        const st = s + Math.round(d * (0.3 + 0.25 * i));
        return <div key={t} style={{marginBottom: 14, opacity: ramp(f, st, st + 12), transform: `translateX(${(1 - ease(ramp(f, st, st + 16))) * (i ? 80 : -80)}px)`}}>
          <Panel glow={c} style={{padding: '14px 24px'}}><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: c}}>{t}</div>
            <div style={{fontFamily: FONT, fontSize: 24, color: theme.dim, marginTop: 4}}>{sub}</div></Panel></div>;
      })}
    </div>
    {f >= s + Math.round(d * 0.3) && <V.RealImage f={f} start={s + Math.round(d * 0.3)} src={IMG + 'arxiv-cs-lg-recent.png'} credit="arxiv.org/list/cs.LG/recent"
      y={690} h={250} pos="left top" zoom={0.03} bg="#ffffff" />}
  </>;
};

const Final = ({f}: {f: number}) => {
  const s = at('l07'), d = dur('l07');
  const tools = s + Math.round(d * 0.55);
  return <>
    <Heading f={f} start={s} en="Final Words" kh="ពាក្យបញ្ចប់ពីអ្នកនិពន្ធ" />
    <div style={box}>
      <div style={{transform: `scale(${f < s + 10 ? 0 : pop(f, s + 10)})`}}>
        <Panel glow={theme.a1} style={{textAlign: 'center', padding: '30px 24px'}}>
          <div style={{fontFamily: FONT, fontSize: 42, fontWeight: 800, color: theme.a1, lineHeight: 1.25}}>Building an LLM from scratch is the best way to understand how it works</div>
          <div style={{fontFamily: FONT, fontSize: 24, color: theme.dim, marginTop: 10}}>— the author’s view</div>
        </Panel></div>
    </div>
    <div style={{position: 'absolute', top: 680, left: 64, fontFamily: KH, fontSize: 26, color: theme.dim, opacity: ramp(f, tools, tools + 10)}}>ការងារពិត → Axolotl · LitGPT</div>
    {([['axolotl-repo.png', 'Axolotl', 'github.com/axolotl-ai-cloud/axolotl', 64], ['litgpt-repo.png', 'LitGPT', 'github.com/Lightning-AI/litgpt', 550]] as const).map(([src, label, credit, x], i) =>
      f >= tools + i * 12 && <div key={src} style={{position: 'absolute', top: 724, left: x, width: 466}}>
        <V.RealImage f={f} start={tools + i * 12} src={IMG + src} credit={credit} x={0} y={0} w={466} h={230} pos="center 42%" zoom={0.03} bg="#ffffff" />
        <div style={{position: 'absolute', top: 8, left: 10, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: '#111', background: theme.a2,
          padding: '2px 12px', borderRadius: 8}}>{label}</div>
      </div>)}
  </>;
};

const Confetti = ({f, start}: {f: number; start: number}) => <>{Array.from({length: 40}).map((_, i) => {
  const t = f - start - (i % 10) * 3; if (t < 0) return null;
  const x = (i * 137) % 1000 + 40, y = 380 + ((t * (3 + (i % 4))) % 700);
  return <div key={i} style={{position: 'absolute', left: x, top: y, width: 14, height: 14, borderRadius: i % 2 ? '50%' : 3, background: [theme.a1, theme.a2, theme.a3][i % 3], opacity: 0.55}} />;
})}</>;

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 7.9" title="Conclusions"
    sub="What we built, what comes next" edition="Chapter 7 · End of the Main Book"
    chips={['Build', 'Pretrain', 'Fine-tune']} />,
  cycle: Cycle,
  chapter: Chapter,
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l04')} en="Which Optional Step Can Follow?" kh="ក្រោយ Instruction Fine-Tuning" />
    <Quiz f={f} snapScale={0.03} prompt="After instruction fine-tuning →" options={['Preference Fine-Tuning', 'Pretrain ម្ដងទៀតពីដំបូង']}
      correct={0} showAt={at('l04')} thinkId="h01" selectId="h02" revealAt={at('l05')} />
    <ThinkRing f={f} id="h01" x={465} y={800} />
  </>,
  answer: Answer,
  uptodate: UpToDate,
  final: Final,
  recap: ({f}: {f: number}) => <>
    <Confetti f={f} start={at('l08')} />
    <Heading f={f} start={at('l08')} en="You Finished All Seven Chapters" kh="អបអរសាទរ!" />
    <Checklist f={f} start={at('l08')} rows={[
      {en: 'Built, pretrained and fine-tuned a GPT', kh: 'ជំពូក 1–7', c: theme.a1},
      {en: 'Optional: preference fine-tuning (DPO)', kh: 'bonus material', c: theme.a3},
      {en: 'Next · Appendix A: PyTorch basics', kh: 'មេរៀន A.1', c: theme.a2},
    ]} />
  </>,
};
export const Lesson79Conclusions: React.FC = () =>
  <><SfxTrack cues={sound.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live={false} music={false} topLabel="LESSON 7.9 · CONCLUSIONS" scenes={scenes} hues={{answer: '#3a3420', recap: '#2a2a66'}} /></>;
