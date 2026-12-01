// Template from Lesson 1.1 comparison edition. Change the entry, composition ID and N slug for a new video.
// Run from the khmer-stats-video root. Set CHROME to a Chromium/Chrome path (Windows: C:/Program Files/Google/Chrome/Application/chrome.exe).
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
const tl = JSON.parse(fs.readFileSync('src/videos/lesson-1-1-what-is-an-llm-comparison/timeline.json'));
const at = id => tl.items.find(i => i.id === id).startFrame;
const want = (process.argv[2] || '').split(',').filter(Boolean);
const frames = want.length ? want.map(w => isNaN(+w) ? [w, (() => {const [id, off] = w.split('+'); return at(id) + (+off || 0);})()] : [w, +w]) : [];
const serveUrl = await bundle({entryPoint: 'src/index-lesson-1-1-comparison.ts', publicDir: 'public'});
const comp = await selectComposition({serveUrl, browserExecutable: process.env.CHROME, id: 'Lesson11WhatIsAnLLMComparison'});
fs.mkdirSync('out/review-stills', {recursive: true});
for (const [name, frame] of frames) {
  await renderStill({serveUrl, composition: comp, browserExecutable: process.env.CHROME, chromiumOptions: {gl: 'swangle'}, frame, output: `out/review-stills/${name.replace('+', '_')}.png`, scale: 0.5});
  console.log(name, frame);
}
