import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 1.5 — How Much Text Did GPT-3 Read? (Comparison Edition). Identity: "Data Reservoir" — midnight blue, aqua water bars, wave field. */
export const compositionId = 'Lesson15GPT3TrainingDataComparison';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-1-5-gpt-3-training-data-comparison';
const T: Theme = {bg0: '#050c1c', bg1: '#0d2442', ink: '#eef7ff', dim: 'rgba(214,232,255,0.62)', a1: '#36e2d0', a2: '#ffb347', a3: '#9d8cff',
  gold: '#ffd166', coral: '#ff6f61', panel: 'rgba(8,20,40,0.9)', line: 'rgba(54,226,208,0.35)', motif: 'waves'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title} = K;

// GPT-3 paper (Brown et al. 2020, Table 2.2): billions of tokens available per source. 410+19+12+55+3 = 499.
const SOURCES = [['Common Crawl (filtered)', 410], ['WebText2', 19], ['Books1', 12], ['Books2', 55], ['English Wikipedia', 3]] as const;
const TOTAL = SOURCES.reduce((a, [, v]) => a + v, 0);

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const p02 = at('p02'), p03 = at('p03');
  return <>
    <Title f={f} lesson="Lesson 1.5" title="How Much Text Did GPT-3 Read?" sub="Build a Large Language Model (From Scratch) · §1.5 · pp. 10–11" />
    <div style={{position: 'absolute', left: 64, right: 64, top: 640, display: 'flex', gap: 18, justifyContent: 'center'}}>
      {[['Websites', 'គេហទំព័រ'], ['Books', 'សៀវភៅ'], ['Encyclopedia', 'សព្វវចនាធិប្បាយ']].map(([e, k], i) => {
        const st = p02 + 20 + i * 24;
        return f >= st ? <div key={e} style={{width: 270, background: '#f6fbff', color: '#1a2a3a', borderRadius: 14, padding: 18, transform: `translateY(${(1 - pop(f, st)) * 300}px) rotate(${(i - 1) * 3}deg)`}}>
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800}}>{e}</div><div style={{fontFamily: KH, fontSize: 24, color: '#4a5a6a'}}>{k}</div></div> : null;
      })}
    </div>
    {f >= p03 && <div style={{position: 'absolute', left: 64, right: 64, top: 830, display: 'flex', gap: 14, justifyContent: 'center', fontFamily: KH, fontSize: 28}}>
      {['រចនាសម្ព័ន្ធភាសា', 'អត្ថន័យ', 'បរិបទ'].map((w, i) => <span key={w} style={{padding: '8px 18px', borderRadius: 999, border: `2px solid ${T.a1}`, color: T.a1, transform: `scale(${f >= p03 + 30 + i * 20 ? pop(f, p03 + 30 + i * 20) : 0})`}}>{w}</span>)}
    </div>}
  </>;
};

// Real GPT-2 BPE output (tokenizer data from rasbt/LLMs-from-scratch, run with tiktoken): "Books, websites and Wikipedia!" -> 6 tokens.
const TOKS = ['Books', ',', ' websites', ' and', ' Wikipedia', '!'];
const TokenScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p04'), p05 = at('p05'), p06 = at('p06');
  const split = ease(ramp(f, s + 30, s + 60));
  return <>
    <Heading f={f} start={s} en="What Is a Token?" kh="ឯកតាអត្ថបទដែលគំរូអាន" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 440}}>
      <Panel style={{minHeight: 440}}>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 10 + 16 * split, fontFamily: 'monospace', fontSize: 38}}>
          {TOKS.map((t, i) => { const kind = t.trim().length === 1 && !/\w/.test(t) ? 2 : 0;
            const hot = f >= p05 && (i === 0 || i === 1);
            return <span key={i} style={{padding: '8px 10px', borderRadius: 12, border: `3px solid ${split > .5 ? [T.a1, T.a2, T.a3][kind] : 'transparent'}`, background: '#ffffff0d', whiteSpace: 'pre',
              transform: `scale(${hot ? 1 + .08 * Math.sin(Math.PI * ramp(f, p05 + i * 15, p05 + 15 + i * 15)) : 1})`}}>{t.replace(' ', '·')}</span>; })}
        </div>
        <div style={{fontFamily: KH, fontSize: 26, color: T.dim, marginTop: 18}}>GPT-2 Tokenizer ពិត៖ 6 Tokens (· = ដកឃ្លា)</div>
        {f >= p05 && <div style={{display: 'flex', gap: 14, marginTop: 30, fontFamily: KH, fontSize: 26}}>
          <Tag c={T.a1}>ពាក្យពេញ</Tag><Tag c={T.a3}>សញ្ញាវណ្ណយុត្តិ</Tag><Tag c={T.a2}>ផ្នែកនៃពាក្យ (ឧ. sun + lit)</Tag></div>}
        {f >= p06 && <div style={{fontFamily: KH, fontSize: 30, marginTop: 30, color: T.gold, opacity: ramp(f, p06, p06 + 12)}}>តារាងខាងមុខ រាប់ជា Token (billion = ពាន់លាន)</div>}
      </Panel>
    </div>
  </>;
};

const SourcesScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p07'), h01 = at('h01'), p09 = at('p09'), p10 = at('p10');
  const quiz = f >= h01 && f < p09;
  return <>
    <Heading f={f} start={s} en="GPT-3's Five Data Sources" kh="ចំនួន Token ដែលមាន (billion)" color={T.a2} />
    {quiz ? <Quiz f={f} prompt={<span style={{fontFamily: FONT}}>410 + 19 + 12 + 55 + 3 = ?</span>} options={['499 billion', '410 billion', '300 billion']} correct={0}
      showAt={h01} thinkId="h01" selectId="h02" revealAt={p09} label="គណនាសរុប · Add them up" /> :
      <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
        <Panel glow={T.a1}>
          {SOURCES.map(([name, v], i) => {
            const st = s + 20 + i * 40;
            const fill = ease(ramp(f, st, st + 30)) * v / 410;
            const hot = f >= p10 && i === 0;
            return <div key={name} style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16, opacity: f >= p10 && i > 0 ? .45 : 1}}>
              <div style={{width: 300, fontFamily: FONT, fontSize: 25, color: hot ? T.a1 : T.ink}}>{name}</div>
              <div style={{flex: 1, height: 40, borderRadius: 10, background: '#ffffff10', overflow: 'hidden', position: 'relative'}}>
                <div style={{width: `${fill * 100}%`, height: '100%', background: `linear-gradient(90deg, ${T.a1}, #1a8fb0)`, minWidth: fill > 0 ? 6 : 0}} /></div>
              <div style={{width: 70, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: T.a1, textAlign: 'right'}}>{f >= st + 20 ? v : ''}</div>
            </div>;
          })}
          {f >= p09 && <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: T.gold, marginTop: 10, transform: `scale(${pop(f, p09)})`, transformOrigin: 'left'}}>Total = {SOURCES.map(([, v]) => v).join(' + ')} = {TOTAL} billion</div>}
          <div style={{fontFamily: KH, fontSize: 22, color: T.dim, marginTop: 8}}>ប្រភព៖ GPT-3 paper (Brown et al., 2020), Table 2.2</div>
        </Panel>
      </div>}
    <ThinkRing f={f} id="h01" x={180} y={1010} />
  </>;
};

const MixScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p11'), p12 = at('p12'), p13 = at('p13'), p14 = at('p14'), p15 = at('p15');
  const n = Math.round(300 * ease(ramp(f, s + 10, s + 80)));
  const slice = ease(ramp(f, p14, p14 + 30)) * .6;
  const a = slice * 2 * Math.PI;
  return <>
    <Heading f={f} start={s} en="Training Mix: 300 Billion Tokens Seen" kh="ទិន្នន័យដែលគំរូបានឃើញពេលបង្វឹក" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel style={{minHeight: 480}}>
        <div style={{fontFamily: FONT, fontSize: 80, fontWeight: 800, color: T.a1}}>{n} <span style={{fontSize: 40}}>billion Tokens</span></div>
        {f >= p13 && <div style={{display: 'flex', gap: 16, marginTop: 14, fontFamily: KH, fontSize: 26}}>
          <span style={{padding: '8px 14px', borderRadius: 12, border: `2px solid ${T.a2}`, color: T.a2}}>↻ ប្រើច្រើនដង</span>
          <span style={{padding: '8px 14px', borderRadius: 12, border: `2px solid ${T.a3}`, color: T.a3}}>◐ ប្រើតែមួយផ្នែក</span></div>}
        {f >= p14 && <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 26}}>
          <svg width="220" height="220" viewBox="-110 -110 220 220">
            <circle r="100" fill="#ffffff12" />
            <path d={`M0 0 L0 -100 A100 100 0 ${a > Math.PI ? 1 : 0} 1 ${100 * Math.sin(a)} ${-100 * Math.cos(a)} Z`} fill={T.a1} />
          </svg>
          <div><div style={{fontFamily: FONT, fontSize: 56, fontWeight: 800, color: T.a1}}>≈ {Math.round(slice * 100)}%</div>
            <div style={{fontFamily: KH, fontSize: 26}}>Common Crawl ក្នុង Training Mix</div>
            {f >= p15 && <Tag c={T.gold} style={{marginTop: 10}}>Training Mix ≠ ទិន្នន័យដែលមាន</Tag>}</div>
        </div>}
      </Panel>
    </div>
    <ReadCard f={f} start={at('h03')}>ទម្ងន់ប្រហាក់ប្រហែល៖ 60% · 22% · 8% · 8% · 3% (Crawl, WebText2, Books1, Books2, Wikipedia)។ ជាលេខបង្គត់ សរុប 101% — ដូច្នេះមិនគូរជាក្រាហ្វ 100% ទេ។</ReadCard>
    {void p12}
  </>;
};

const StorageScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p16'), p17 = at('p17'), p18 = at('p18'), p19 = at('p19');
  const z = ease(ramp(f, s, s + 18));
  return <>
    <Heading f={f} start={s} en="570 GB of Filtered Web Text" kh="ទំហំផ្ទុក · សំណុំទិន្នន័យសាធារណៈ" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel style={{minHeight: 480}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, transform: `scale(${1.3 - .3 * z})`, transformOrigin: 'left center'}}>
          <svg width="160" height="200" viewBox="0 0 160 200"><ellipse cx="80" cy="30" rx="70" ry="22" fill={T.a2} /><rect x="10" y="30" width="140" height="140" fill={`${T.a2}aa`} /><ellipse cx="80" cy="170" rx="70" ry="22" fill={T.a2} /></svg>
          <div><div style={{fontFamily: FONT, fontSize: 70, fontWeight: 800, color: T.a2}}>≈ 570 GB</div><div style={{fontFamily: KH, fontSize: 26}}>Common Crawl ដែលបានចម្រោះ</div></div>
        </div>
        {f >= p17 && <div style={{display: 'flex', gap: 16, marginTop: 30}}>
          {[['The Pile', 'សំណុំទិន្នន័យសាធារណៈ'], ['Research papers', 'អត្ថបទស្រាវជ្រាវ'], ['Code Q&A', 'សំណួរកូដ']].map(([e, k], i) => {
            const st = i === 0 ? p17 + 15 : p18 + 15 + (i - 1) * 25;
            return f >= st ? <div key={e} style={{flex: 1, background: '#f6fbff', color: '#1a2a3a', borderRadius: 12, padding: 14, transform: `translateY(${(1 - pop(f, st)) * 300}px)`}}>
              <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800}}>{e}</div><div style={{fontFamily: KH, fontSize: 22, color: '#4a5a6a'}}>{k}</div></div> : <div key={e} style={{flex: 1}} />;
          })}</div>}
        {f >= p19 && <div style={{fontFamily: KH, fontSize: 26, color: T.gold, marginTop: 20}}>លក្ខខណ្ឌប្រើប្រាស់ (license) អាចខុសគ្នា</div>}
      </Panel>
    </div>
  </>;
};

const ReuseScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p20'), p21 = at('p21'), p22 = at('p22'), p23 = at('p23');
  const z = ease(ramp(f, p21, p21 + 16));
  return <>
    <Heading f={f} start={s} en="Why Reuse Pretrained Weights?" kh="Pretraining ធំ ត្រូវការធនធានច្រើន" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel glow={T.a3} style={{minHeight: 440}}>
        {f < p21 ? <div style={{fontFamily: KH, fontSize: 32, lineHeight: 1.7}}>GPU · ថាមពល · ពេលវេលា · ថវិកា<br /><span style={{color: T.dim, fontSize: 26}}>Pretraining ទំហំ GPT-3</span></div> :
          <div style={{display: 'flex', alignItems: 'center', gap: 18, transform: `scale(${1.4 - .4 * z})`, opacity: z, transformOrigin: 'left'}}>
            {[['Small model', 'បង្វឹកដើម្បីរៀន', T.a2], ['Load weights', 'Model Weights មានស្រាប់', T.a1], ['Fine-Tuning', 'ទិន្នន័យតូចជាង', T.a3]].map(([e, k, c], i) => {
              const st = [p21, p21 + 70, p22][i] as number;
              return <React.Fragment key={e}>{i > 0 && <span style={{fontSize: 40, color: T.dim}}>→</span>}
                <div style={{flex: 1, padding: 16, borderRadius: 18, border: `3px solid ${c}`, opacity: f >= st ? 1 : .2, transform: `scale(${f >= st ? pop(f, st) : .9})`}}>
                  <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: c}}>{e}</div><div style={{fontFamily: KH, fontSize: 22}}>{k}</div></div></React.Fragment>;
            })}
          </div>}
        {f >= p23 && <div style={{fontFamily: KH, fontSize: 28, color: T.a1, marginTop: 40}}>Base Model + ទិន្នន័យតូចជាង → ការងារជាក់លាក់</div>}
      </Panel>
    </div>
    <ReadCard f={f} start={at('h04')} end={p21}>សៀវភៅលើកថា ការប៉ាន់ស្មានថ្លៃ Pretraining GPT-3 គឺប្រហែល 4.6 លានដុល្លារ (Cloud Computing Credits)។</ReadCard>
  </>;
};

const QuizScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('p24')} en="Quick Check · Tokens Seen in Training" kh="លេខណាជាចំនួន Token ដែល GPT-3 បានឃើញ?" color={T.gold} />
  <Quiz f={f} prompt={<span>Tokens seen during training?</span>} promptH={70} options={['499 billion', '300 billion', '570 GB', '60%']} correct={1} showAt={at('p25')} thinkId="h05" selectId="h06" revealAt={at('h07')}
    why="300 billion = Token ដែលបានឃើញ។ 499 billion = Token ដែលមាន · 570 GB = ទំហំផ្ទុក · 60% = ចំណែក Common Crawl។" />
  <ThinkRing f={f} id="h05" x={180} y={1010} />
</>;
const RecapScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('h08')} en="Recap · GPT-3 Data in Numbers" kh="សង្ខេប §1.5" color={T.a1} />
  <Checklist f={f} start={at('h08')} top={420} rows={[
    {en: '499 billion Tokens available', kh: '410 + 19 + 12 + 55 + 3 ពីប្រភពប្រាំ', c: T.a1}, {en: '300 billion Tokens seen', kh: 'Training Mix · Common Crawl ≈ 60%', c: T.a2},
    {en: '≈ 570 GB filtered Common Crawl', kh: 'The Pile ជាសំណុំទិន្នន័យសាធារណៈ', c: T.a3}, {en: 'Reuse pretrained weights', kh: 'Pretraining ថ្លៃ → Fine-Tuning ពី Base Model', c: T.gold}]} />
</>;

export const Lesson15GPT3TrainingDataComparison: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 1.5 · UTILIZING LARGE DATASETS · COMPARISON EDITION"
    scenes={{title: TitleScene, token: TokenScene, sources: SourcesScene, mix: MixScene, storage: StorageScene, reuse: ReuseScene, quiz: QuizScene, recap: RecapScene}}
    hues={{title: '#123a5a', token: '#0f4a4a', sources: '#4a3410', mix: '#0f4a4a', storage: '#4a3410', reuse: '#2a2060', quiz: '#4a4210', recap: '#0f4a4a'}} />;
