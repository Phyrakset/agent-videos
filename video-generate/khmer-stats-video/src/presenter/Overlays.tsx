import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {C} from '../theme';

const enter = (frame: number) => interpolate(frame, [0, 12], [0, 1], {extrapolateLeft:'clamp', extrapolateRight:'clamp'});
export const FloatingQuestionMark: React.FC<{frame:number}> = ({frame}) => {
  const {fps}=useVideoConfig();
  return <div style={{fontSize:150,fontWeight:800,color:C.amber,transform:`translateY(${Math.sin(frame/18)*7}px) scale(${spring({frame:Math.max(0,frame),fps,config:{damping:14}})})`,textShadow:'0 8px 30px #0008'}}>?</div>;
};
export const AnimatedLightbulb: React.FC<{frame:number}> = ({frame}) => <svg width="124" height="150" viewBox="0 0 124 150" style={{opacity:enter(frame),transform:`scale(${.85+.15*enter(frame)})`}}>
  <circle cx="62" cy="58" r="50" fill="#fbbf2414"/>
  <path d="M42 84 C40 72 29 69 29 51 A33 33 0 0 1 95 51 C95 69 84 72 82 84 L80 102 H44Z" fill="#fbbf242b" stroke={C.amber} strokeWidth="5"/>
  <path d="M47 114H77 M51 125H73 M62 100V69 L48 56 M62 69L76 56" stroke={C.amber} strokeWidth="5" strokeLinecap="round" fill="none"/>
  {[0,1,2,3,4].map(i=><path key={i} d="M62 6V-4" transform={`rotate(${i*65-130} 62 58)`} stroke={C.amber} strokeWidth="4"/>)}
</svg>;
export const BrainstormingOverlay: React.FC<{frame:number}> = ({frame}) => <svg width="150" height="100" viewBox="0 0 150 100" style={{opacity:enter(frame)}}><path d="M25 70L70 30L125 65M70 30L75 85" stroke={C.violet} strokeWidth="3"/>{[[25,70],[70,30],[125,65],[75,85]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={9+i%2*3} fill={C.violet}/>)}</svg>;
/** Direction is screen-relative, never mirrored; this is an SVG cue, not a hand. */
export const PointingTarget: React.FC<{frame:number;direction:'left'|'right'}> = ({frame,direction}) => <svg width="220" height="90" viewBox="0 0 220 90" style={{opacity:enter(frame),transform:direction==='left'?'scaleX(-1)':undefined}}><path d="M15 45H174 M153 22L180 45L153 68" fill="none" stroke={C.teal} strokeWidth="7" strokeLinecap="round" strokeDasharray="220" strokeDashoffset={220*(1-enter(frame))}/><circle cx="190" cy="45" r={18+Math.sin(frame/7)*3} stroke={C.teal} strokeWidth="3" fill="#2dd4bf15"/></svg>;
