// Hypothesis Testing & P-Values — render/check helper (adapted from statistics-complete-series.mjs).
// Modes:  check | draft-stills | stills | final
//   check         print measured timing + parts (no render)
//   draft-stills  one still per phrase state (works before narration exists; timing estimated)
//   stills        one still per phrase state after measured narration (review before final)
//   final         master + 2 posting clips, PCM mix -> single AAC encode, voice-only WAVs, SRTs, timelines
// Old videos are untouched: this only writes out/hypothesis-testing-p-values/.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {openBrowser, selectComposition, renderStill} from '@remotion/renderer';

const ID = 'hypothesis-testing-p-values', COMP = 'HypothesisTestingPValues', out = 'out/' + ID, mode = process.argv[2] ?? 'check';
const src = `src/videos/${ID}`;
const ENTRY = 'src/index-hypothesis.ts'; // separate entry; shared src/Root.tsx is not modified
const m = JSON.parse(fs.readFileSync(`${src}/narration.json`, 'utf8'));
const plan = JSON.parse(fs.readFileSync(`${src}/phrases.json`, 'utf8'));
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const win = process.platform === 'win32';
const browser = process.env.REMOTION_BROWSER_EXECUTABLE ?? (win ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : undefined);
const ffmpeg = process.env.FFMPEG ?? (win ? 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe' : 'ffmpeg');
const run = (cmd, args) => {const r = spawnSync(cmd, args, {stdio: 'inherit'}); if (r.status !== 0) throw Error('Failed: ' + cmd + ' ' + args.slice(0, 4).join(' '));};

fs.mkdirSync(out, {recursive: true});
if (fs.existsSync(out + '/preserved-files.json'))
  for (const [f, h] of Object.entries(JSON.parse(fs.readFileSync(out + '/preserved-files.json', 'utf8')))) if (sha(f) !== h) throw Error('Protected original changed: ' + f);

const ready = m.segments.every(s => s.durationSeconds && s.cues?.length);
const partOf = id => Number(id.slice(1)) <= 6 ? 1 : 2;
let cursor = 0;
const timeline = m.segments.map(s => {const start = cursor, frames = Math.ceil((s.durationSeconds ?? 0) * 30); cursor += frames; return {...s, start, frames, part: partOf(s.id)};});
const tail = Math.round(m.tailSeconds * 30), total = cursor + tail;
const partMeta = [
  {number: 1, title: 'Hypothesis Testing & P-Values · Part 1 — H0 and the p-value', slug: 'hypothesis-testing-p-values-part-1-h0-and-p-value'},
  {number: 2, title: 'Hypothesis Testing & P-Values · Part 2 — Decision, Type I & II errors', slug: 'hypothesis-testing-p-values-part-2-decision-and-errors'},
];
const parts = partMeta.map(p => {
  const g = timeline.filter(s => s.part === p.number), startFrame = g[0].start, endFrame = g[g.length - 1].start + g[g.length - 1].frames + (p.number === 2 ? tail : 0);
  return {...p, startFrame, endFrame, durationInFrames: endFrame - startFrame, durationSeconds: (endFrame - startFrame) / 30};
});

if (mode === 'draft-stills' || mode === 'stills') {
  if (mode === 'stills' && !ready) throw Error('Generate measured narration first (video-narration.py generate)');
  const url = await bundle({entryPoint: path.resolve(ENTRY)});
  const instance = await openBrowser('chrome', browser ? {browserExecutable: browser} : {});
  try {
    const comp = await selectComposition({serveUrl: url, id: COMP, puppeteerInstance: instance});
    // Draft: estimate the phrase ends the same way config.ts does. Measured: last frames of each measured cue.
    const shots = [];
    if (ready) for (const s of timeline) s.cues.forEach((c, j) => shots.push([`${s.id}-${String(j + 1).padStart(2, '0')}`, Math.min(s.start + s.frames - 1, s.start + Math.floor(c.end * 30) - 3)]));
    else {
      let at = 0;
      for (const s of m.segments) {
        let t = 0;
        for (const p of plan.filter(x => x.segment === s.id)) {const end = t + Math.max(1.2, p.text.length / 12); shots.push([p.id, at + Math.floor(end * 30) - 3]); t = end + (m.pauseAfterPhraseSeconds?.[p.id] ?? .16);}
        at += Math.ceil(t * 30);
      }
    }
    const dir = `${out}/${mode}`; fs.mkdirSync(dir, {recursive: true});
    for (const [name, frame] of shots) if (!process.argv[3] || name.startsWith(process.argv[3])) await renderStill({serveUrl: url, composition: comp, puppeteerInstance: instance, frame, output: `${dir}/${name}.png`, imageFormat: 'png'});
    console.log(`${shots.length} review stills in ${dir}`);
  } finally {await instance.close({silent: true});}
} else if (mode === 'final') {
  if (!ready) throw Error('Generate measured narration first');
  for (const s of m.segments) if (sha('public/' + s.audio) !== s.audioHash) throw Error('Changed narration ' + s.id);
  const qa = JSON.parse(fs.readFileSync(out + '/visual-review.json', 'utf8'));
  if (!['khmerShaping', 'mobileSafeAreas', 'presenterNoBackground', 'diagramReadability', 'titleCorrect', 'statisticalAccuracy', 'voiceProfileApproved', 'phraseTimingVerified'].every(k => qa[k] === true)) throw Error('Visual/audio QA incomplete: record actual review scope; never mark new speech individually reviewed based only on sample approval');
  fs.writeFileSync(out + '/timeline.json', JSON.stringify({fps: 30, durationInFrames: total, segments: timeline}, null, 2));
  fs.writeFileSync(out + '/parts.json', JSON.stringify(parts, null, 2));
  const video = out + '/video-only.mp4', mix = out + '/final-mix.wav';
  // Remotion writes lossless PCM; AAC is encoded exactly once below (avoids the earlier ~43 ms AAC delay).
  run(process.execPath, ['node_modules/@remotion/cli/remotion-cli.js', 'render', ENTRY, COMP, video, '--codec=h264', '--pixel-format=yuv420p', '--concurrency=3', '--audio-codec=pcm-16', '--separate-audio-to=' + mix, ...(browser ? ['--browser-executable=' + browser] : [])]);
  const encode = (file, startFrame, frames, small = false) => {
    // 1 ms video preroll + exact frame cap keeps the requested first frame; audio seeks its exact sample.
    run(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(Math.max(0, startFrame / 30 - .001)), '-i', video, '-ss', String(startFrame / 30), '-i', mix, '-t', String(frames / 30), '-map', '0:v:0', '-map', '1:a:0', '-vf', `${small ? 'scale=540:960:in_range=auto:out_range=tv' : 'scale=in_range=auto:out_range=tv'},format=yuv420p`, '-frames:v', String(frames), '-c:v', 'libx264', '-crf', small ? '24' : '18', '-preset', 'fast', '-color_range', 'tv', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', file]);
  };
  encode(`${out}/hypothesis-testing-p-values-full-final.mp4`, 0, total);
  encode(`${out}/hypothesis-testing-p-values-full-preview.mp4`, 0, total, true);
  const stamp = t => {const ms = Math.round(t * 1000); return `${String(Math.floor(ms / 3600000)).padStart(2, '0')}:${String(Math.floor(ms / 60000) % 60).padStart(2, '0')}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`;};
  for (const p of parts) {
    encode(`${out}/${p.slug}-final.mp4`, p.startFrame, p.durationInFrames);
    run(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(p.startFrame / 30), '-i', `public/audio/${ID}/narration.wav`, '-t', String(p.durationSeconds), '-c:a', 'pcm_s16le', `${out}/${p.slug}-voiceover.wav`]);
    const group = timeline.filter(s => s.part === p.number);
    const caps = group.flatMap(s => s.cues.map(c => ({start: (s.start - p.startFrame) / 30 + c.start, end: (s.start - p.startFrame) / 30 + c.end, text: c.text})));
    fs.writeFileSync(`${out}/${p.slug}.srt`, caps.map((c, i) => `${i + 1}\n${stamp(c.start)} --> ${stamp(c.end)}\n${c.text}\n`).join('\n'));
    fs.writeFileSync(`${out}/${p.slug}-script-kh.txt`, group.map(s => s.text).join('\n\n') + '\n');
    fs.writeFileSync(`${out}/${p.slug}-timeline.json`, JSON.stringify({...p, segments: group.map(s => ({...s, start: s.start - p.startFrame}))}, null, 2));
    console.log('Clip ready: ' + p.slug + ' ' + p.durationSeconds.toFixed(2) + 's');
  }
  for (const [a, b] of [['script.txt', 'script-kh.txt'], ['sources.md', 'sources.md'], ['calculations.json', 'calculations.json']]) fs.copyFileSync(`${src}/${a}`, `${out}/${b}`);
  fs.copyFileSync(`public/audio/${ID}/narration.wav`, out + '/narration.wav');
  fs.writeFileSync(out + '/WATCH-IN-ORDER.md', '# Hypothesis Testing និង P-Value — Khmer lesson\n\n' + parts.map(p => `${p.number}. [${p.title}](${p.slug}-final.mp4) — ${p.durationSeconds.toFixed(1)} s`).join('\n') + `\n\nFull master: hypothesis-testing-p-values-full-final.mp4 (${(total / 30).toFixed(1)} s). Each part has a zero-based SRT, voice-only WAV and Khmer script. Example data are illustrative.\n`);
  console.log('MASTER AND TWO PARTS READY — now run: python -X utf8 scripts/hypothesis-testing-p-values-verify.py');
} else console.log(JSON.stringify({ready, frames: total, seconds: total / 30, parts}, null, 2));
