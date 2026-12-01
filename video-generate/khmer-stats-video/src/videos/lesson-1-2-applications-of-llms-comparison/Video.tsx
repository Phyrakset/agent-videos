import React from 'react';
import {FONT, KH, Theme, ease, makeKit, pop, ramp} from '../comparison-kit/Kit';
import timeline from './timeline.json';

/** Lesson 1.2 — What Can You Use an LLM For? (Comparison Edition). Identity: "Task Dock" — slate night, orange + mint, dot field. */
export const compositionId = 'Lesson12ApplicationsOfLLMsComparison';
export const durationInFrames: number = timeline.durationInFrames;
const slug = 'lesson-1-2-applications-of-llms-comparison';
const T: Theme = {bg0: '#0a1318', bg1: '#123039', ink: '#f2fbfa', dim: 'rgba(220,240,238,0.62)', a1: '#ff9f43', a2: '#3ee6b5', a3: '#7aa7ff',
  gold: '#ffd166', coral: '#ff6b6b', panel: 'rgba(10,26,32,0.9)', line: 'rgba(62,230,181,0.35)', motif: 'dots'};
const K = makeKit(timeline as never, T, slug);
const {at, Panel, Tag, Heading, ReadCard, ThinkRing, Quiz, Checklist, Title, cardBox} = K;

const TASKS = ['Machine Translation', 'Summarization', 'Text Generation', 'Sentiment Analysis', 'Virtual Assistant', 'Knowledge Retrieval'];

const TitleScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p01');
  return <>
    <Title f={f} lesson="Lesson 1.2" title="What Can You Use an LLM For?" sub="Build a Large Language Model (From Scratch) · §1.2 · p. 4" />
    {/* orbit of tasks around the LLM chip */}
    <div style={{position: 'absolute', left: 540 - 60, top: 700, width: 120, height: 120, borderRadius: 30, border: `4px solid ${T.a1}`, display: 'grid', placeItems: 'center',
      fontFamily: FONT, fontWeight: 800, fontSize: 34, color: T.a1, opacity: ramp(f, s + 30, s + 45)}}>LLM</div>
    {TASKS.map((t, i) => {
      const ang = (i / TASKS.length) * Math.PI * 2 + f / 120;
      const r = 250 * ease(ramp(f, s + 40 + i * 6, s + 70 + i * 6));
      return <div key={t} style={{position: 'absolute', left: 540 + Math.cos(ang) * r * 1.5 - 120, top: 760 + Math.sin(ang) * r * .62 - 22, width: 240, textAlign: 'center',
        fontFamily: FONT, fontSize: 22, fontWeight: 800, color: [T.a1, T.a2, T.a3][i % 3], padding: '6px 4px', borderRadius: 14, background: 'rgba(10,26,32,.85)',
        border: `2px solid ${[T.a1, T.a2, T.a3][i % 3]}`, opacity: r > 5 ? 1 : 0}}>{t}</div>;
    })}
    <ReadCard f={f} start={at('h01')}>LLM ជួយធ្វើការងារស្ទើរតែគ្រប់យ៉ាង ដែលត្រូវ «អាន និងបកស្រាយ» ហើយ «បង្កើត» អត្ថបទ។</ReadCard>
  </>;
};

const Notice: React.FC<{f: number; kh?: boolean}> = ({kh}) => <div style={{background: '#fffaf0', color: '#2b2b2b', borderRadius: 14, padding: '18px 22px', transform: 'rotate(-1.5deg)'}}>
  <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, color: '#c0392b', letterSpacing: 2}}>{kh ? 'សេចក្ដីជូនដំណឹង' : 'SCHOOL NOTICE'}</div>
  <div style={{fontFamily: kh ? KH : FONT, fontSize: kh ? 31 : 32, lineHeight: 1.45, fontWeight: 700, marginTop: 6}}>
    {kh ? 'ក្លឹបអានសៀវភៅជួបគ្នានៅបណ្ណាល័យ ថ្ងៃសុក្រ។' : 'The Book Club meets in the library on Friday.'}</div>
</div>;

const NoticeScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p02'), p03 = at('p03'), p04 = at('p04');
  const zoom = ease(ramp(f, p03, p03 + 14));
  return <>
    <Heading f={f} start={s} en="Translate & Summarize a Notice" kh="Machine Translation · Summarization" />
    <div style={{position: 'absolute', left: 90, width: 520, top: 440, transform: `translateY(${(1 - pop(f, s)) * 300}px) scale(${1 - .25 * zoom})`, transformOrigin: 'left top'}}><Notice f={f} /></div>
    {f >= p03 && <div style={{position: 'absolute', left: 470, width: 520, top: 520 + (1 - zoom) * 60, opacity: zoom, transform: `scale(${.7 + .3 * zoom})`}}>
      <Tag c={T.a3}>Machine Translation</Tag><div style={{height: 10}} /><Notice f={f} kh /></div>}
    {f >= p04 && <div style={{position: 'absolute', left: 64, right: 64, top: 780}}>
      <Panel glow={T.a2} style={{display: 'flex', gap: 18, alignItems: 'center', padding: '16px 22px'}}>
        <Tag c={T.a2}>Summarization</Tag>
        {[['ពេលណា', 'ថ្ងៃសុក្រ'], ['នៅឯណា', 'បណ្ណាល័យ']].map(([q, a], i) => {
          const st = p04 + 40 + i * 36;
          return <div key={q} style={{fontFamily: KH, fontSize: 28, padding: '8px 16px', borderRadius: 14, background: f >= st ? `${T.a2}33` : 'transparent',
            border: `2px solid ${f >= st ? T.a2 : '#ffffff22'}`, transform: `scale(${f >= st ? pop(f, st) : .9})`}}>{f >= st ? '✓ ' : ''}{q}៖ {a}</div>;
        })}
      </Panel>
    </div>}
  </>;
};

const GenerateScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p05'), p06 = at('p06'), p07 = at('p07');
  const msg = 'សួស្ដី! សូមអញ្ជើញមកក្លឹបអានសៀវភៅ ថ្ងៃសុក្រ នៅបណ្ណាល័យ។';
  const n = Math.floor(msg.length * ramp(f, s + 20, p06));
  const sent = f >= p06 + 15;
  return <>
    <Heading f={f} start={s} en="Text Generation" kh="សុំឱ្យ LLM ព្រាងសារអញ្ជើញថ្មី" color={T.a1} />
    <div style={{position: 'absolute', left: 70, top: 420, width: 450, height: 540, borderRadius: 48, border: '10px solid #e8eef0', background: '#0f1d22', padding: 22, boxSizing: 'border-box',
      transform: `translateY(${(1 - pop(f, s)) * 500}px)`}}>
      <div style={{fontFamily: FONT, fontSize: 18, color: T.dim, textAlign: 'center'}}>Chat · ឧទាហរណ៍បង្ហាញ</div>
      <div style={{marginTop: 18, marginLeft: 50, fontFamily: KH, fontSize: 25, padding: 10, borderRadius: 14, background: `${T.a3}33`}}>ព្រាងសារអញ្ជើញទៅមិត្តរួមថ្នាក់</div>
      <div style={{marginTop: 14, fontFamily: KH, fontSize: 27, lineHeight: 1.5, padding: 12, borderRadius: 14, background: sent ? `${T.a1}33` : '#ffffff10', border: `2px solid ${sent ? T.a1 : 'transparent'}`,
        minHeight: 140}}>{msg.slice(0, n)}{!sent && Math.floor(f / 12) % 2 ? '▌' : ''}</div>
      {sent && <div style={{fontFamily: FONT, fontSize: 18, color: T.a1, textAlign: 'right', marginTop: 8}}>Sent ✓</div>}
    </div>
    {f >= p07 && <div style={{position: 'absolute', left: 560, top: 470, width: 400}}>
      <div style={{fontFamily: KH, fontSize: 24, color: T.dim, marginBottom: 10}}>ឧទាហរណ៍ក្នុងសៀវភៅ៖</div>
      {[['Fiction', 'រឿងប្រឌិត'], ['Articles', 'អត្ថបទ'], ['Computer code', 'កូដកុំព្យូទ័រ']].map(([e, k], i) => {
        const st = p07 + 12 + i * 22;
        return <div key={e} style={{transform: `translateX(${(1 - pop(f, st)) * 500}px) rotate(${(i - 1) * 1.5}deg)`, background: '#fffaf0', color: '#222', borderRadius: 12,
          padding: '14px 18px', marginBottom: 16, fontFamily: FONT, fontSize: 28, fontWeight: 800}}>{e}<div style={{fontFamily: KH, fontWeight: 500, fontSize: 24, color: '#555'}}>{k}</div></div>;
      })}
    </div>}
  </>;
};

const SentimentScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p08'), p09 = at('p09');
  const swing = ease(ramp(f, p09 + 30, p09 + 60));
  const th = (90 - swing * 60) * Math.PI / 180;
  return <>
    <Heading f={f} start={s} en="Sentiment Analysis" kh="សារនេះបង្ហាញមតិបែបណា?" color={T.a2} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 430}}>
      <Panel style={{textAlign: 'center'}}>
        <div style={{fontFamily: KH, fontSize: 34, padding: 16, borderRadius: 18, background: '#ffffff10', opacity: f >= p09 ? 1 : .25}}>«ខ្ញុំពិតជាចូលចិត្តក្លឹបអានសៀវភៅនេះ»</div>
        <svg width="520" height="280" viewBox="0 0 520 280" style={{marginTop: 10}}>
          <path d="M60 250 A200 200 0 0 1 260 50" stroke={T.coral} strokeWidth="26" fill="none" />
          <path d="M260 50 A200 200 0 0 1 460 250" stroke={T.a2} strokeWidth="26" fill="none" />
          <line x1="260" y1="250" x2={260 + 175 * Math.cos(th)} y2={250 - 175 * Math.sin(th)} stroke={T.ink} strokeWidth="10" strokeLinecap="round" />
          <circle cx="260" cy="250" r="16" fill={T.ink} />
          <text x="70" y="275" fill={T.coral} fontSize="24" fontFamily="InterLocal">Negative</text>
          <text x="370" y="275" fill={T.a2} fontSize="24" fontFamily="InterLocal">Positive</text>
        </svg>
        <div style={{fontFamily: KH, fontSize: 32, color: T.a2, opacity: swing, transform: `scale(${f >= p09 + 60 ? 1 + .08 * Math.sin(Math.PI * ramp(f, p09 + 60, p09 + 76)) : 1})`}}>មតិវិជ្ជមាន · Positive</div>
      </Panel>
    </div>
  </>;
};

const AssistantScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p10'), p11 = at('p11'), p12 = at('p12'), p13 = at('p13');
  const take = ease(ramp(f, s, s + 18));
  return <>
    <Heading f={f} start={s} en="Chatbots & Virtual Assistants" kh="ឆ្លើយសំណួរ ដោយប្រើបរិបទ" color={T.a3} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 420, transform: `translateY(${(1 - take) * 900}px)`}}>
      <Panel glow={T.a3} style={{minHeight: 480}}>
        <div style={{fontFamily: KH, fontSize: 22, color: T.dim}}>បរិបទ៖ <span style={{fontFamily: FONT}}>The Book Club meets in the library on Friday.</span></div>
        {f >= p11 && <div style={{marginTop: 22, marginLeft: 260, fontFamily: KH, fontSize: 32, padding: '12px 18px', borderRadius: '22px 22px 4px 22px', background: `${T.a3}44`,
          transform: `scale(${pop(f, p11)})`, transformOrigin: 'right'}}>ក្លឹបជួបគ្នានៅឯណា?</div>}
        {f >= p11 + 40 && f < p12 && <div style={{marginTop: 18, fontSize: 40, color: T.dim}}>{'•'.repeat(1 + Math.floor(f / 8) % 3)}</div>}
        {f >= p12 && <div style={{marginTop: 18, marginRight: 260, fontFamily: KH, fontSize: 32, padding: '12px 18px', borderRadius: '22px 22px 22px 4px', background: `${T.a2}33`,
          border: `2px solid ${T.a2}`, transform: `scale(${pop(f, p12 + 30)})`, transformOrigin: 'left'}}>នៅបណ្ណាល័យ</div>}
        {f >= p13 && <div style={{marginTop: 26, display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT, fontSize: 26, padding: '12px 16px', borderRadius: 999, border: '2px solid #ffffff40',
          opacity: ramp(f, p13, p13 + 12)}}><span style={{color: T.dim}}>Search ▸</span><span style={{color: T.a2}}>+ conversational answer</span></div>}
      </Panel>
    </div>
    <ReadCard f={f} start={at('h02')}>ឧទាហរណ៍ក្នុងសៀវភៅ៖ ChatGPT និង Google Gemini។ វាអាចបន្ថែមលើ Search Engine ដូចជា Google Search ឬ Microsoft Bing។</ReadCard>
  </>;
};

const RetrievalScene: React.FC<{f: number}> = ({f}) => {
  const s = at('p14'), p15 = at('p15'), p16 = at('p16'), h03 = at('h03'), p17 = at('p17');
  const portal = ease(ramp(f, s, s + 20));
  const docs = ['ការប្រឡងឆមាស', 'ក្លឹបអានសៀវភៅ · បណ្ណាល័យ', 'ការប្រកួតកីឡា', 'ថ្ងៃឈប់សម្រាក', 'ក្លឹបវិទ្យាសាស្ត្រ'];
  return <>
    <Heading f={f} start={s} en="Knowledge Retrieval" kh="រកព័ត៌មានពាក់ព័ន្ធក្នុងឯកសារច្រើន" color={T.a1} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 420, height: 520, clipPath: `circle(${portal * 85}% at 50% 40%)`}}>
      <Panel glow={T.a1} style={{height: '100%', boxSizing: 'border-box', position: 'relative'}}>
        <div style={{fontFamily: FONT, fontSize: 26, color: T.a1, fontWeight: 800}}>School notices · ថតឯកសារ</div>
        {docs.map((d, i) => {
          const hit = i === 1 && f >= p17 + 30;
          const dim = f >= p17 + 30 && i !== 1;
          return <div key={d} style={{position: 'absolute', left: 30 + i * 22, top: 70 + i * 74, width: 560, padding: '12px 18px', borderRadius: 12, background: hit ? '#fff3d6' : '#fffaf0',
            color: '#222', fontFamily: KH, fontSize: 26, opacity: dim ? .35 : 1, boxShadow: hit ? `0 0 0 5px ${T.a1}` : 'none', transform: `scale(${hit ? 1 + .05 * Math.sin(Math.PI * ramp(f, p17 + 30, p17 + 46)) : 1})`,
            transformOrigin: 'left'}}>▤ {d}</div>;
        })}
        {f >= p16 && <div style={{position: 'absolute', right: 26, top: 80, display: 'grid', gap: 14}}>
          {[['Medicine', 'វេជ្ជសាស្ត្រ'], ['Law', 'ច្បាប់']].map(([e, k], i) => <div key={e} style={{transform: `scale(${pop(f, p16 + 20 + i * 18)})`, fontFamily: FONT, fontSize: 26, fontWeight: 800,
            padding: '10px 16px', borderRadius: 14, border: `2px solid ${T.a2}`, color: T.a2, background: T.panel}}>{e}<div style={{fontFamily: KH, fontSize: 22, fontWeight: 500}}>{k}</div></div>)}
        </div>}
      </Panel>
    </div>
    <ReadCard f={f} start={h03} end={p17}>ក្នុងវិស័យជំនាញ LLM អាចជួយ៖ ច្រោះឯកសារ សង្ខេបអត្ថបទវែង និងឆ្លើយសំណួរបច្ចេកទេស។</ReadCard>
  </>;
};

const OPTS = ['Machine Translation', 'Summarization', 'Sentiment Analysis', 'Knowledge Retrieval'];
const QuizScene1: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('p18')} en="Quick Check 1" kh="ចង់បានចំណុចសំខាន់ៗពីសេចក្ដីជូនដំណឹង" color={T.gold} />
  <Quiz f={f} prompt={<span>ចំណុចសំខាន់ៗ → ការងារមួយណា?</span>} options={OPTS} correct={1} showAt={at('p19')} thinkId="h04" selectId="h05" revealAt={at('h06')} mono={false}
    why="Summarization រក្សាចំណុចសំខាន់ៗ៖ ពេលណា និងនៅឯណា។" />
  <ThinkRing f={f} id="h04" x={180} y={1010} />
</>;
const QuizScene2: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('p20')} en="Quick Check 2" kh="រកសេចក្ដីជូនដំណឹងពាក់ព័ន្ធក្នុងថតឯកសារ" color={T.gold} />
  <Quiz f={f} prompt={<span>រកឯកសារពាក់ព័ន្ធ → ការងារមួយណា?</span>} options={OPTS} correct={3} showAt={at('p20') + 20} thinkId="h07" selectId="h08" revealAt={at('h09')}
    why="Knowledge Retrieval រកព័ត៌មានដែលពាក់ព័ន្ធពីឯកសារច្រើន។" />
  <ThinkRing f={f} id="h07" x={180} y={1010} />
</>;
const RecapScene: React.FC<{f: number}> = ({f}) => <>
  <Heading f={f} start={at('h10')} en="Six Things an LLM Can Do" kh="សង្ខេប §1.2" color={T.a2} />
  <Checklist f={f} start={at('h10')} gap={14} top={420} rows={[
    {en: 'Machine Translation', kh: 'ប្ដូរភាសា'}, {en: 'Summarization', kh: 'សង្ខេបចំណុចសំខាន់'}, {en: 'Text Generation', kh: 'រឿង អត្ថបទ កូដ'},
    {en: 'Sentiment Analysis', kh: 'សម្គាល់មតិ'}, {en: 'Chatbots & Assistants', kh: 'ឆ្លើយសំណួរ បន្ថែមលើ Search'}, {en: 'Knowledge Retrieval', kh: 'វេជ្ជសាស្ត្រ ច្បាប់ ឯកសារច្រើន'}]} />
</>;

export const Lesson12ApplicationsOfLLMsComparison: React.FC = () =>
  <K.Shell live={false} topLabel="LESSON 1.2 · APPLICATIONS OF LLMS · COMPARISON EDITION"
    scenes={{title: TitleScene, notice: NoticeScene, generate: GenerateScene, sentiment: SentimentScene, assistant: AssistantScene, retrieval: RetrievalScene, quiz1: QuizScene1, quiz2: QuizScene2, recap: RecapScene}}
    hues={{title: '#1c4a4a', notice: '#4a3216', generate: '#4a2f16', sentiment: '#16443a', assistant: '#1d2f55', retrieval: '#4a3216', quiz1: '#4a4216', quiz2: '#4a4216', recap: '#16443a'}} />;
void cardBox;
