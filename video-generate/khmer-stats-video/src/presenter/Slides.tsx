import React from 'react';
import {interpolate} from 'remotion';
import {C, FONT, KHMER} from '../theme';

export const ProcessSteps: React.FC<{active:number;compact?:boolean}> = ({active,compact=false}) => <div style={{display:'flex',gap:10,fontFamily:KHMER}}>{['ប្រមូល','វិភាគ','បង្ហាញ'].map((label,i)=><div key={label} style={{flex:1,padding:compact?'10px 5px':'15px 8px',borderRadius:16,border:`2px solid ${i===active?C.teal:'#ffffff20'}`,background:i===active?'#2dd4bf20':'#ffffff05',fontSize:compact?23:28,textAlign:'center',color:i===active?C.text:C.dim}}><span style={{fontFamily:FONT,color:i===active?C.teal:C.dim,fontSize:20}}>{String(i+1).padStart(2,'0')} </span>{label}</div>)}</div>;

/** Fixed illustrative sample; progress updates retain counts that sum exactly. */
export const DataCollectionSlide: React.FC<{frame:number;compact?:boolean}> = ({frame,compact=false}) => {
  const t=interpolate(frame,[0,66],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const n=Math.round(100*t),a=Math.round(40*n/100),b=Math.round(35*n/100),c=n-a-b;
  const tap=Math.max(0,1-Math.abs(frame%30-15)/12);
  return <div style={{height:'100%',boxSizing:'border-box',padding:compact?22:30,borderRadius:28,border:'2px solid #2dd4bf60',background:'#102d50'}}>
    <div style={{fontFamily:KHMER,fontSize:compact?31:35,color:C.teal,fontWeight:700}}>ប្រមូលចម្លើយ</div>
    <div style={{fontSize:compact?20:23,color:C.dim,marginTop:8}}>Illustrative survey · target n = 100</div>
    <div style={{display:'flex',gap:12,marginTop:compact?18:28}}>{[a,b,c].map((value,i)=><div key={i} style={{flex:1,padding:compact?'16px 8px':'24px 8px',borderRadius:18,textAlign:'center',border:`2px solid ${i===Math.floor(frame/30)%3?C.teal:'#ffffff25'}`,background:i===Math.floor(frame/30)%3?'#2dd4bf18':'#ffffff06'}}><div style={{fontSize:compact?23:28,color:[C.teal,C.sky,C.violet][i]}}>{['A','B','C'][i]}</div><div style={{fontSize:compact?36:44,fontWeight:800,marginTop:8}}>{value}</div></div>)}</div>
    <div style={{display:'flex',justifyContent:'space-between',marginTop:22,fontSize:compact?22:25}}><span style={{color:C.dim}}>Responses collected</span><strong style={{color:C.teal}}>{n}/100</strong></div>
    <div style={{height:9,borderRadius:5,background:'#ffffff18',marginTop:12,overflow:'hidden'}}><div style={{height:'100%',width:`${n}%`,background:C.teal}}/></div>
    <div style={{display:'flex',alignItems:'center',gap:12,marginTop:compact?14:25,color:C.dim,fontSize:compact?20:23}}><svg width="36" height="42" viewBox="0 0 36 42" style={{transform:`scale(${1-.12*tap})`}}><path d="M6 3L29 20L18 23L14 35Z" fill={C.teal}/><circle cx="23" cy="28" r={5+tap*8} stroke={C.teal} fill="none" opacity={tap}/></svg><span>{n===100?'100 responses → ready to analyze':'Select → record → organize'}</span></div>
  </div>;
};

export const SampleInsight:React.FC<{frame:number}>=({frame})=><div style={{opacity:interpolate(frame,[12,26],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),padding:18,borderRadius:18,background:'#fbbf2414',border:'1px solid #fbbf2460',marginTop:16}}><div style={{fontSize:21,color:C.amber}}>SAMPLE INSIGHT</div><div style={{fontFamily:KHMER,fontSize:27,marginTop:8}}>ក្រុម A មាន ៤០%</div><div style={{fontSize:22,color:C.dim,marginTop:8}}>40 ÷ 100 = 40%</div></div>;
