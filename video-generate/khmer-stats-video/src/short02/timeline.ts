import manifest from './narration.json';
export type SceneId = 'everywhere'|'definition'|'descriptive'|'inferential'|'survey'|'cta';
export const FPS=30;
export const musicOnly=manifest.edition==='music-only';
let cursor=0;
export const segments=manifest.segments.map(s=>{const start=cursor;const frames=Math.ceil(s.durationSeconds*FPS);cursor+=frames;return {...s,start,frames};});
export const durationInFrames=cursor+Math.ceil(manifest.tailSeconds*FPS);
export const ready=segments.every(s=>s.audio && s.pronunciationApproved && s.cues.length);
export const scenes: {id:SceneId;start:number;frames:number}[]= ['everywhere','definition','descriptive','inferential','survey','cta'].map(id=>{const ss=segments.filter(s=>s.scene===id);const start=ss[0].start;const last=ss[ss.length-1];return {id:id as SceneId,start,frames:last.start+last.frames-start+(id==='cta'?Math.ceil(manifest.tailSeconds*FPS):0)};});
export const values=[2,3,3,4,8];
export const mean=values.reduce((a,b)=>a+b,0)/values.length;
export const median=values[2];
export const sampleSD=Math.sqrt(values.reduce((s,v)=>s+(v-mean)**2,0)/(values.length-1));
export const survey=[{label:'General',count:45,color:'#2dd4bf'},{label:'Sports',count:30,color:'#60a5fa'},{label:'Business',count:25,color:'#fbbf24'}];
// Wilson score interval, two-sided 95%, for the illustrative General proportion.
const z=1.959963984540054,n=100,p=.45,d=1+z*z/n;
const center=(p+z*z/(2*n))/d, half=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/d;
export const interval=[center-half,center+half];
export const captionChunks=(text:string)=>{const chunks:string[]=[];let line='';for(const word of text.split(' ')){if(line.length+word.length>66&&line){chunks.push(line);line='';}line+=(line?' ':'')+word;}if(line)chunks.push(line);return chunks;};
