// Template from Lesson 1.1 comparison edition. Change the entry, composition ID and N slug for a new video.
// Run from the khmer-stats-video root. Set CHROME to a Chromium/Chrome path (Windows: C:/Program Files/Google/Chrome/Application/chrome.exe).
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
const serveUrl = await bundle({entryPoint: 'src/index-lesson-1-1-comparison.ts', publicDir: 'public'});
const composition = await selectComposition({serveUrl, browserExecutable: process.env.CHROME, id: 'Lesson11WhatIsAnLLMComparison'});
let last = -1;
await renderMedia({serveUrl, composition, browserExecutable: process.env.CHROME, chromiumOptions: {gl: 'swangle'},
  codec: 'h264', crf: 18, pixelFormat: 'yuv420p', imageFormat: 'jpeg', jpegQuality: 92, concurrency: Number(process.env.CONCURRENCY || 2),
  audioCodec: 'pcm-16', separateAudioTo: 'out/lesson-1-1-what-is-an-llm-comparison/mix.wav',
  outputLocation: 'out/lesson-1-1-what-is-an-llm-comparison/video-only.mp4',
  onProgress: ({progress}) => { const p = Math.floor(progress * 20); if (p !== last) { last = p; console.log('progress', p * 5); } }});
console.log('RENDER_DONE');
