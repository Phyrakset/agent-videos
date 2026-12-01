// Render the visual-kit gallery as stills + one contact sheet, so any agent can see every visual block.
//   node scripts/video-method/visual-kit-gallery.mjs           -> out/visual-kit-gallery/*.png + visual-kit-gallery-sheet.png
// Each block is shot mid-animation (+20) and settled (+85). Uses a small public bundle (fonts + gallery images only).
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {cp, mkdir, mkdtemp, rm} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import path from 'node:path';

const work = path.resolve('build', 'lesson-render-temp');
await mkdir(work, {recursive: true});
const staging = await mkdtemp(path.join(work, 'visual-kit-gallery-'));
const pub = path.join(staging, 'public');
await cp('public/fonts', path.join(pub, 'fonts'), {recursive: true});
await cp('public/images/visual-kit-gallery', path.join(pub, 'images/visual-kit-gallery'), {recursive: true});
const out = 'out/visual-kit-gallery';
await mkdir(out, {recursive: true});
try {
  const serveUrl = await bundle({entryPoint: 'src/index-visual-kit-gallery.ts', publicDir: pub, outDir: path.join(staging, 'bundle')});
  const composition = await selectComposition({serveUrl, id: 'VisualKitGallery', browserExecutable: process.env.CHROME});
  const n = Math.round(composition.durationInFrames / 90);
  const files = [];
  for (let i = 0; i < n; i++) {
    for (const off of [20, 85]) {
      const file = `${out}/${String(i + 1).padStart(2, '0')}-${off === 20 ? 'a-mid' : 'b-settled'}.png`;
      await renderStill({serveUrl, composition, frame: i * 90 + off, output: file, scale: 0.5, browserExecutable: process.env.CHROME, chromiumOptions: {gl: 'swangle'}});
      files.push(file);
      console.log('still', file);
    }
  }
  execFileSync('python', ['-c', `
import sys
from PIL import Image
fs = sys.argv[2:]; ims = [Image.open(f) for f in fs]; w, h = ims[0].size; cols = 6
sheet = Image.new('RGB', (cols * w, -(-len(ims) // cols) * h), '#000')
for i, im in enumerate(ims): sheet.paste(im, ((i % cols) * w, (i // cols) * h))
sheet.save(sys.argv[1]); print('sheet', sys.argv[1])`, `${out}/visual-kit-gallery-sheet.png`, ...files], {stdio: 'inherit'});
} finally {
  await rm(staging, {recursive: true, force: true});
}
