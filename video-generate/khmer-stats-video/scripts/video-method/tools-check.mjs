// Preflight for any agent (Claude, Codex/GPT, Antigravity/Gemini, Cursor) before making a video.
// Run from khmer-stats-video:  node scripts/video-method/tools-check.mjs
// Prints PASS/WARN/FAIL per tool and exits 1 if a required tool is missing.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rows = []; let failed = false;
const add = (status, tool, detail) => { rows.push([status, tool, detail]); if (status === 'FAIL') failed = true; };
const sh = (cmd, args) => { try { return execFileSync(cmd, args, {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}).trim(); } catch { return null; } };
const py = process.platform === 'win32' ? 'python' : 'python3';

// Node
const major = +process.versions.node.split('.')[0];
add(major >= 18 ? 'PASS' : 'FAIL', 'Node.js', `v${process.versions.node} (need >= 18)`);
add(fs.existsSync('node_modules/remotion') ? 'PASS' : 'FAIL', 'Remotion', fs.existsSync('node_modules/remotion') ? 'node_modules present' : 'run npm install');

// FFmpeg (via the same locator the Python scripts use)
const loc = sh(py, ['scripts/video-method/_tools.py']);
if (!loc) add('FAIL', 'FFmpeg', 'not found: winget install Gyan.FFmpeg --scope user');
else for (const line of loc.split('\n')) {
  const full = !line.includes('MINIMAL');
  add(line.startsWith('ffprobe') ? 'PASS' : (full ? 'PASS' : 'WARN'), line.split(/\s+/)[0], line.replace(/^\S+\s+/, ''));
}

// Playwright (Python package + Chromium)
const pw = sh(py, ['-c', 'from playwright.sync_api import sync_playwright\nwith sync_playwright() as p:\n b=p.chromium.launch(); print(b.version); b.close()']);
add(pw ? 'PASS' : 'FAIL', 'Playwright', pw ? `Python Playwright, Chromium ${pw}` : 'pip install playwright && python -m playwright install chromium');

// Python libs
add(sh(py, ['-c', 'import numpy;print(numpy.__version__)']) ? 'PASS' : 'FAIL', 'numpy', 'used by assemble / audio QA / SFX generator');

// Sound library
const cat = 'public/audio/sfx/catalog.json';
if (fs.existsSync(cat)) {
  const c = JSON.parse(fs.readFileSync(cat, 'utf8'));
  const missing = Object.values(c.sounds).filter(s => !fs.existsSync(path.join('public', s.file)));
  add(missing.length ? 'FAIL' : 'PASS', 'SFX library', `${Object.keys(c.sounds).length} sounds${missing.length ? `, ${missing.length} missing: run python scripts/video-method/make-sfx.py` : ''}`);
} else add('FAIL', 'SFX library', 'run python scripts/video-method/make-sfx.py');

// Voice (authorized VoxCPM2 clone)
add(fs.existsSync('private/voice/profile.json') ? 'PASS' : 'WARN', 'Voice profile', fs.existsSync('private/voice/profile.json') ? 'private/voice/profile.json' : 'missing: see VIDEO-METHOD.md section 1');
add(fs.existsSync('.voice-venv') ? 'PASS' : 'WARN', 'Voice venv', '.voice-venv (start server: npm run voice:start)');
add(fs.existsSync('public/presenter/presenter-poses-v2.png') ? 'PASS' : 'FAIL', 'Presenter', 'public/presenter/presenter-poses-v2.png');

// Internet (for real images / fact checks)
let net = false;
try { const r = await fetch('https://commons.wikimedia.org/w/api.php?action=query&meta=siteinfo&format=json', {headers: {'User-Agent': 'khmer-presenter-video-pipeline/1.0'}, signal: AbortSignal.timeout(8000)}); net = r.ok; } catch {}
add(net ? 'PASS' : 'WARN', 'Internet', net ? 'Wikimedia Commons reachable' : 'offline: use local assets and SVG/React visuals only');

const w = Math.max(...rows.map(r => r[1].length));
for (const [s, t, d] of rows) console.log(`${s.padEnd(4)}  ${t.padEnd(w)}  ${d}`);
process.exit(failed ? 1 : 0);
