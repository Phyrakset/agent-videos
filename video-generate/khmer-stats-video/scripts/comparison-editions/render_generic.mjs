// node build/render_generic.mjs <CompositionId> <slug> [stills "id+off,..."]
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
import {bundleLesson} from '../video-method/lesson-bundle.mjs';
const [id, slug, mode, list] = process.argv.slice(2);
const CH = process.env.CHROME;
const timeoutInMilliseconds = 90000;
const entryPoint = process.env.ENTRY || 'src/index-comparison-editions.ts';
const staged = process.env.LESSON_ONLY_PUBLIC === '1' ? await bundleLesson(entryPoint, slug) : null;
const serveUrl = staged?.serveUrl ?? await bundle({entryPoint, publicDir: 'public'});
try {
const composition = await selectComposition({serveUrl, browserExecutable: CH, id, timeoutInMilliseconds});
if (mode === 'stills') {
  const tl = JSON.parse(fs.readFileSync(`src/videos/${slug}/timeline.json`));
  const at = k => tl.items.find(i => i.id === k).startFrame;
  fs.mkdirSync(`build/stills/${slug}`, {recursive: true});
  for (const w of list.split(',')) { const [k, off] = w.split('+'); const frame = at(k) + (+off || 0);
    await renderStill({serveUrl, composition, browserExecutable: CH, chromiumOptions: {gl: 'swangle'}, timeoutInMilliseconds, frame, scale: .5, output: `build/stills/${slug}/${k}_${off || 0}.png`}); }
  console.log('STILLS_DONE');
} else {
  let last = -1;
  await renderMedia({serveUrl, composition, browserExecutable: CH, chromiumOptions: {gl: 'swangle'}, timeoutInMilliseconds, codec: 'h264', crf: 18, pixelFormat: 'yuv420p',
    imageFormat: 'jpeg', jpegQuality: 92, concurrency: 2, audioCodec: 'pcm-16', separateAudioTo: `out/${slug}/mix.wav`, outputLocation: `out/${slug}/video-only.mp4`,
    onProgress: ({progress}) => { const p = Math.floor(progress * 10); if (p !== last) { last = p; console.log('progress', p * 10); } }});
  console.log('RENDER_DONE');
}
} finally {
  await staged?.dispose();
}
