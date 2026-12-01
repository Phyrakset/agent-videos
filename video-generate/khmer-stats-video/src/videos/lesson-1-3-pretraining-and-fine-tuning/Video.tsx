import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {AnimatedPresenter} from '../../presenter/Presenter';
import {Behavior} from '../../presenter/types';
import {FONT, KHMER} from '../../theme';
import {PointerCursor, Ripple} from '../website-development-with-ai-promo-v2/Effects';
import narration from './narration.json';

export const compositionId = 'Lesson13PretrainingAndFineTuning';
export const title = 'How Do We Train an LLM?';
export const fps = 30;
const slug = 'lesson-1-3-pretraining-and-fine-tuning';
type Cue = {start: number; end: number; text: string};
type Segment = {id: string; durationSeconds?: number; cues?: Cue[]};
let cursor = 0;
const segments = (narration.segments as Segment[]).map(segment => {
  const start = cursor;
  cursor += Math.ceil((segment.durationSeconds ?? 1) * fps);
  return {...segment, start, end: cursor, cues: segment.cues ?? []};
});
export const durationInFrames = cursor + Math.round(narration.tailSeconds * fps);

const copper = '#f5aa72';
const mint = '#a0e8c8';
const snow = '#fff2e4';
const dim = '#d0bbab';
const outline = '#a47559';
const headings = [
  'តើគេបង្វឹក LLM ដោយរបៀបណា?', 'ហេតុអ្វីបង្កើត Custom LLM?', 'ប្រើគំរូដែលមានស្រាប់',
  'ពាក្យគោលដៅមកពីណា?', 'លទ្ធផលពី Pretraining', 'បង្វឹកបន្តសម្រាប់ការងារជាក់លាក់',
  'ទិន្នន័យសម្រាប់ Fine-Tuning', 'ជ្រើសទិន្នន័យសម្រាប់ Spam Filter',
];
const subheads = ['PRETRAINING → FINE-TUNING', 'CUSTOM LLM', 'LOCAL DEPLOYMENT', 'PRETRAINING',
  'FOUNDATION MODEL = BASE MODEL', 'FINE-TUNING', 'INSTRUCTION VS. CLASSIFICATION', 'QUICK CHECK'];
const notes = ['', 'ការងារជាក់លាក់', 'ទិន្នន័យអាចនៅលើឧបករណ៍ផ្ទាល់', 'Raw Text មានពាក្យគោលដៅស្រាប់',
  'Base Model ជាចំណុចចាប់ផ្ដើម', 'បន្តពី Base Model', 'ការងារខុសគ្នា ប្រើទិន្នន័យខុសគ្នា', 'សាកជ្រើសមុនពេលបង្ហាញចម្លើយ'];
const fade = (f: number, frames = 20) => interpolate(f, [0, frames], [0, 1], {extrapolateLeft:'clamp', extrapolateRight:'clamp'});
const ease = (t: number) => 1 - (1 - t) ** 3;
const frameBox: React.CSSProperties = {
  position: 'relative', boxSizing: 'border-box', border: '2px solid #a4755977', borderRadius: 22,
  background: 'linear-gradient(150deg,#362c29,#242121)', padding: '23px 26px', minHeight: 180,
};
const row: React.CSSProperties = {display: 'flex', alignItems: 'center', gap: 12};
const pill = (active: boolean): React.CSSProperties => ({
  color: active ? mint : dim, fontFamily: FONT, fontSize: 26, fontWeight: 800, textAlign: 'center',
  border: `1px solid ${active ? mint : outline}`, background: active ? '#294139' : '#302524',
  padding: '10px 12px', borderRadius: 12, flex: 1,
});
const Block: React.FC<{children: React.ReactNode; accent?: boolean}> = ({children, accent = true}) =>
  <div style={pill(accent)}>{children}</div>;

const Track: React.FC<{branch: boolean; frame: number}> = ({branch, frame}) => {
  const t = ease(fade(frame, 29));
  return <div style={{...frameBox, minHeight: 235, overflow: 'hidden'}}>
    <svg viewBox="0 0 850 210" width="100%" height="200" aria-hidden="true" style={{position:'absolute',left:0,top:18}}>
      <path d="M18 105 H360 C440 105 454 48 548 48 H825 M360 105 C440 105 454 155 548 155 H825"
        fill="none" stroke="#795744" strokeWidth="3" />
      <path d="M18 105 H360 C440 105 454 48 548 48 H825 M360 105 C440 105 454 155 548 155 H825"
        fill="none" stroke={copper} strokeWidth="3" pathLength={1} strokeDasharray={1} strokeDashoffset={1-t} />
      {branch && [48,155].map((y,i)=><rect key={y} x={396+186*ease(fade(frame-i*7,37))}
        y={101+(y-105)*ease(fade(frame-i*7,31))} width="37" height="10" rx="4" fill={i ? mint : copper}
        opacity={fade(frame-i*7,8)*(1-fade(frame-38-i*7,10))} />)}
    </svg>
    <div style={{...pill(true), position:'absolute', top:83, left:40+(1-t)*-26, width:232, opacity:.32+.68*t}}>Base Model</div>
    <div style={{...pill(branch), position:'absolute', top:36, right:30, width:240, opacity:.35+.65*t}}>Translator</div>
    <div style={{...pill(branch), position:'absolute', top:137, right:30, width:240, opacity:.35+.65*t}}>Spam Filter</div>
  </div>;
};

const Orbit: React.FC<{beat: number; phase: number}> = ({beat, phase}) => {
  const t = beat === 2 ? ease(fade(phase, 35)) : 0;
  return <div style={{...frameBox, height:250, overflow:'hidden'}}>
    <svg viewBox="0 0 840 250" width="100%" height="250" style={{position:'absolute',inset:0}}>
      <ellipse cx="420" cy="125" rx="292" ry="85" fill="none" stroke={outline} strokeWidth="2" strokeDasharray="7 10" />
    </svg>
    <div style={{...pill(true), position:'absolute', top:94, left:319, width:194}}>Custom LLM</div>
    {['BloombergGPT · Finance', 'Medical Question Answering'].map((item,i) => {
      const angle = (i ? 1 : -1) * (0.24 + 1.05*(1-t)) + (i ? 0 : Math.PI);
      return <div key={item} style={{...pill(false), position:'absolute', top:125+76*Math.sin(angle)-26,
        left:420+280*Math.cos(angle)-126, width:228, fontSize:22, opacity:beat < 2 ? 0 : .3+.7*t,
      }}>{item}</div>;
    })}
    {beat < 2 && <div style={{position:'absolute',left:30,bottom:15,color:copper,fontSize:25,fontWeight:700}}>
      {beat === 0 ? 'ស្វែងយល់ពីរបៀបដំណើរការ និងដែនកំណត់' : 'កែសម្រួលសម្រាប់ការងារជាក់លាក់'}
    </div>}
  </div>;
};

const RawText: React.FC<{beat: number; phase: number}> = ({beat,phase}) => {
  const travel = beat === 2 ? ease(fade(phase-6,30)) : beat > 2 ? 1 : 0;
  return <div style={{...frameBox, height:287}}>
    <div style={{color:copper,fontFamily:FONT,fontSize:23,fontWeight:800}}>RAW TEXT</div>
    <div style={{...row, marginTop:12, height:60, fontFamily:FONT, fontSize:37, fontWeight:800}}>
      <span>The sky is</span><span style={{color:mint,opacity:1-.72*travel}}>blue</span>
    </div>
    <div style={{...row, marginTop:20, borderTop:'1px solid #a4755988', paddingTop:21, opacity:beat > 0 ? 1 : .3}}>
      <Block accent={false}>Input · The sky is</Block><Block>Target · {travel >= .96 ? 'blue' : '_____'}</Block>
    </div>
    {beat === 2 && travel > 0 && travel < .96 && <span style={{
      ...pill(true), position:'absolute', left:225+travel*424, top:78+travel*99, padding:'4px 16px',
    }}>blue</span>}
    <div style={{color:dim,fontSize:23,marginTop:13}}>ឧទាហរណ៍បង្ហាញ · {beat > 2 ? 'យកចម្លើយពី Raw Text ផ្ទាល់' : 'Next-Word Prediction'}</div>
  </div>;
};

const Panel: React.FC<{scene:number;beat:number;phase:number;local:number;tail:number}> =
  ({scene,beat,phase,local,tail}) => {
    const t = ease(fade(phase));
    if (scene === 0) return <Track branch={beat > 0} frame={local} />;
    if (scene === 1) return <Orbit beat={beat} phase={phase} />;
    if (scene === 2) return <div style={{...frameBox,height:260}}>
      <div style={{...row,height:180}}>
        <div style={{...pill(false),maxWidth:270,transform:`translateX(${beat > 0 ? (beat === 1 ? t : 1)*28 : 0}px)`,opacity:beat > 0 ? .54 : 1}}>Open-Source LLM</div>
        <div style={{color:copper,fontSize:37}}>→</div>
        <div style={{flex:1}}>
          <div style={{border:`4px solid ${copper}`,borderRadius:16,padding:'17px 20px',background:'#211f1e'}}>
            <div style={{fontFamily:FONT,fontSize:22,color:copper,fontWeight:800}}>LOCAL DEVICE</div>
            <div style={{...pill(true),marginTop:12,opacity:beat === 1 ? t : beat > 1 ? 1 : .3}}>
              {beat < 2 ? 'Local Deployment' : beat === 2 ? 'Update Control' : 'Data Privacy · Network Delay'}
            </div>
          </div>
          <div style={{height:13,background:outline,margin:'2px -13px 0',borderRadius:'2px 2px 19px 19px'}} />
        </div>
      </div>
      <div style={{fontSize:23,color:dim}}>បើគំរូអាចដំណើរការលើឧបករណ៍ផ្ទាល់</div>
    </div>;
    if (scene === 3) return <RawText beat={beat} phase={phase} />;
    if (scene === 4) return <div style={{...frameBox,transform:`scale(${.91+.09*ease(fade(local,28))})`,opacity:.45+.55*ease(fade(local,28))}}>
      <div style={row}><Block>Foundation Model</Block><span style={{color:copper,fontSize:35}}>=</span><Block>Base Model</Block></div>
      <div style={{...row,marginTop:20}}>
        <div style={{...pill(beat === 1),opacity:beat >= 1 ? 1 : .35}}>GPT-3 · Text Completion</div>
        <div style={{...pill(beat > 1),opacity:beat >= 2 ? 1 : .35}}>Few-Shot Learning</div>
      </div>
      <div style={{color:dim,fontSize:23,marginTop:12,opacity:beat > 1 ? 1 : 0}}>ឧទាហរណ៍មួយចំនួនក្នុងអត្ថបទបញ្ចូល</div>
    </div>;
    if (scene === 5) return beat < 2 ? <div style={frameBox}>
      <div style={row}><Block>Base Model</Block><span style={{color:copper,fontSize:32}}>+</span><Block accent={beat > 0}>Labeled Dataset</Block></div>
      <div style={{...pill(beat > 0),marginTop:20,opacity:beat > 0 ? .35+.65*t : .35}}>↓ Fine-Tuned Model</div>
    </div> : <Track branch frame={phase} />;
    if (scene === 6) {
      const instruction = beat < 2;
      const matched = beat === 1 || beat === 3;
      const entry = matched ? t : 0;
      return <div style={frameBox}>
        <div style={{fontFamily:FONT,fontSize:27,color:copper,fontWeight:800,marginBottom:17}}>
          {instruction ? 'Instruction Fine-Tuning' : 'Classification Fine-Tuning'}
        </div>
        <div style={row}>
          <div style={{...pill(false),fontFamily:KHMER,lineHeight:1.55}}>{instruction ? 'Translate “Good morning” into Khmer' : 'អ៊ីមែល'}</div>
          <span style={{color:copper,fontSize:32}}>→</span>
          <div style={{...pill(matched),fontFamily:KHMER,lineHeight:1.55,transform:`scale(${1+.09*Math.sin(entry*Math.PI)})`}}>
            {instruction ? matched ? '✓ អរុណសួស្ដី' : 'Expected Answer' : matched ? '✓ Spam / Not Spam' : 'Class Label'}
          </div>
        </div>
        <div style={{fontSize:23,color:dim,marginTop:17}}>ឧទាហរណ៍បង្ហាញ</div>
      </div>;
    }
    const selected = tail >= 42;
    return <div style={frameBox}>
      <div style={{fontFamily:FONT,fontSize:27,color:copper,fontWeight:800,marginBottom:16}}>Spam Filter</div>
      <div style={{...row,position:'relative'}}>
        <div style={{...pill(false),opacity:selected ? .45 : beat > 0 ? 1 : .5}}>Instruction + Answer</div>
        <div style={{...pill(selected),opacity:beat > 1 ? 1 : .5}}>{selected ? '✓ ' : ''}Email + Class Label</div>
        <PointerCursor frame={tail} start={24} end={42} pressAt={42} from={[438,90]} to={[620,31]} />
        <Ripple frame={tail} start={42} x={620} y={31} />
      </div>
      <div style={{color:mint,fontSize:25,marginTop:14,opacity:fade(tail-42)}}>✓ Classification Fine-Tuning</div>
    </div>;
  };

export const Lesson13PretrainingAndFineTuning: React.FC = () => {
  const frame=useCurrentFrame();
  const scene=segments.findIndex((segment,index)=>frame<segment.end || index===segments.length-1);
  const segment=segments[scene];
  const local=frame-segment.start;
  const seconds=local/fps;
  const beat=Math.max(0,segment.cues.findIndex((_,index)=>seconds<(segment.cues[index+1]?.start??Infinity)));
  const cue=segment.cues[beat];
  const phase=local-(cue?.start??0)*fps;
  const caption=cue&&seconds>=cue.start&&seconds<cue.end ? cue.text : '';
  const opening=scene===0;
  const pointLeft=scene===3 || (scene===6 && beat<2);
  const poses:Behavior[]=['asking_question','explaining','pointing_right','pointing_left','thinking','explaining',pointLeft?'pointing_left':'pointing_right','call_to_action'];
  const entry=ease(fade(local,22));
  const transition = scene === 4 ? ease(fade(frame - segment.end + 15,15)) : scene === 5 ? 1-entry : 0;
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 81% 31%,#573b2e 0%,#302623 40%,#1d1d1b 78%)',color:snow,fontFamily:KHMER}}>
    <AbsoluteFill style={{backgroundImage:'linear-gradient(#d3996320 1px,transparent 1px),linear-gradient(90deg,#d3996320 1px,transparent 1px)',backgroundSize:'80px 80px'}} />
    <div style={{position:'absolute',top:166,left:76,right:116,display:'flex',alignItems:'center',justifyContent:'space-between',fontFamily:FONT}}>
      <span style={{background:copper,color:'#291b16',borderRadius:8,padding:'7px 14px',fontSize:23,fontWeight:800}}>Lesson 1.3</span>
      <span style={{color:dim,fontSize:21,letterSpacing:2,fontWeight:800}}>TRAINING LINE</span>
    </div>
    <div style={{position:'absolute',top:242,left:76,right:116,opacity:.35+.65*entry,transform:`translateX(${(1-entry)*25}px)`}}>
      {opening && <div style={{fontFamily:FONT,fontWeight:800,fontSize:47,color:copper,letterSpacing:-1.3}}>{title}</div>}
      <div style={{fontSize:opening?52:49,fontWeight:800,lineHeight:1.48}}>{headings[scene]}</div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',fontFamily:FONT,color:copper,fontSize:23,fontWeight:800,marginTop:8}}>
        <span>{subheads[scene]}</span><span style={{fontFamily:KHMER,fontSize:22,color:dim}}>ឧទាហរណ៍បង្ហាញ</span>
      </div>
    </div>
    <div style={{position:'absolute',top:opening?478:426,left:76,right:116,opacity:1-.7*transition}}>
      <Panel scene={scene} beat={beat} phase={phase} local={local} tail={frame-segment.end} />
    </div>
    {transition > 0 && <div style={{...pill(true),position:'absolute',top:495,left:338,width:350,
      opacity:transition,transform:`scale(${.8+.32*transition})`}}>Base Model</div>}
    <div style={{position:'absolute',top:opening?760:875,left:opening?276:pointLeft?550:86,width:opening?494:406,height:opening?494:406}}>
      <AnimatedPresenter poseSheet={`presenter/${slug}/presenter-poses-v2.png`} identity="images/my-profile.jpg" event={{
        id:segment.id,behavior:poses[scene],expression:opening?'curious':scene===4?'thoughtful':scene===7?'happy':'confident',
        headMotion:'subtle',layout:pointLeft?'split_right':'split_left',startFrame:segment.start,endFrame:segment.end,
      }}/>
    </div>
    {!opening && <div style={{position:'absolute',top:1000,left:pointLeft?86:520,width:pointLeft?447:436,borderLeft:`5px solid ${copper}`,
      paddingLeft:15,fontSize:33,fontWeight:800,lineHeight:1.55,color:mint}}>{notes[scene]}</div>}
    {caption && <div style={{position:'absolute',top:1333,left:76,right:116,background:'#1b1b19',color:snow,border:'1px solid #9a705a88',
      borderRadius:16,padding:'17px 25px',fontSize:35,lineHeight:1.6,textAlign:'center'}}>{caption}</div>}
    <div style={{position:'absolute',top:1595,left:76,right:116,display:'flex',gap:8}}>
      {segments.map((s,i)=><div key={s.id} style={{height:5,flex:1,background:'#b3846960'}}><div style={{height:5,background:copper,
        width:`${100*Math.max(0,Math.min(1,(frame-s.start)/(s.end-s.start)))}%`}} /></div>)}
    </div>
    <Audio src={staticFile(`audio/${slug}/narration.wav`)} />
    <Audio loop src={staticFile('audio/music-bed.mp3')} volume={.07*Math.min(fade(frame,30),fade(durationInFrames-frame,45))} />
  </AbsoluteFill>;
};
