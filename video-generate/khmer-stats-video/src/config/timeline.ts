/**
 * DATA-DRIVEN TIMELINE — the single source of truth for the video.
 *
 * • NARRATION_SCRIPT is the original script, preserved character-for-character.
 * • CAPTION_SEGMENTS split that script into timed caption cards. Each segment's
 *   `lines` joined together must equal a contiguous slice of the script
 *   (verified by `npm run check:script`).
 * • When you record the real Khmer voice-over, drop it in
 *   public/audio/narration.mp3, set AUDIO.narration.enabled = true and adjust
 *   the `start` / `end` seconds below. Every scene and caption retimes itself.
 */

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const NARRATION_SCRIPT =
  'វគ្គសិក្សាពេញមួយនេះ នឹងពន្យល់គ្រប់ចំណុចទាំងអស់៖ ចាប់តាំងពីស្ថិតិពិពណ៌នា(Descriptive Stats) និង ស្តិតិអនុមាណ(Inferential Statistics) រហូតដល់កម្រិតខ្ពស់ដូចជា Regression និង Clustering។ មិនថាអ្នកជាសិស្ស និស្សិត អ្នកស្រាវជ្រាវ ឬអ្នកដែលចង់ប្តូរជំនាញមកធ្វើការលើផ្នែក វិទ្យាសាស្ត្រទិន្នន័យ(Data Science) នោះទេ... វីដេអូភាគបន្តបន្ទាប់ទាំងនេះ នឹងពន្យល់រាល់មេរៀន និងទ្រឹស្តីពិបាកៗ ឱ្យទៅជាចំណេះដឹងងាយៗ ខ្លីខ្លឹម ហើយងាយយល់បំផុត។ តោះ! ចាប់ផ្តើមស្វែងយល់ទាំងអស់គ្នា!';

export type CaptionSegment = {
  id: string;
  /** seconds */
  start: number;
  end: number;
  /** Display lines. Trailing spaces are kept for the exact-script check and trimmed on screen. */
  lines: string[];
};

/** Timing placeholders (seconds) — estimated at a natural Khmer reading pace. */
export const CAPTION_SEGMENTS: CaptionSegment[] = [
  {id: 's1', start: 0.3, end: 4.2, lines: ['វគ្គសិក្សាពេញមួយនេះ ', 'នឹងពន្យល់គ្រប់ចំណុចទាំងអស់៖ ']},
  {id: 's2', start: 4.2, end: 8.0, lines: ['ចាប់តាំងពីស្ថិតិពិពណ៌នា', '(Descriptive Stats) ']},
  {id: 's3', start: 8.0, end: 11.8, lines: ['និង ស្តិតិអនុមាណ', '(Inferential Statistics) ']},
  {id: 's4', start: 11.8, end: 15.4, lines: ['រហូតដល់កម្រិតខ្ពស់ដូចជា ', 'Regression ']},
  {id: 's5', start: 15.4, end: 18.6, lines: ['និង Clustering។ ']},
  {id: 's6', start: 18.6, end: 22.0, lines: ['មិនថាអ្នកជាសិស្ស និស្សិត ', 'អ្នកស្រាវជ្រាវ ']},
  {id: 's7a', start: 22.0, end: 25.4, lines: ['ឬអ្នកដែលចង់ប្តូរជំនាញ', 'មកធ្វើការលើផ្នែក ']},
  {id: 's7b', start: 25.4, end: 29.2, lines: ['វិទ្យាសាស្ត្រទិន្នន័យ', '(Data Science) នោះទេ... ']},
  {id: 's8a', start: 29.2, end: 32.4, lines: ['វីដេអូភាគបន្តបន្ទាប់ទាំងនេះ ', 'នឹងពន្យល់រាល់មេរៀន ']},
  {id: 's8b', start: 32.4, end: 35.8, lines: ['និងទ្រឹស្តីពិបាកៗ ', 'ឱ្យទៅជាចំណេះដឹងងាយៗ ']},
  {id: 's9', start: 35.8, end: 38.8, lines: ['ខ្លីខ្លឹម ហើយងាយយល់បំផុត។ ']},
  {id: 's10', start: 38.8, end: 42.6, lines: ['តោះ! ', 'ចាប់ផ្តើមស្វែងយល់ទាំងអស់គ្នា!']},
];

export type SceneId =
  | 'intro'
  | 'descriptive'
  | 'inferential'
  | 'regression'
  | 'clustering'
  | 'audience'
  | 'series'
  | 'outro';

export type SceneDef = {
  id: SceneId;
  /** Scene spans from the first to the last caption segment listed. */
  from: string;
  to: string;
  /** extra seconds held after the last segment (outro tail) */
  tail?: number;
  /** Optional image asset from public/ used by the scene. */
  image?: string;
};

/** Storyboard: scene ↔ narration mapping. */
export const SCENES: SceneDef[] = [
  {id: 'intro', from: 's1', to: 's1', image: 'images/my-profile.jpg'},
  {id: 'descriptive', from: 's2', to: 's2'},
  {id: 'inferential', from: 's3', to: 's3'},
  {id: 'regression', from: 's4', to: 's4'},
  {id: 'clustering', from: 's5', to: 's5'},
  {id: 'audience', from: 's6', to: 's7b'},
  {id: 'series', from: 's8a', to: 's9'},
  {id: 'outro', from: 's10', to: 's10', tail: 1.6, image: 'images/my-profile.jpg'},
];

export const AUDIO = {
  narration: {src: 'audio/narration.mp3', enabled: false, volume: 1},
  /** Procedurally generated ambient pad (royalty-free). Ducks under narration. */
  music: {src: 'audio/music-bed.mp3', enabled: true, volume: 0.22, duckedVolume: 0.07},
  tapSfx: {src: 'audio/tap.wav', enabled: true, volume: 0.35},
};

// ───────── helpers ─────────
export const sec = (s: number) => Math.round(s * FPS);

export const segById = (id: string) => {
  const s = CAPTION_SEGMENTS.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown caption segment ${id}`);
  return s;
};

/** Absolute frame where a segment starts. */
export const segFrame = (id: string) => sec(segById(id).start);

export const resolvedScenes = () => {
  return SCENES.map((s, i) => {
    const start = i === 0 ? 0 : sec(segById(s.from).start);
    const nextStart = i < SCENES.length - 1 ? sec(segById(SCENES[i + 1].from).start) : null;
    const end = nextStart ?? sec(segById(s.to).end + (s.tail ?? 0));
    return {...s, startFrame: start, durationInFrames: end - start};
  });
};

export const TOTAL_FRAMES = (() => {
  const r = resolvedScenes();
  const last = r[r.length - 1];
  return last.startFrame + last.durationInFrames;
})();

/** Frame (relative to a scene's start) at which a caption segment begins. */
export const relFrame = (sceneId: SceneId, segId: string) => {
  const sc = resolvedScenes().find((s) => s.id === sceneId)!;
  return segFrame(segId) - sc.startFrame;
};
