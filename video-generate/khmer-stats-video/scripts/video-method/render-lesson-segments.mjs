import {renderMedia, selectComposition} from '@remotion/renderer';
import {createHash} from 'node:crypto';
import {mkdir, readFile, rename, writeFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {existsSync, readdirSync} from 'node:fs';
import {bundleLesson} from './lesson-bundle.mjs';

const [compositionId, lesson] = process.argv.slice(2);
const renderConcurrency = Number(process.env.LESSON_RENDER_CONCURRENCY ?? 2);
if (![1, 2].includes(renderConcurrency)) throw new Error('LESSON_RENDER_CONCURRENCY must be 1 or 2');
const renderGl = process.env.LESSON_RENDER_GL ?? 'swangle';
if (!['swangle', 'angle'].includes(renderGl)) throw new Error('LESSON_RENDER_GL must be swangle or angle');
const out = path.resolve('out', lesson);
const source = path.resolve('src/videos', lesson);
const timeline = JSON.parse(await readFile(path.join(source, 'timeline.json'), 'utf8'));
const checksum = createHash('sha256');
// Preserve the legacy software cache; never mix hardware and software segments.
if (renderGl !== 'swangle') checksum.update(`gl:${renderGl}`);
for (const file of ['Video.tsx', 'timeline.json'].map((name) => path.join(source, name)).concat([
  'src/videos/comparison-kit/Kit.tsx', `public/audio/${lesson}/narration.wav`,
  ...['public/audio/music-bed.mp3', path.join(source, 'sfx-cues.json')].filter(existsSync),
  'src/components/SoundDesign.tsx',
  ...readdirSync('public/audio/sfx').sort().map(name => path.join('public/audio/sfx', name)),
  ...(existsSync(`public/images/${lesson}`) ? readdirSync(`public/images/${lesson}`).sort().map(name => path.join('public/images', lesson, name)) : []),
  `public/presenter/${lesson}/presenter-poses-v2.png`,
])) {
  checksum.update(await readFile(file));
}
const cache = path.join(out, 'segments', checksum.digest('hex').slice(0, 16));
await mkdir(cache, {recursive: true});
const browserExecutable = process.env.CHROME;
const timeoutInMilliseconds = 150000;
const {serveUrl, dispose} = await bundleLesson(process.env.ENTRY, lesson);
try {
const composition = await selectComposition({serveUrl, browserExecutable, id: compositionId, timeoutInMilliseconds});
if (composition.durationInFrames !== timeline.durationInFrames || composition.fps !== 30) {
  throw new Error('Composition and measured timeline differ');
}

const audioFiles = [];
const videoFiles = [];
const framesPerSegment = 600;
const segmentCount = Math.ceil(composition.durationInFrames / framesPerSegment);
for (let index = 0; index < segmentCount; index++) {
  const start = index * framesPerSegment;
  const end = Math.min(start + framesPerSegment, composition.durationInFrames) - 1;
  const name = String(index).padStart(3, '0');
  const video = path.join(cache, `${name}.mp4`);
  const audio = path.join(cache, `${name}.wav`);
  const marker = path.join(cache, `${name}.done`);
  const completed = await readFile(marker, 'utf8').catch(() => '');
  if (completed !== `${start}:${end}`) {
    for (let attempt = 1; ; attempt++) {
      const videoTemp = path.join(cache, `${name}.pending.mp4`);
      const audioTemp = path.join(cache, `${name}.pending.wav`);
      try {
        let last = -1;
        await renderMedia({
          serveUrl, composition, browserExecutable, timeoutInMilliseconds,
          chromiumOptions: {gl: renderGl}, frameRange: [start, end], codec: 'h264',
          crf: 18, pixelFormat: 'yuv420p', imageFormat: 'jpeg', jpegQuality: 92,
          concurrency: attempt === 1 ? renderConcurrency : 1, audioCodec: 'pcm-16',
          separateAudioTo: audioTemp, outputLocation: videoTemp,
          onProgress: ({progress}) => {
            const step = Math.floor(progress * 4);
            if (step !== last) {
              last = step;
              console.log(`Segment ${index + 1}/${segmentCount} · ${step * 25}%`);
            }
          },
        });
        await rename(videoTemp, video);
        await rename(audioTemp, audio);
        await writeFile(marker, `${start}:${end}`);
        break;
      } catch (error) {
        if (attempt >= 2) throw error;
        console.error(`Segment ${index + 1} will retry with one browser tab`, error.message);
      }
    }
  } else {
    console.log(`Reusing segment ${index + 1}/${segmentCount}`);
  }
  videoFiles.push(`file '${name}.mp4'`);
  audioFiles.push({file: audio, frames: end - start + 1});
}

function run(program, args) {
  const result = spawnSync(program, args, {stdio: 'inherit'});
  if (result.status !== 0) throw result.error ?? new Error(`${program} exited ${result.status}`);
}

const concat = path.join(cache, 'video.txt');
await writeFile(concat, videoFiles.join('\n') + '\n');
run('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', concat, '-map', '0:v',
  '-c', 'copy', path.join(out, 'video-only.mp4')]);
const audioManifest = path.join(cache, 'audio.json');
await writeFile(audioManifest, JSON.stringify(audioFiles));
run('python', ['-X', 'utf8', 'scripts/video-method/join-segment-pcm.py', audioManifest, path.join(out, 'mix.wav')]);
} finally {
  // dispose() can hang closing the bundler/browser after all output is written (seen 2026-11-24): cap it, then exit.
  await Promise.race([dispose(), new Promise((r) => setTimeout(r, 60000))]);
}
process.exit(0); // only reached on success; errors above still exit non-zero
