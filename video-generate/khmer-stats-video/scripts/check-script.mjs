// Verifies captions reproduce the original narration exactly and timings are sane.
// Run: npm run check:script
import {readFileSync} from 'node:fs';

const src = readFileSync(new URL('../src/config/timeline.ts', import.meta.url), 'utf8');
const script = src.match(/NARRATION_SCRIPT =\s*'([^']+)'/)[1];
const segs = [...src.matchAll(/\{id: '(\w+)', start: ([\d.]+), end: ([\d.]+), lines: \[([^\]]+)\]\}/g)].map((m) => ({
  id: m[1],
  start: +m[2],
  end: +m[3],
  lines: [...m[4].matchAll(/'([^']*)'/g)].map((x) => x[1]),
}));

const joined = segs.map((s) => s.lines.join('')).join('');
let ok = true;
if (joined !== script) {
  ok = false;
  let i = 0;
  while (joined[i] === script[i]) i++;
  console.error('✗ Captions differ from script at char', i);
  console.error('  script :', JSON.stringify(script.slice(i, i + 30)));
  console.error('  caption:', JSON.stringify(joined.slice(i, i + 30)));
} else console.log(`✓ ${segs.length} caption segments reproduce the script exactly (${script.length} chars)`);

for (let k = 0; k < segs.length; k++) {
  const s = segs[k];
  if (s.end <= s.start) (ok = false), console.error('✗ bad timing', s.id);
  if (k && segs[k - 1].end > s.start + 1e-9) (ok = false), console.error('✗ overlap', segs[k - 1].id, s.id);
}
if (ok) console.log('✓ timings are ordered and non-overlapping');
process.exit(ok ? 0 : 1);
