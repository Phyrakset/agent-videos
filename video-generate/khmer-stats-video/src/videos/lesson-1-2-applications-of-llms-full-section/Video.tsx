import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior} from '../../presenter/types';
import {FONT, KHMER} from '../../theme';
import {PointerCursor, Ripple} from '../website-development-with-ai-promo-v2/Effects';
import narration from './narration.json';

export const compositionId = 'Lesson12ApplicationsOfLLMsFullSection';
export const title = 'What Can You Use an LLM For?';
export const fps = 30;
const slug = 'lesson-1-2-applications-of-llms-full-section';
type Cue = {start: number; end: number; text: string};
type Segment = {id: string; durationSeconds?: number; cues?: Cue[]};
let cursor = 0;
const segments = (narration.segments as Segment[]).map(segment => {
  const start = cursor;
  cursor += Math.ceil((segment.durationSeconds ?? 1) * fps);
  return {...segment, start, end: cursor, cues: segment.cues ?? []};
});
export const durationInFrames = cursor + Math.round(narration.tailSeconds * fps);

const ink = '#242e2a';
const green = '#28584c';
const clay = '#a2402c';
const paper = '#fffdf4';
const line = '#bcaa88';
const topics = ['Applications of LLMs', 'Machine Translation', 'Text Generation', 'Sentiment Analysis', 'Chatbot', 'Knowledge Retrieval', 'Quick Check'];
const headings = ['តើ LLM អាចជួយធ្វើអ្វីខ្លះ?', 'អានសេចក្ដីជូនដំណឹង', 'ព្រាងសារអញ្ជើញថ្មី', 'សម្គាល់មតិក្នុងសារ', 'សួរអំពីកន្លែងជួបជុំ', 'រកឯកសារដែលពាក់ព័ន្ធ', 'សាកឆ្លើយមើល'];
const notes = ['', 'ពេលណា? នៅឯណា?', 'ពីសេចក្ដីជូនដំណឹង ទៅសារអញ្ជើញ', 'ចាប់អារម្មណ៍លើពាក្យ «ចូលចិត្ត»', 'ចម្លើយយោងតាមសេចក្ដីជូនដំណឹង', 'ស្វែងរកឯកសារមុននឹងយកព័ត៌មាន', 'ប្រៀបធៀបការងារទាំងពីរ'];
const fade = (frame: number, frames = 18) => interpolate(frame, [0, frames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const rise = (frame: number, frames = 18) => 1 - (1 - fade(frame, frames)) ** 3;
const documentStyle: React.CSSProperties = {
  background: paper, border: `2px solid ${line}`, borderRadius: 14, color: ink, padding: '20px 26px',
  boxShadow: '5px 8px 0 #a57f4440', boxSizing: 'border-box',
};
const tagStyle: React.CSSProperties = {
  display: 'inline-block', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: green,
  background: '#e0ecd9', border: '1px solid #89aa97', borderRadius: 14, padding: '5px 11px',
};
const Notice: React.FC<{language: 'en' | 'km'; highlight?: boolean}> = ({language, highlight}) =>
  <div style={documentStyle}>
    <div style={{fontFamily: FONT, color: clay, fontSize: 21, letterSpacing: 1.6, fontWeight: 800}}>READING CLUB · {language === 'en' ? 'ENGLISH' : 'KHMER'}</div>
    <div style={{fontFamily: language === 'en' ? FONT : KHMER, fontSize: language === 'en' ? 34 : 36, fontWeight: 800, lineHeight: 1.55, marginTop: 10}}>
      {language === 'en' ? 'The reading club meets on Friday in the library.' :
        <>ក្លឹបអានសៀវភៅជួបគ្នា<span style={{background: highlight ? '#f8d982' : 'transparent'}}>នៅបណ្ណាល័យ</span>ថ្ងៃសុក្រ។</>}
    </div>
  </div>;

const DeskStack: React.FC<{frame: number}> = ({frame}) => <div style={{position: 'relative', height: 280}}>
  {['សេចក្ដីជូនដំណឹង', 'សារអញ្ជើញ', 'ឯកសារ'].map((label, i) => {
    const t = rise(frame - i * 7, 25);
    return <div key={label} style={{
      ...documentStyle, position: 'absolute', width: 380, left: 18 + i * 225, top: 28 + i * 56,
      background: [paper, '#fae1d1', '#e1eddd'][i], opacity: t,
      transform: `translateY(${(1 - t) * 110}px) rotate(${[-7, 2, 8][i]}deg)`,
    }}>
      <div style={{fontFamily: FONT, color: clay, fontSize: 22, fontWeight: 800}}>{['NOTICE', 'INVITATION', 'FOLDER'][i]}</div>
      <div style={{fontSize: 32, fontWeight: 800, lineHeight: 1.65}}>{label}</div>
      <div style={{height: 5, width: '74%', marginTop: 13, background: '#c5b894'}} />
    </div>;
  })}
</div>;

const Phone: React.FC<{beat: number; phase: number; local: number; exchangeStart: number}> = ({beat, phase, local, exchangeStart}) => {
  const exchange = local - exchangeStart;
  const sent = beat > 1 || (beat === 1 && exchange >= 34);
  const replied = beat >= 2;
  const replyEntry = beat === 2 ? rise(phase, 17) : 1;
  return <div style={{display: 'flex', gap: 22, alignItems: 'center'}}>
    <div style={{position: 'relative', width: 470, flexShrink: 0, boxSizing: 'border-box', padding: '15px 18px 17px',
      borderRadius: 40, border: '8px solid #213d34', background: '#e4ece0', color: ink, boxShadow: '6px 8px 0 #58716460'}}>
      <div style={{width: 83, height: 8, margin: '0 auto 13px', borderRadius: 12, background: '#28463b'}} />
      <div style={{fontSize: 24, fontFamily: FONT, fontWeight: 800, color: green}}>Chatbot · Virtual Assistant</div>
      <div style={{marginTop: 12, padding: '8px 13px', borderRadius: 14, fontSize: 30, fontWeight: 700, background: sent ? '#cae2d1' : paper}}>
        {beat === 0 ? 'សរសេរសំណួរ…' : 'ក្លឹបជួបគ្នានៅឯណា?'}
      </div>
      <div style={{marginTop: 10, padding: '8px 13px', borderRadius: 14, fontSize: 31, fontWeight: 700, color: replied ? paper : green,
        background: replied ? green : '#d5e4d5', minHeight: 49,
        transform: `translateY(${(1 - replyEntry) * 10}px)`, opacity: .35 + .65 * replyEntry}}>
        {replied ? 'នៅបណ្ណាល័យ' : sent ? '…' : 'Send ↗'}
      </div>
      <PointerCursor frame={exchange} start={17} end={34} pressAt={34} from={[320,216]} to={[64,170]} />
      <Ripple frame={exchange} start={34} x={64} y={170} />
    </div>
    <div style={{flex: 1, transform: `translateY(${replied ? (1 - replyEntry) * 18 : 18}px)`, opacity: replied ? .42 + .58 * replyEntry : .42}}>
      <Notice language="km" highlight={replied} />
      <div style={{fontFamily: FONT, fontWeight: 800, marginTop: 14, fontSize: 23, color: green}}>{beat === 3 ? 'SEARCH + CONVERSATION' : 'SOURCE NOTICE'}</div>
    </div>
  </div>;
};

const Applications: React.FC<{scene: number; beat: number; phase: number; local: number; tail: number; exchangeStart: number}> =
  ({scene, beat, phase, local, tail, exchangeStart}) => {
    if (scene === 0) return <DeskStack frame={local} />;
    if (scene === 1) {
      const t = rise(local, 28);
      return <div style={{clipPath: `inset(0 ${(1 - t) * 48}% 0 0 round 18px)`, transform: `scale(${.91 + .09 * t})`, transformOrigin: 'left top'}}>
        <div style={{opacity: .4 + .6 * rise(phase)}}>
          {beat < 2 ? <Notice language={beat === 0 ? 'en' : 'km'} /> : <div style={documentStyle}>
            <div style={tagStyle}>Summarization</div>
            <div style={{display: 'flex', gap: 18, marginTop: 16}}>
              {['ថ្ងៃសុក្រ', 'បណ្ណាល័យ'].map((item, i) => <div key={item} style={{
                flex: 1, fontSize: 39, fontWeight: 800, borderRadius: 15, padding: 13, background: '#f9e2a4',
                opacity: rise(phase - 4 * i),
              }}>{item}</div>)}
            </div>
          </div>}
        </div>
      </div>;
    }
    if (scene === 2) {
      const t = rise(local, 26);
      return <div style={{position: 'relative', padding: '20px 34px 0 38px'}}>
        <div style={{...documentStyle, position: 'absolute', left: 28, right: 42, top: 16, height: 130, transform: 'rotate(-5deg)', background: '#dce9db'}} />
        <div style={{...documentStyle, position: 'relative', transform: `translateY(${(1 - t) * 90}px) rotate(-2deg)`, opacity: t}}>
          <div style={tagStyle}>Text Generation</div>
          <div style={{fontSize: 39, lineHeight: 1.6, fontWeight: 800, marginTop: 10}}>មកចូលរួមក្លឹបអានសៀវភៅជាមួយយើង!</div>
        </div>
        {beat === 2 && <div style={{display: 'flex', gap: 13, marginTop: 24}}>
          {['✎  Fiction','▤  Articles','‹/›  Code'].map((item, i) => <span key={item} style={{...tagStyle, opacity: rise(phase - i * 6)}}>{item}</span>)}
        </div>}
      </div>;
    }
    if (scene === 3) {
      const stamp = beat > 0 ? rise(phase - 26, 14) : 0;
      return <div style={{...documentStyle, minHeight: 220, position: 'relative'}}>
        <div style={{...tagStyle, color: clay}}>Sentiment Analysis</div>
        <div style={{fontSize: 39, lineHeight: 1.6, fontWeight: 800, marginTop: 16}}>«ខ្ញុំពិតជា<span style={{background: beat > 0 ? '#f8d982' : 'transparent'}}>ចូលចិត្ត</span>ក្លឹបអានសៀវភៅនេះ»</div>
        <div style={{position: 'relative', margin: '12px 12px 4px auto', width: 'fit-content', fontFamily: FONT, fontSize: 29, fontWeight: 800, color: green,
          padding: '4px 14px', border: `3px solid ${green}`, borderRadius: 9, opacity: stamp, transform: `rotate(-7deg) scale(${1 + .36 * (1 - stamp)})`}}>✓ Positive</div>
      </div>;
    }
    if (scene === 4) return <Phone beat={beat} phase={phase} local={local} exchangeStart={exchangeStart} />;
    if (scene === 5) {
      const result = beat === 3 ? rise(phase - 15, 28) : 0;
      return <div style={{...documentStyle, background: '#ead4aa'}}>
        <div style={tagStyle}>Knowledge Retrieval</div>
        <div style={{marginTop: 14, display: 'flex', gap: 12, alignItems: 'stretch'}}>
          <div style={{display: 'grid', gap: 10, flex: 1}}>
            {['សេចក្ដីជូនដំណឹងសាលា','ក្លឹបអានសៀវភៅ','សកម្មភាពកីឡា'].map((name, i) => <div key={name} style={{
              fontSize: 26, fontWeight: 700, padding: '8px 13px', borderRadius: 9, color: i === 1 && result > .25 ? green : ink,
              background: i === 1 && result > .25 ? '#cbe6cd' : paper, opacity: i === 1 ? 1 : 1 - .57 * result,
            }}>{i === 1 && result > .25 ? '✓ ' : '▤ '}{name}</div>)}
          </div>
          {beat >= 2 && <div style={{flex: 1, opacity: beat === 3 ? result : rise(phase), transform: `translateX(${beat === 3 ? (1 - result) * 26 : 0}px)`,
            clipPath: beat === 3 ? `inset(0 ${(1 - result) * 55}% 0 0 round 12px)` : undefined}}>
            {beat === 3 ? <Notice language="km" highlight /> :
              <div style={{...documentStyle, fontSize: 29, fontWeight: 800, lineHeight: 1.55}}>ឯកសារវេជ្ជសាស្ត្រ<br/>ឯកសារច្បាប់</div>}
          </div>}
        </div>
      </div>;
    }
    return <div style={{...documentStyle, background: '#f9f0d9'}}>
      {['សេចក្ដីជូនដំណឹងមួយ', 'ថតឯកសារ'].map((prompt, i) => {
        const shown = rise(tail - 17 - i * 29);
        return <div key={prompt} style={{display: 'flex', gap: 10, justifyContent: 'space-between', alignItems: 'center',
          padding: '12px 0', borderBottom: `1px solid ${line}`, opacity: beat >= i + 1 ? 1 : .42}}>
          <span style={{fontSize: 31, fontWeight: 800}}>{prompt}</span>
          <span style={{...tagStyle, transform: `translateY(${(1 - shown) * 12}px)`}}>
            {shown > 0 ? ['✓ Summarization', '✓ Knowledge Retrieval'][i] : '…'}
          </span>
        </div>;
      })}
    </div>;
  };

export const Lesson12ApplicationsOfLLMsFullSection: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = segments.findIndex((segment, index) => frame < segment.end || index === segments.length - 1);
  const segment = segments[scene];
  const local = frame - segment.start;
  const seconds = local / fps;
  const beat = Math.max(0, segment.cues.findIndex((_, index) => seconds < (segment.cues[index + 1]?.start ?? Infinity)));
  const cue = segment.cues[beat];
  const phase = local - (cue?.start ?? 0) * fps;
  const caption = cue && seconds >= cue.start && seconds < cue.end ? cue.text : '';
  const opening = scene === 0;
  const point = [1,4,5].includes(scene);
  const behaviors: Behavior[] = ['asking_question','pointing_left','explaining','thinking','pointing_left','pointing_left','call_to_action'];
  const behavior = behaviors[scene];
  return <AbsoluteFill style={{background: 'linear-gradient(150deg,#f5e6c9 0%,#e9dbb9 65%,#dfd1af)', color: ink, fontFamily: KHMER}}>
    <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg,transparent 0 45px,#6c553512 46px 47px)'}} />
    <div style={{position: 'absolute', top: 165, left: 75, right: 113, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: FONT}}>
      <span style={{fontSize: 26, fontWeight: 800, color: paper, background: clay, padding: '6px 14px', borderRadius: 9}}>Lesson 1.2</span>
      <span style={{fontSize: 22, fontWeight: 800, color: green, letterSpacing: 2}}>FIELD NOTES / {String(scene + 1).padStart(2, '0')}</span>
    </div>
    <div style={{position: 'absolute', top: 233, left: 75, right: 113, opacity: .45 + .55 * rise(local)}}>
      <div style={{fontSize: opening ? 60 : 53, fontWeight: 800, lineHeight: 1.5}}>{headings[scene]}</div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 15}}>
        <div style={{fontFamily: FONT, fontSize: 31, fontWeight: 800, color: green}}>
          {opening ? title : scene === 1 && beat === 2 ? 'Summarization' : topics[scene]}
        </div>
        <div style={{fontSize: 24, fontWeight: 700, color: clay}}>ឧទាហរណ៍បង្ហាញ</div>
      </div>
    </div>
    <div style={{position: 'absolute', top: 424, left: 75, right: 113}}>
      <Applications scene={scene} beat={beat} phase={phase} local={local} tail={frame - segment.end} exchangeStart={(segment.cues[1]?.start ?? 999) * fps} />
    </div>
    <div style={{position: 'absolute', top: opening ? 756 : 875, left: opening ? 272 : point ? 563 : 95, width: opening ? 492 : 395, height: opening ? 492 : 395}}>
      <AnimatedPresenter poseSheet={`presenter/${slug}/presenter-poses-v2.png`} identity="images/my-profile.jpg" event={{
        id: segment.id, behavior, expression: opening ? 'curious' : scene === 3 ? 'thoughtful' : scene === 6 ? 'happy' : 'confident',
        headMotion: 'subtle', layout: point ? 'split_right' : 'split_left', startFrame: segment.start, endFrame: segment.end,
      }} />
    </div>
    {!opening && <div style={{position: 'absolute', top: 1000, left: point ? 87 : 515, width: point ? 460 : 445,
      borderLeft: `6px solid ${clay}`, paddingLeft: 18, color: green, fontSize: 33, fontWeight: 800, lineHeight: 1.6}}>{notes[scene]}</div>}
    {caption && <div style={{position: 'absolute', top: 1329, left: 75, right: 113, background: '#243c35', color: '#fffdf3', borderRadius: 17,
      padding: '18px 25px', fontSize: 35, lineHeight: 1.65, textAlign: 'center'}}>{caption}</div>}
    <div style={{position: 'absolute', top: 1595, left: 75, right: 113, height: 4, background: '#6e745251'}}>
      <div style={{height: 4, background: clay, width: `${(frame + 1) / durationInFrames * 100}%`}} />
    </div>
    <Audio src={staticFile(`audio/${slug}/narration.wav`)} />
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07 * Math.min(fade(frame, 30), fade(durationInFrames - frame, 45))} />
  </AbsoluteFill>;
};
