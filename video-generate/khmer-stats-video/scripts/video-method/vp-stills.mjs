// Review stills for any video (called by vp.py stills). Lesson-only public bundle via lesson-bundle.mjs.
// node scripts/video-method/vp-stills.mjs <slug> <CompositionId> "l01+30,h02+22,..."
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import {bundleLesson} from './lesson-bundle.mjs';

const [slug, id, spec = ''] = process.argv.slice(2);
if (!/^lesson-[0-9]+-[0-9]+-[a-z0-9-]+$/.test(slug)) throw new Error('slug must be lesson-<n>-<n>-<topic>');
const tl = JSON.parse(fs.readFileSync(`src/videos/${slug}/timeline.json`, 'utf8'));
const start = Object.fromEntries(tl.items.map((i) => [i.id, i.startFrame]));
const shots = spec.split(',').filter(Boolean).map((s) => {
  const [item, off = '0'] = s.split('+');
  if (!(item in start)) throw new Error(`unknown item ${item}`);
  return [s.replace('+', '_'), Math.min(tl.durationInFrames - 1, start[item] + Number(off))];
});
const out = `out/${slug}/review-stills`;
fs.mkdirSync(out, {recursive: true});
const {serveUrl, dispose} = await bundleLesson(`src/index-${slug}.ts`, slug);
try {
  const composition = await selectComposition({serveUrl, id, browserExecutable: process.env.CHROME});
  for (const [name, frame] of shots) {
    await renderStill({serveUrl, composition, frame, output: `${out}/${name}.png`, scale: 0.5, browserExecutable: process.env.CHROME, chromiumOptions: {gl: 'swangle'}});
    console.log('still', name, frame);
  }
} finally {
  await dispose();
}
fs.writeFileSync(`${out}/_order.json`, JSON.stringify(shots.map(([n]) => n)));
