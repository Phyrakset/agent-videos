import manifest from './narration.json';
export const FPS=30;
export const musicOnly=manifest.edition==='music-only';
export type SceneId='intro'|'problem'|'definition'|'skills'|'prepare'|'model'|'roles'|'cases';
let cursor=0;
export const segments=manifest.segments.map(s=>{const start=cursor;const frames=Math.ceil(s.durationSeconds*FPS);cursor+=frames;return {...s,start,frames};});
export const durationInFrames=cursor+Math.ceil(manifest.tailSeconds*FPS);
export const scenes=(['intro','problem','definition','skills','prepare','model','roles','cases'] as SceneId[]).map((id,i)=>{const ss=segments.filter(s=>s.scene===id);const last=ss[ss.length-1];return {id,index:i,start:ss[0].start,frames:last.start+last.frames-ss[0].start+(id==='cases'?Math.ceil(manifest.tailSeconds*FPS):0)};});
export {captionChunks} from '../short02/timeline';
