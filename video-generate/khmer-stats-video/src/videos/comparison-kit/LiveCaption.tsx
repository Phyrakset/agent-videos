/**
 * Live (word-timed) captions for Khmer narration, shared by every kit video that opts in with <K.Shell live />.
 *
 * Timing: the line text is split into words with Intl.Segmenter('km') (ICU Khmer dictionary). Words advance only while
 * the voice is actually sounding (item.speechRuns, measured from the line's WAV by `vp.py assemble`), so pauses in the
 * audio are pauses in the captions. Sentences (ending ។ ៖ ? ! : ;) are matched to the longest pauses when that gives a
 * consistent speaking rate; otherwise words are spread over the whole voiced time. Draft items without audio fall back
 * to an even spread over speechFrames. Everything is a pure function of the timeline, so stills and renders match.
 *
 * Display: at most two lines (a "page") at a time; the word being spoken is highlighted, spoken words are bright,
 * upcoming words are dimmed, English technical terms keep an accent colour. Pages turn when the voice reaches them.
 */
import React from 'react';

export type LiveItem = {
  id: string; kind: string; text: string; scene: string; pose: number;
  startFrame: number; durationFrames: number; speechFrames?: number;
  speechRuns?: number[][]; env?: number[];
};

export type Tok = {text: string; space: boolean; latin: boolean; strong: boolean; w: number; len: number; start: number; end: number; group: number};

const LATIN = /[A-Za-z0-9]/;
const STRONG = /[។៖?!:;]$/;
const PUNCT = /^[\s។៖?!:;,.\-–—()[\]"'“”‘’…%]+$/u;
// Intl.Segmenter exists in Remotion's Chrome and Node >= 16; the project's TS lib predates its typings.
type SegmenterCtor = new (locale: string, o: {granularity: 'word' | 'grapheme'}) => {segment: (s: string) => Iterable<{segment: string}>};
const Segmenter = (Intl as unknown as {Segmenter: SegmenterCtor}).Segmenter;
const WORDS = new Segmenter('km', {granularity: 'word'});
const GRAPHEMES = new Segmenter('km', {granularity: 'grapheme'});
const graphemes = (s: string) => [...GRAPHEMES.segment(s)].length;

const cache = new Map<string, Tok[]>();

/** Split text into display words with frame timings (absolute frames). */
export const wordTiming = (it: LiveItem): Tok[] => {
  const key = `${it.id}|${it.startFrame}|${it.text}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const toks: Tok[] = [];
  for (const s of WORDS.segment(it.text.trim())) {
    const t = s.segment;
    if (/^\s+$/.test(t)) { if (toks.length) toks[toks.length - 1].space = true; continue; }
    const last = toks[toks.length - 1];
    if (PUNCT.test(t) && last) { last.text += t; last.len += t.length * .5; if (STRONG.test(t)) last.strong = true; continue; }
    const latin = LATIN.test(t);
    // Spoken weight: Khmer ≈ one unit per grapheme cluster, English ≈ 0.6 per letter. Display length similar.
    toks.push({text: t, space: false, latin, strong: STRONG.test(t), w: latin ? Math.max(1, t.length * .6) : graphemes(t),
      len: latin ? t.length * .9 : graphemes(t), start: 0, end: 0, group: 0});
  }
  let g = 0;
  for (const t of toks) { t.group = g; if (t.strong) g++; }
  const G = toks.length ? toks[toks.length - 1].group + 1 : 1;
  const speech = it.speechFrames ?? it.durationFrames;
  const runs = (it.speechRuns && it.speechRuns.length ? it.speechRuns : [[0, speech]]).map(r => [r[0], r[1]]);

  const place = (ts: Tok[], rs: number[][]) => {
    const V = rs.reduce((a, r) => a + r[1] - r[0], 0) || 1;
    const W = ts.reduce((a, t) => a + t.w, 0) || 1;
    const map = (v: number) => {
      let acc = 0;
      for (const r of rs) { const d = r[1] - r[0]; if (v <= acc + d) return r[0] + (v - acc); acc += d; }
      return rs[rs.length - 1][1];
    };
    let cum = 0;
    for (const t of ts) { t.start = it.startFrame + map(cum / W * V); cum += t.w; t.end = it.startFrame + map(cum / W * V); }
  };

  let done = false;
  if (G > 1 && runs.length - 1 >= G - 1) {
    const gaps = runs.slice(1).map((r, i) => ({i, gap: r[0] - runs[i][1]}));
    const cuts = gaps.sort((a, b) => b.gap - a.gap).slice(0, G - 1).map(x => x.i).sort((a, b) => a - b);
    const segs: number[][][] = [];
    let from = 0;
    for (const c of cuts) { segs.push(runs.slice(from, c + 1)); from = c + 1; }
    segs.push(runs.slice(from));
    const groups = Array.from({length: G}, (_, k) => toks.filter(t => t.group === k));
    const rates = groups.map((gr, k) => segs[k].reduce((a, r) => a + r[1] - r[0], 0) / Math.max(1, gr.reduce((a, t) => a + t.w, 0)));
    if (Math.max(...rates) / Math.max(1e-6, Math.min(...rates)) <= 2.5) {
      groups.forEach((gr, k) => place(gr, segs[k]));
      done = true;
    }
  }
  if (!done) place(toks, runs);
  cache.set(key, toks);
  return toks;
};

/** Group word indexes into pages of at most ~two caption lines. */
export const pagesOf = (toks: Tok[], budget = 62): number[][] => {
  const pages: number[][] = [];
  const lens: number[] = [];
  let cur: number[] = [], len = 0;
  const flush = () => { if (cur.length) { pages.push(cur); lens.push(len); } cur = []; len = 0; };
  toks.forEach((t, i) => {
    if (cur.length && len + t.len > budget) flush();
    cur.push(i); len += t.len + (t.space ? .5 : 0);
    if (t.strong && len > budget * .55) flush();
  });
  flush();
  if (pages.length > 1 && lens[lens.length - 1] < 12) { const last = pages.pop()!; pages[pages.length - 1].push(...last); }
  return pages;
};

/** Index of the word being spoken at frame f (-1 before the first word). */
export const currentWord = (toks: Tok[], f: number) => {
  let cur = -1;
  for (let i = 0; i < toks.length; i++) if (f >= toks[i].start) cur = i;
  return cur;
};

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

export const LiveCaption: React.FC<{f: number; it: LiveItem; accent: string; gold: string; line: string; khFont: string; enFont: string; budget?: number}> =
  ({f, it, accent, gold, line, khFont, enFont, budget}) => {
    const toks = wordTiming(it);
    if (!toks.length) return null;
    const pages = pagesOf(toks, budget);
    const cur = currentWord(toks, f);
    const p = Math.max(0, pages.findIndex(pg => pg.includes(Math.max(0, cur))));
    const pageStart = p === 0 ? it.startFrame : toks[pages[p][0]].start;
    const t = clamp01((f - pageStart + 2) / 7);
    const e = 1 - (1 - t) ** 3;
    const box = clamp01((f - it.startFrame) / 6);
    return <div style={{background: 'rgba(8,8,20,0.93)', border: `2px solid ${line}`, borderRadius: 24, padding: '18px 30px 22px', width: '100%', boxSizing: 'border-box',
      opacity: box, transform: `translateY(${(1 - box) * 14}px)`}}>
      <div style={{fontFamily: khFont, fontSize: 40, lineHeight: 1.7, textAlign: 'center', fontWeight: 600, opacity: e, transform: `translateY(${(1 - e) * 18}px)`}}>
        {pages[p].map(i => {
          const w = toks[i];
          const speaking = i === cur && f < w.end + 8;   // exactly one highlighted word; it lingers briefly through short pauses
          const spoken = i < cur || (i === cur && !speaking);
          const pop = speaking ? 1 + .07 * Math.sin(Math.PI * clamp01((f - w.start) / 8)) : 1;
          return <span key={i} style={{
            display: 'inline-block', marginRight: w.space ? '.3em' : 0, fontFamily: w.latin ? enFont : khFont, fontWeight: w.latin ? 800 : 600,
            color: speaking ? '#16110a' : w.latin ? accent : spoken ? '#ffffff' : 'rgba(255,255,255,0.42)',
            background: speaking ? gold : 'transparent', boxShadow: speaking ? `0 0 0 4px ${gold}, 0 6px 18px ${gold}55` : 'none',
            borderRadius: 10, opacity: w.latin && !speaking && !spoken ? .6 : 1, transform: `scale(${pop})`}}>{w.text}</span>;
        })}
      </div>
      {pages.length > 1 && <div style={{display: 'flex', gap: 8, justifyContent: 'center', marginTop: 8}}>
        {pages.map((_, k) => <div key={k} style={{width: k === p ? 26 : 8, height: 8, borderRadius: 4, background: k <= p ? gold : '#ffffff30'}} />)}
      </div>}
    </div>;
  };
