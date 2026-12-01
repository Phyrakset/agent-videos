import React from 'react';
import {Img, staticFile} from 'remotion';
import {SfxTrack, MusicBed, speechSpans, SfxCue} from '../../components/SoundDesign';
import cues from './sfx-cues.json';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

export const compositionId = 'Lesson75LoadingAPretrainedLLM';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {
  bg0: '#15181c', bg1: '#2a3138', ink: '#f4f7f2', dim: '#cfd8d0', a1: '#c6f26b',
  a2: '#7cc7ff', a3: '#ff9b8a', gold: '#c6f26b', coral: '#ff9b8a',
  panel: '#1f252b', line: '#6b7a86', motif: 'hex',
};
const K = makeKit(timeline as never, theme, 'lesson-7-5-loading-a-pretrained-llm');
const {at, dur, Panel, Heading, Quiz, ThinkRing, Checklist, Title, Tag} = K;
const MONO = "'Consolas', 'DejaVu Sans Mono', monospace";
const box: React.CSSProperties = {position: 'absolute', top: 430, left: 64, right: 64};

const SourceProof = ({f, refId, name, title, height=360}: {f:number;refId:string;name:string;title:string;height?:number}) => {
 const start=at(refId)+dur(refId)-120;
 return <><Heading f={f} start={start} en={title} kh="Sebastian Raschka · Chapter 7" />
 <div style={{...box, opacity:ramp(f,start,start+10)}}><Panel glow={theme.a2}>
 <div style={{height,overflow:'hidden',background:'#fff',borderRadius:12}}><Img src={staticFile(`images/lesson-7-5-loading-a-pretrained-llm/${name}.png`)} style={{width:'190%',maxWidth:'none',display:'block'}} /></div>
 <div style={{fontFamily:FONT,fontSize:22,color:theme.dim,marginTop:18}}>github.com/rasbt/LLMs-from-scratch · ch07.ipynb</div>
 </Panel></div></>;
};

const Reuse = ({f}: {f: number}) => {
  const s = at('l02'), d = dur('l02');
  const steps = ['download_and_load_gpt2(model_size="355M")', 'model = GPTModel(BASE_CONFIG)', 'load_weights_into_gpt(model, params)', 'model.eval()'];
  return <>
    <Heading f={f} start={s} en="Same Loading Code as Lessons 5.5 and 6.4" kh="Download → Build → Load → Eval" />
    <div style={box}>
      {steps.map((st, i) => {
        const a = s + 10 + i * Math.round(d * 0.18);
        const t = f < a ? 0 : pop(f, a);
        return <div key={st} style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14, opacity: Math.min(1, t) * 0.75 + 0.25 * (f >= a ? 1 : 0),
          transform: `translateX(${(1 - Math.min(1, t)) * 60}px)`}}>
          <div style={{width: 54, height: 54, borderRadius: 14, background: f >= a ? theme.a1 : '#ffffff14', color: theme.bg0, display: 'grid', placeItems: 'center',
            fontFamily: FONT, fontWeight: 800, fontSize: 28}}>{i + 1}</div>
          <Panel glow={f >= a ? theme.a1 : theme.line} style={{flex: 1, padding: '14px 18px'}}>
            <div style={{fontFamily: MONO, fontSize: 25, color: theme.ink}}>{st}</div>
          </Panel>
        </div>;
      })}
    </div>
  </>;
};

const Answer = ({f}: {f: number}) => {
  const s = at('l04');
  const bar = (label: string, m: number, c: string, st: number, chosen: boolean) => {
    const g = ease(ramp(f, st, st + 24));
    return <div style={{marginTop: 24}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: c}}>
        <span>{label}</span><span>{Math.round(m * g)}M</span></div>
      <div style={{height: 60, width: `${(m / 355) * 100 * g}%`, borderRadius: 14, background: c, marginTop: 8}} />
      {chosen && <div style={{marginTop: 12, transform: `scale(${f < st + 30 ? 0 : pop(f, st + 30)})`, transformOrigin: 'left center'}}><Tag c={c}>✓ used in Chapter 7</Tag></div>}
    </div>;
  };
  return <>
    <Heading f={f} start={s} en="Why the Book Chooses GPT-2 Medium" kh="ប្ដូរទៅ GPT-2 Medium" color={theme.a1} />
    <div style={box}>
      <Panel glow={theme.a1}>
        {bar('gpt2-small', 124, theme.line, s + 8, false)}
        {bar('gpt2-medium', 355, theme.a1, s + 24, true)}
        <div style={{fontFamily: KH, fontSize: 26, color: theme.dim, marginTop: 18}}>“too small for qualitatively reasonable results” · Notebook</div>
      </Panel>
    </div>
  </>;
};

const Config = ({f}: {f: number}) => {
  if(f >= at('l05')+dur('l05')-120) return <SourceProof f={f} refId="l05" name="author-model-config" title="The Notebook’s Base Configuration" height={245} />;
  const s = at('l05'), d = dur('l05');
  const rows: [string, string, string, boolean][] = [
    ['vocab_size', '50,257', '50,257', false], ['context_length', '1,024', '1,024', false],
    ['emb_dim', '768', '1,024', true], ['n_layers', '12', '24', true], ['n_heads', '12', '16', true]];
  const changedAt = s + Math.round(d * 0.35);
  return <>
    <Heading f={f} start={s} en="GPT-2 Small vs Medium Configuration" kh="អ្វីដដែល · អ្វីប្ដូរ" />
    <div style={box}>
      <Panel glow={theme.a2}>
        <div style={{display: 'flex', fontFamily: FONT, fontSize: 25, fontWeight: 800, color: theme.dim, borderBottom: `2px solid ${theme.line}`, paddingBottom: 10}}>
          <div style={{flex: 1.6}}>setting</div><div style={{flex: 1}}>124M</div><div style={{flex: 1, color: theme.a1}}>355M</div></div>
        {rows.map(([k, a, b, ch], i) => {
          const st = ch ? changedAt + (i - 2) * Math.round(d * 0.15) : s + 10 + i * 10;
          const hot = ch && f >= st;
          return <div key={k} style={{display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 29, padding: '14px 8px', marginTop: 6, borderRadius: 12,
            background: hot ? `${theme.a1}20` : 'transparent', opacity: ch ? (f >= st - 30 ? 1 : 0.3) : ramp(f, st, st + 10) * (f >= changedAt ? 0.55 : 1)}}>
            <div style={{flex: 1.6, color: theme.a2}}>{k}</div><div style={{flex: 1}}>{a}</div>
            <div style={{flex: 1, color: hot ? theme.a1 : theme.ink, fontWeight: hot ? 800 : 400, transform: `scale(${hot ? 1 + 0.08 * Math.sin(Math.PI * ramp(f, st, st + 12)) : 1})`}}>{b}</div>
          </div>;
        })}
      </Panel>
    </div>
  </>;
};

const Test = ({f}: {f: number}) => {
  if(f >= at('l06')+dur('l06')-120) return <SourceProof f={f} refId="l06" name="author-generation-settings" title="The Notebook’s Generation Settings" height={245} />;
  const s = at('l06'), d = dur('l06');
  const set = s + Math.round(d * 0.55);
  return <>
    <Heading f={f} start={s} en="Try One Validation Example First" kh="val_data[0] · seed 123 · មុន Fine-Tune" />
    <div style={box}>
      <Panel glow={theme.a2} style={{opacity: ramp(f, s + 8, s + 20)}}>
        <Tag c={theme.a2}>format_input(val_data[0])</Tag>
        <div style={{fontFamily: MONO, fontSize: 24, lineHeight: 1.45, color: theme.dim, marginTop: 10}}>Below is an instruction that describes a task. …</div>
        <div style={{fontFamily: MONO, fontSize: 26, lineHeight: 1.45, marginTop: 8}}><span style={{color: theme.a1}}>### Instruction:</span><br />Convert the active sentence to passive: 'The chef cooks the meal every day.'</div>
      </Panel>
      <div style={{display: 'flex', gap: 16, marginTop: 22}}>
        {['max_new_tokens=35', 'eos_id=50256'].map((t, i) => <div key={t} style={{flex: 1, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, padding: '16px 10px',
          borderRadius: 16, border: `3px solid ${theme.a1}`, color: theme.a1, transform: `scale(${f < set + i * 10 ? 0 : pop(f, set + i * 10)})`}}>{t}</div>)}
      </div>
    </div>
  </>;
};

const Isolate = ({f}: {f: number}) => {
  const s = at('l07'), d = dur('l07');
  const cut = ease(ramp(f, s + Math.round(d * 0.3), s + Math.round(d * 0.3) + 20));
  const strike = ease(ramp(f, s + Math.round(d * 0.55), s + Math.round(d * 0.55) + 14));
  return <>
    <Heading f={f} start={s} en="Keep Only the Response Text" kh="Notebook cleanup · book uses slice + strip" />
    <div style={box}>
      <Panel glow={theme.a2}>
        <div style={{display: 'flex', height: 90, borderRadius: 14, overflow: 'hidden', fontFamily: MONO, fontSize: 22}}>
          <div style={{flex: 3 * (1 - cut) + 0.0001, background: `${theme.line}`, display: 'grid', placeItems: 'center', color: theme.ink, opacity: 1 - cut, whiteSpace: 'nowrap', overflow: 'hidden'}}>input_text (prompt)</div>
          <div style={{flex: 2, background: `${theme.a1}33`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', color: theme.ink, whiteSpace: 'nowrap', overflow: 'hidden'}}>
            <span style={{position: 'relative', color: theme.a3}}>### Response:<span style={{position: 'absolute', left: 0, top: '50%', height: 3, width: `${strike * 100}%`, background: theme.a3}} /></span>
            <span>model text…</span></div>
        </div>
        <div style={{fontFamily: MONO, fontSize: 25, lineHeight: 1.6, marginTop: 22, color: theme.ink}}>
          response_text = (<br />&nbsp;&nbsp;generated_text<span style={{color: theme.a1}}>[len(input_text):]</span><br />
          &nbsp;&nbsp;<span style={{color: theme.a3}}>.replace("### Response:", "")</span><br />&nbsp;&nbsp;<span style={{color: theme.a2}}>.strip()</span>)
        </div>
      </Panel>
    </div>
  </>;
};

const Result = ({f}: {f: number}) => {
  if(f >= at('l08')+dur('l08')-120) return <SourceProof f={f} refId="l08" name="author-baseline-response" title="The Actual Baseline Repeats the Sentence" height={125} />;
  const s = at('l08');
  const lines: [string, boolean][] = [['The chef cooks the meal every day.', true], ['', false], ['### Instruction:', true], ['', false], ["Convert the active sentence to passive: 'The chef cooks the", true]];
  return <>
    <Heading f={f} start={s} en="Not Following Instructions Yet" kh="Model និយាយឡើងវិញ" color={theme.a3} />
    <div style={box}>
      <Panel glow={theme.a3}>
        <Tag c={theme.a3}>print(response_text) · Notebook</Tag>
        {lines.map(([t, hot], i) => t ? <div key={i} style={{fontFamily: MONO, fontSize: 27, lineHeight: 1.45, marginTop: 10, padding: '4px 10px', borderRadius: 8,
          background: `rgba(255,155,138,${0.25 * ramp(f, s + 20 + i * 10, s + 32 + i * 10)})`, opacity: ramp(f, s + 6 + i * 6, s + 16 + i * 6)}}>{t}</div> : <div key={i} style={{height: 6}} />)}
        <div style={{fontFamily: KH, fontSize: 27, color: theme.a3, marginTop: 16, opacity: ramp(f, s + 70, s + 82)}}>↑ ចម្លងប្រយោគ និង Instruction · needs fine-tuning</div>
      </Panel>
    </div>
  </>;
};

const scenes = {
  title: ({f}: {f: number}) => <Title f={f} lesson="Lesson 7.5" title="Loading a Pretrained LLM"
    sub="GPT-2 Medium (355M) before instruction fine-tuning" edition="Chapter 7 · Stage 2"
    chips={['355M', '24 layers', 'eval()']} />,
  reuse: Reuse,
  quiz: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l03')} en="Why Switch From 124M to 355M?" kh="សាកទាយមុនមើលចម្លើយ" />
    <Quiz f={f} snapScale={0.03} prompt="gpt2-small → gpt2-medium" options={['124M តូចពេក សម្រាប់លទ្ធផលល្អ', '124M មិនអាច Load Weights OpenAI']}
      correct={0} showAt={at('l03')} thinkId="h01" selectId="h02" revealAt={at('l04')} />
    <ThinkRing f={f} id="h01" x={465} y={800} />
  </>,
  answer: Answer,
  download: ({f}: {f:number}) => <><Heading f={f} start={at('h03')} en="Plan for the Model Download" kh="ទំហំផ្ទុក · Book example" /><div style={box}><Panel glow={theme.a1}><div style={{fontFamily:FONT,fontSize:55,fontWeight:800,color:theme.a1}}>≈ 1.42 GB</div><div style={{fontFamily:FONT,fontSize:30,marginTop:20}}>355M checkpoint · about 3× the small model</div><div style={{fontFamily:MONO,fontSize:28,marginTop:25}}>drop_rate: 0.0 · qkv_bias: True</div><div style={{fontFamily:FONT,fontSize:24,marginTop:25,color:theme.dim}}>Storage estimate, not training-memory requirement<br/>Source: Raschka · §7.5, p. 227</div></Panel></div></>,
  config: Config,
  test: Test,
  isolate: Isolate,
  result: Result,
  recap: ({f}: {f: number}) => <>
    <Heading f={f} start={at('l09')} en="Pretrained Model Loaded" kh="សង្ខេបមេរៀន" />
    <Checklist f={f} start={at('l09')} rows={[
      {en: 'Load GPT-2 Medium (355M)', kh: 'emb 1,024 · 24 layers · 16 heads', c: theme.a1},
      {en: 'Test before fine-tuning', kh: 'val_data[0] · 35 tokens', c: theme.a2},
      {en: 'Keep only the response text', kh: 'slice · replace · strip', c: theme.a3},
      {en: 'Next · Fine-tune on instruction data', kh: 'មេរៀន 7.6', c: theme.gold},
    ]} />
  </>,
};
export const Lesson75LoadingAPretrainedLLM: React.FC = () =>
  <><SfxTrack cues={cues.cues as SfxCue[]} /><MusicBed bed="bed-tech" speech={speechSpans(timeline.items)} total={durationInFrames} /><K.Shell live={false} music={false} topLabel="LESSON 7.5 · LOADING A PRETRAINED LLM" scenes={scenes} hues={{result: '#3a2626', answer: '#2c3a1f'}} /></>;
