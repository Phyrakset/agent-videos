// Hypothesis Testing & P-Values — Khmer presenter lesson (2 posting parts).
// Timing comes from measured narration (narration.json cues after `video-narration.py generate`).
// Before narration exists, phrase timing is ESTIMATED from text length for draft previews only.
import narration from './narration.json';
import plan from './phrases.json';
import {PresenterEvent} from '../../presenter/types';

export const ID = 'hypothesis-testing-p-values';
export const FPS = 30;
export const TITLE = 'Hypothesis Testing និង P-Value';
export const TITLE_EN = 'Hypothesis Testing & P-Values';

type Cue = {start: number; end: number; text: string};
type Seg = {id: string; text: string; durationSeconds?: number; cues: Cue[]};
const raw = narration as unknown as {tailSeconds: number; pauseAfterPhraseSeconds?: Record<string, number>; segments: Seg[]};
const phrases = plan as {id: string; segment: string; text: string}[];
const pauses = raw.pauseAfterPhraseSeconds ?? {};

export const speechAvailable = raw.segments.every(s => s.durationSeconds !== undefined && s.cues.length > 0);

/** Draft-only estimate (~12 Khmer chars/s measured on the previous lesson); replaced by measured cues. */
const estimate = (s: Seg): {cues: Cue[]; duration: number} => {
  let t = 0;
  const cues = phrases.filter(p => p.segment === s.id).map(p => {
    const start = t, end = t + Math.max(1.2, p.text.length / 12);
    t = end + (pauses[p.id] ?? 0.16);
    return {start, end, text: p.text};
  });
  return {cues, duration: t};
};

// Teaching content per segment: part, Khmer slide title, English subtitle, takeaway, and a pose per phrase.
// Pose codes: q curious question, e open-hand explanation, r point screen-right (toward the step panel / diagram),
// t thoughtful analysis, w welcoming close. The presenter stands bottom-left, so screen-left pointing is not used.
type Meta = {part: 1 | 2; step: string; title: string; english: string; takeaway: string; poses: string};
export const meta: Record<string, Meta> = {
  s01: {part: 1, step: 'INTRO', title: 'Statistically Significant មានន័យអ្វី?', english: 'What does “significant” mean?', takeaway: 'ចម្លើយ៖ P-Value • ៣ ជំហាន', poses: 'wqer'},
  s02: {part: 1, step: 'EXAMPLE', title: 'ឧទាហរណ៍៖ ថ្នាំបំបាត់ឈឺក្បាល', english: 'Illustrative trial: 20 patients, drug vs placebo', takeaway: 'អ្នកជំងឺម្នាក់ៗ សាកទាំងពីរ', poses: 'errt'},
  s03: {part: 1, step: 'STEP 1', title: 'បង្កើតសម្មតិកម្ម H0 និង H1', english: 'State H0 and H1, set α = 0.05 first', takeaway: 'H0៖ ឱកាសជ្រើសថ្នាំ = 0.5', poses: 'errer'},
  s04: {part: 1, step: 'STEP 2', title: 'ធ្វើ Hypothesis Test', english: 'How far is the sample from H0?', takeaway: 'ឃើញ 15 • រំពឹង 10', poses: 'trt'},
  s05: {part: 1, step: 'STEP 3', title: 'គណនា P-Value', english: 'P(result this extreme or more | H0 true)', takeaway: 'P-Value ≈ 0.041', poses: 'errt'},
  s06: {part: 1, step: 'CAUTION', title: 'P-Value មិនមែនជាអ្វី?', english: 'Common misreadings to avoid', takeaway: 'វាសន្មតថា H0 ពិតជាមុន', poses: 'tew'},
  s07: {part: 2, step: 'DECIDE', title: 'ប្រៀបធៀប P-Value ជាមួយ α', english: 'Recap: 15 of 20, p ≈ 0.041', takeaway: '0.041 < 0.05 → បដិសេធ H0', poses: 'werrr'},
  s08: {part: 2, step: 'MEANING', title: 'Statistically Significant', english: 'Evidence against H0 — not proof, not effect size', takeaway: 'ភស្តុតាង មិនមែនការបញ្ជាក់ដាច់ខាត', poses: 'eert'},
  s09: {part: 2, step: 'COMPARE', title: 'បើឃើញតែ 13 នាក់?', english: 'p ≈ 0.26 > 0.05 → do not reject H0', takeaway: 'មិនបដិសេធ ≠ បញ្ជាក់ H0', poses: 'qrrett'},
  s10: {part: 2, step: 'ERRORS', title: 'Type I Error', english: 'Reject a true H0 — false positive', takeaway: 'P(Type I | H0 ពិត) ≤ 0.05', poses: 'trer'},
  s11: {part: 2, step: 'ERRORS', title: 'Type II Error', english: 'Fail to reject a false H0 — false negative', takeaway: 'ហានិភ័យខ្ពស់ពេលគំរូតូច', poses: 'rt'},
  s12: {part: 2, step: 'SUMMARY', title: 'សរុប និងសំណួរខ្លី', english: 'P < 0.05 = statistically significant (+ effect size, context)', takeaway: 'Comment ចម្លើយរបស់អ្នក', poses: 'etqrw'},
};

let cursor = 0;
export const scenes = raw.segments.map((s, index) => {
  const measured = s.durationSeconds !== undefined && s.cues.length > 0;
  const est = estimate(s);
  const cues = measured ? s.cues : est.cues;
  const frames = Math.ceil((measured ? s.durationSeconds! : est.duration) * FPS);
  const start = cursor;
  cursor += frames;
  const phraseIds = phrases.filter(p => p.segment === s.id).map(p => p.id);
  if (phraseIds.length !== cues.length) throw new Error(`Phrase/cue mismatch in ${s.id}`);
  const beatFrames = cues.map(c => Math.floor(c.start * FPS));
  return {...s, ...meta[s.id], index, start, frames, cues, beatFrames, phraseIds, measured};
});
export type Scene = (typeof scenes)[number];
export const tailFrames = Math.round(raw.tailSeconds * FPS);
export const durationInFrames = cursor + tailFrames;

export const lastMatch = <T,>(a: T[], test: (v: T) => boolean) => {let found = -1; a.forEach((v, i) => {if (test(v)) found = i;}); return found;};

export const partInfo = [
  {number: 1, label: 'Part 1', khmer: 'ភាគ ១៖ H0 និង P-Value', english: 'Hypotheses, the test and the p-value', slug: 'hypothesis-testing-p-values-part-1-h0-and-p-value'},
  {number: 2, label: 'Part 2', khmer: 'ភាគ ២៖ ការសម្រេចចិត្ត និង Type I/II Error', english: 'Decision, significance, Type I & II errors', slug: 'hypothesis-testing-p-values-part-2-decision-and-errors'},
];
export const parts = partInfo.map(p => {
  const group = scenes.filter(s => s.part === p.number);
  const start = group[0].start, last = group[group.length - 1];
  const end = last.start + last.frames + (p.number === 2 ? tailFrames : 0);
  return {...p, start, end, frames: end - start};
});

export const postingInfo = [
  {label:'1A', title:'Hypotheses and the illustrative experiment', slug:'hypothesis-testing-p-values-clip-1a-hypotheses'},
  {label:'1B', title:'Calculate and interpret the p-value', slug:'hypothesis-testing-p-values-clip-1b-p-value'},
  {label:'2A', title:'Significance and insufficient evidence', slug:'hypothesis-testing-p-values-clip-2a-decisions'},
  {label:'2B', title:'Type I and II errors; check your understanding', slug:'hypothesis-testing-p-values-clip-2b-errors-quiz'},
];
export const postingParts = postingInfo.map((p,i)=>{
  const group=scenes.slice(i*3,i*3+3),start=group[0].start,last=group[group.length-1];
  const end=last.start+last.frames+(i===3?tailFrames:0);
  return {...p,number:i+1,start,end,frames:end-start};
});

const poseEvent = (code: string): Pick<PresenterEvent, 'behavior' | 'expression'> =>
  code === 'q' ? {behavior: 'asking_question', expression: 'curious'}
  : code === 'r' ? {behavior: 'pointing_right', expression: 'confident'}
  : code === 't' ? {behavior: 'thinking', expression: 'thoughtful'}
  : code === 'w' ? {behavior: 'celebrating', expression: 'happy'}
  : {behavior: 'explaining', expression: 'confident'};

export const gestures: PresenterEvent[] = scenes.flatMap(s => s.beatFrames.map((bf, i) => ({
  id: s.phraseIds[i],
  startFrame: s.start + bf,
  endFrame: s.start + (s.beatFrames[i + 1] ?? s.frames) + (s.index === scenes.length - 1 && i === s.beatFrames.length - 1 ? tailFrames : 0),
  ...poseEvent(s.poses[i] ?? 'e'),
  headMotion: 'subtle' as const,
  layout: 'split_left' as const,
})));
// Pose strings must match phrase counts so every phrase has an intentional gesture.
for (const s of scenes) if (s.poses.length !== s.phraseIds.length) throw new Error(`Pose count mismatch in ${s.id}: ${s.poses.length} vs ${s.phraseIds.length}`);
