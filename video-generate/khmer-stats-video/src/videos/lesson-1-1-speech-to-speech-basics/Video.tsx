import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Theme, makeKit, ramp} from '../comparison-kit/Kit';
import {makeVisuals} from '../visual-kit/Visuals';
import {MusicBed, SfxCue, SfxTrack, speechSpans} from '../../components/SoundDesign';
import timeline from './timeline.json';
import data from './scene-data.json';
export const compositionId = 'Lesson11WhatIsASpeechToSpeechModel';
export const durationInFrames = timeline.durationInFrames;
const theme: Theme = {bg0:'#071f24',bg1:'#123b40',ink:'#f3fffa',dim:'#c5e4df',a1:'#8aecd1',a2:'#ffc778',a3:'#ff9b95',gold:'#ffd36b',coral:'#ff9b95',panel:'#123237',line:'#477b7c',motif:'rings'};
const K=makeKit(timeline as never,theme,'lesson-1-1-speech-to-speech-basics');
const V=makeVisuals(theme);
const {at,Heading,Quiz,ThinkRing,Title}=K;
const pictures:Record<string,[string,string]>={definition:['microphone.jpg','Lucasbosch · CC BY-SA 3.0 · Wikimedia Commons'],output:['speaker.jpg','Jacek Halicki · CC BY-SA 4.0 · Wikimedia Commons'],lfm:['lfm2-card.png','Liquid AI · LFM2-Audio-1.5B model card · Hugging Face']};
const ItemScene=({f,scene}:{f:number;scene:string})=>{
 const item=timeline.items.find(i=>i.scene===scene && f>=i.startFrame && f<i.startFrame+i.durationFrames) ?? timeline.items.find(i=>i.scene===scene)!;
 const row=data.find(x=>x.id===item.id) ?? data.find(x=>x.scene===scene)!;
 const s=item.startFrame;
 if(scene==='title') return <Title f={f} lesson="Lesson 1.1" title="What Is a Speech-to-Speech Model?" sub="សំឡេងចូល → សំឡេងចេញ" edition="AI Voice and Smart Slides" chips={['Cascade','End-to-end','Hybrid']} />;
 return <>
  <Heading f={f} start={s} en={row.heading} kh={scene.startsWith('example')?'ឧទាហរណ៍បង្ហាញ · មិនមែនពីប្រភព':'AI Voice and Smart Slides · 1.1'} />
  {scene==='quiz'?<><Quiz f={f} prompt="Which design loses the speaker's emotion?" options={['A · Cascade','B · End-to-end']} correct={0} showAt={at('l22')} thinkId="h01" selectId="h02" revealAt={at('l23')}/><ThinkRing f={f} id="h01" x={465} y={800}/></>:
   pictures[scene]?<><V.RealImage f={f} start={s+8} src={`images/lesson-1-1-speech-to-speech-basics/${pictures[scene][0]}`} credit={pictures[scene][1]} fit="contain" h={480} zoom={0.01}/><div style={{position:'absolute',top:930,left:80,right:80,fontSize:28,color:theme.a1}}>{row.points[0]}</div></>:
   scene==='bleu' && item.id==='l08'?<V.BarChart f={f} start={s+10} bars={[{label:'End-to-end SLM',value:38},{label:'Cascade (ASR + LLM)',value:32}]} max={40} note="BLEU · CoVoST2 French → English · Wang et al. 2023 (SLM) §7.4"/>:
   ['cascade','e2e'].includes(scene)?<V.FlowSteps f={f} start={s+10} gap={18} vertical={false} steps={row.points.map(en=>({en}))}/>:
   scene==='limits2'?<V.Compare f={f} start={s+10} left="Cascade" right="End-to-end" rows={[['Swap parts easily','One model to train'],['Big text LLM knowledge','Needs lots of audio'],['Latency adds up, error chain','Can be faster, more natural']]}/>:
   <V.FlowSteps f={f} start={s+10} gap={18} steps={row.points.map(en=>({en}))}/>
  }
  {scene==='hybrid' && <V.SourceTag text="Redrawn from Kuroki et al. 2025 (KAME), Fig. 2" style={{position:'absolute',top:900,left:80}}/>}
  {scene==='latency' && <V.SourceTag text="Unmute median 2.1 s (end of question → start of reply) · Kuroki et al. 2025 (KAME), Table 2" style={{position:'absolute',top:830,left:80}}/>}
  {scene==='latency' && <div style={{position:'absolute',left:80,top:760,width:920,height:54,display:'flex',gap:8}}>{['ASR time','LLM time','TTS time'].map((v,i)=><div key={v} style={{width:290,background:[theme.a1,theme.a2,theme.a3][i],color:'#08282b',fontSize:24,textAlign:'center',paddingTop:9,transformOrigin:'left',transform:`scaleX(${ramp(f,s+20+i*30,s+40+i*30)})`}}>{v}</div>)}</div>}
  {['errors','example2'].includes(scene) && <div style={{position:'absolute',top:850,left:90+760*ramp(f,s+20,s+120),background:theme.a3,padding:12,borderRadius:20,fontSize:26,color:'#241515'}}>ASR error →</div>}
  {scene==='moshi' && <div style={{position:'absolute',top:870,left:80,fontSize:23,color:theme.dim}}>Concept redraw · Défossez et al. 2024 (Moshi), abstract and §1</div>}
 </>;
};
const scenes=Object.fromEntries([...new Set(data.map(x=>x.scene))].map(scene=>[scene,({f}:{f:number})=><ItemScene f={f} scene={scene}/>]));
const cues:SfxCue[]=timeline.items.flatMap(i=>i.kind==='hold'?(i.id==='h02'?[{frame:i.startFrame+22,sfx:'click',note:'quiz selection'}]:[0,1,2].map(k=>({frame:i.startFrame+3+k*30,sfx:'tick',note:'think'}))):[{frame:i.startFrame+(pictures[i.scene]?8:10),sfx:i.scene==='answer'?'chime-reveal':pictures[i.scene]?'shutter':'whoosh-short',note:i.scene}]);
export const Lesson11WhatIsASpeechToSpeechModel:React.FC=()=> <AbsoluteFill>
 <K.Shell live topLabel="LESSON 1.1 · SPEECH-TO-SPEECH" scenes={scenes} hues={{}} music={false} captionBudget={46}/>
 <SfxTrack cues={cues}/>
 <MusicBed bed="bed-tech" speech={speechSpans(timeline.items as never)} total={timeline.durationInFrames}/>
</AbsoluteFill>;
