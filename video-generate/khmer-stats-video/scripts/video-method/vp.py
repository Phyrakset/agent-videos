"""vp.py: one command for the whole pipeline, from any source (book PDF, video, web, topic) to a delivered video.

Run from D:/My Agent/video-generate/khmer-stats-video:   python scripts/video-method/vp.py <command> ...

  doctor                                   tools + harness + voice worker + vault check
  new-source "<Title>" --type book|pdf|video|web|topic [--file F] [--url U ...] [--author A] [--audience X]
  extract "<Title>"                        PDF -> pages/TOC/page offset · video -> transcript · web -> text + screenshot
  new-video --source "<Title>" --number 7.1 --topic short-topic --title "Clear Topic Title"
  draft <slug>                             silent timeline from plan + script (for stills before voice)
  stills <slug> [--at l01+30,h02+22]       render review stills + contact sheet (lesson-only bundle)
  voice <slug> [--status]                  submit narration-script.json to the harness worker / check job
  assemble <slug>                          measured timeline + narration.wav + SRT from delivered WAVs
  images <slug>                            per-part image plan review (FAIL blocks delivery)
  sfx <slug>                               draft extra SFX cues (title/quiz/answer cues are automatic)
  export <slug>                            render + single AAC mux + sync/effects QA (export-lesson.ps1)
  qa <slug>                                audio QA + image review on the final MP4
  status [<Title>]                         what exists for each video
  agent codex|antigravity "<task>" | --task next-lesson --source "<Title>" | --task chapter7-next  [--detach] [--full]
                                           run Codex / Antigravity unattended on this laptop (log in build/agent-runs/)
  agents                                   list background agent runs
  claims | claim <slug> --agent <you> --stage prep|production|full | release <slug> --agent <you> --status prep-done|done|abandoned
                                           lesson claims so agents never duplicate work (video-generate/WORK-BOARD.md)
  knowledge [--dry-run]                    sources registry + media library + refresh the Obsidian Project Library (auto after new-source, extract, qa)

Rules it enforces: slugs `lesson-<n>-<n>-<topic>` (narration worker), never overwrites finished videos,
voice only through the authorized profile via the harness worker, no TODO left in a script before voicing.
"""
import argparse, datetime, hashlib, json, math, re, runpy, shutil, subprocess, sys, wave
from pathlib import Path

for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding='utf-8')
    except Exception:
        pass

HERE = Path(__file__).resolve().parent
PROJECT = HERE.parents[1]                                  # khmer-stats-video
WORKSPACE = PROJECT.parent                                 # video-generate
ROOT = WORKSPACE.parent                                    # D:/My Agent
KNOW = WORKSPACE / 'knowledge'
LIBRARY = KNOW / 'book'                                    # original source files (PDFs, videos)
TEMPLATE_SRC = KNOW / '_TEMPLATE'
TEMPLATE_VID = HERE / 'templates' / 'new-video'
HARNESS = ROOT / 'multi-ai-harness'
HARNESS_PY = HARNESS / '.venv' / 'Scripts' / 'python.exe'
VAULT = ROOT / 'AI-Shared-Brain'
SLUG_RE = re.compile(r'lesson-[0-9]+-[0-9]+-[a-z0-9]+(?:-[a-z0-9]+)*')
TODAY = datetime.date.today().isoformat()
sys.path.insert(0, str(HERE))


def die(msg):
    sys.exit(f'vp: {msg}')


def run(cmd, **kw):
    print('  $', ' '.join(str(c) for c in cmd))
    r = subprocess.run([str(c) for c in cmd], cwd=kw.pop('cwd', PROJECT), **kw)
    if r.returncode:
        die(f'command failed ({r.returncode})')
    return r


def sha(p):
    h = hashlib.sha256()
    with open(p, 'rb') as f:
        for b in iter(lambda: f.read(1 << 22), b''):
            h.update(b)
    return h.hexdigest()


def vdir(slug):
    if not SLUG_RE.fullmatch(slug) or len(slug) > 64:
        die(f'slug must look like lesson-7-1-short-topic (≤64 chars): {slug}')
    return PROJECT / 'src' / 'videos' / slug


def comp_of(slug):
    m = re.search(r"compositionId\s*=\s*'([^']+)'", (vdir(slug) / 'Video.tsx').read_text(encoding='utf-8'))
    return m.group(1) if m else die('compositionId not found in Video.tsx')


def fill(text, mapping):
    for k, v in mapping.items():
        text = text.replace(k, v)
    return text


def source_dir(title):
    d = KNOW / title
    if not d.is_dir():
        die(f'no source folder knowledge/{title} (run new-source first)')
    return d


# ---------------------------------------------------------------- doctor
def cmd_doctor(a):
    run(['node', 'scripts/video-method/tools-check.mjs'])
    print()
    subprocess.run([sys.executable, 'scripts/video-method/workspace_check.py'], cwd=PROJECT)
    print()
    for name, ok, hint in [
        ('Harness narration worker code', (HARNESS / 'harness' / 'narration.py').exists(), str(HARNESS)),
        ('Harness venv python', HARNESS_PY.exists(), 'create .venv in multi-ai-harness'),
        ('Obsidian shared vault', (VAULT / 'Projects' / 'video-generate').exists(), str(VAULT)),
        ('Knowledge template', TEMPLATE_SRC.exists(), str(TEMPLATE_SRC)),
        ('Video template', TEMPLATE_VID.exists(), str(TEMPLATE_VID)),
    ]:
        print(f"{'PASS' if ok else 'FAIL'}  {name:32s} {hint}")
    import socket
    s = socket.socket(); s.settimeout(1)
    up = s.connect_ex(('127.0.0.1', 8766)) == 0; s.close()
    print(f"{'PASS' if up else 'INFO'}  {'VoxCPM2 server :8766':32s} {'running' if up else 'not running (start Start-Narration-Worker.cmd before vp voice)'}")


# ---------------------------------------------------------------- sources
def cmd_new_source(a):
    d = KNOW / a.title
    if d.exists():
        die(f'knowledge/{a.title} already exists. Knowledge is never overwritten; pick another title or edit it')
    if not re.fullmatch(r"[\w ().,'&+-]{3,90}", a.title):
        die('title: letters, digits, spaces and ().,\'&+- only')
    files, shas = [], []
    for f in a.file or []:
        p = Path(f).resolve()
        if not p.exists():
            die(f'file not found: {p}')
        if LIBRARY not in p.parents:
            LIBRARY.mkdir(exist_ok=True)
            dest = LIBRARY / p.name
            if dest.exists():
                die(f'{dest} already exists in the library')
            shutil.copy2(p, dest)                         # copy, never move the user's original
            print(f'copied original into the library: {dest}')
            p = dest
        files.append(p.relative_to(WORKSPACE).as_posix()); shas.append(sha(p)[:16])
    shutil.copytree(TEMPLATE_SRC, d)
    mapping = {'__TITLE__': a.title, '__TYPE__': a.type, '__AUTHOR__': a.author or 'TODO',
               '__FILES__': ', '.join(f'`{f}`' for f in files) or '—', '__URLS__': ', '.join(a.url or []) or '—',
               '__SHA__': ', '.join(shas) or '—', '__AUDIENCE__': a.audience,
               '__PAGERULE__': 'Page rule: TODO (run vp.py extract)' if a.type in ('book', 'pdf') else 'Page rule: n/a',
               '__DATE__': TODAY}
    for p in d.rglob('*.md'):
        p.write_text(fill(p.read_text(encoding='utf-8'), mapping), encoding='utf-8')
    (d / 'extracted').mkdir()
    (d / 'source.json').write_text(json.dumps(dict(title=a.title, type=a.type, author=a.author, files=files, urls=a.url or [],
                                                  audience=a.audience, added=TODAY), ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'created knowledge/{a.title}/ from the template. Next: vp.py extract "{a.title}"')
    sync_knowledge()


def pdf_extract(pdf, out):
    from pypdf import PdfReader
    r = PdfReader(str(pdf))
    pages = out / 'pages'; pages.mkdir(parents=True, exist_ok=True)
    printed = {}
    for i, pg in enumerate(r.pages, 1):
        t = pg.extract_text() or ''
        (pages / f'p{i:04d}.txt').write_text(t, encoding='utf-8')
        lines = [l.strip() for l in t.splitlines() if l.strip()]
        for cand in (lines[:2] + lines[-2:]):
            m = re.fullmatch(r'(\d{1,4})(?:\s+.*)?|.*\s(\d{1,4})', cand)
            n = next((g for g in (m.groups() if m else ()) if g), None)
            if n and 0 < int(n) <= len(r.pages):
                printed[i] = int(n); break
    toc = []
    def walk(items, depth=0):
        for it in items:
            if isinstance(it, list):
                walk(it, depth + 1)
            else:
                try:
                    toc.append(dict(title=it.title, pdfPage=r.get_destination_page_number(it) + 1, depth=depth))
                except Exception:
                    pass
    walk(r.outline)
    (out / 'toc.json').write_text(json.dumps(toc, ensure_ascii=False, indent=1), encoding='utf-8')
    from collections import Counter
    offs = Counter(i - n for i, n in printed.items())
    best, votes = offs.most_common(1)[0] if offs else (None, 0)
    checks = [i for i, n in printed.items() if i - n == best][:3]
    (out / 'page-offset.json').write_text(json.dumps(dict(offset=best, votes=votes, pagesWithNumbers=len(printed),
                                                         examplePdfPages=checks), indent=1), encoding='utf-8')
    return len(r.pages), len(toc), best, votes, checks


def _extract(a):
    d = source_dir(a.title)
    meta = json.loads((d / 'source.json').read_text(encoding='utf-8'))
    out = d / 'extracted'; out.mkdir(exist_ok=True)
    for f in meta.get('files', []):
        p = WORKSPACE / f
        if p.suffix.lower() == '.pdf':
            n, t, off, votes, ex = pdf_extract(p, out)
            print(f'{p.name}: {n} pages -> extracted/pages/, {t} TOC entries -> toc.json')
            if off is not None:
                rule = f'PDF page = book page + {off}'
                print(f'page offset guess: {rule} ({votes} pages agree; verify on PDF pages {ex})')
                for md in (d / 'SOURCE.md', d / 'chapters-and-lessons.md'):
                    md.write_text(md.read_text(encoding='utf-8').replace('Page rule: TODO (run vp.py extract)', f'Page rule: {rule} (auto-detected; verify on 3 pages)'), encoding='utf-8')
        elif p.suffix.lower() in ('.mp4', '.mkv', '.mov', '.webm', '.mp3', '.wav', '.m4a'):
            transcribe(p, out)
        else:
            print(f'skipped {p.name}: unknown type (copy its text into extracted/ by hand)')
    for u in meta.get('urls', []):
        if re.search(r'(youtube\.com|youtu\.be|vimeo\.com)', u):
            vdl = out / 'video'; vdl.mkdir(exist_ok=True)
            run([sys.executable, '-m', 'yt_dlp', '--skip-download', '--write-info-json', '--write-subs', '--write-auto-subs',
                 '--sub-langs', 'en.*,km.*', '--convert-subs', 'srt', '-o', str(vdl / '%(id)s.%(ext)s'), u])
            print('captions -> extracted/video/ (no captions? download audio with yt-dlp -x and run extract again on the file)')
        else:
            web_capture(u, out)


def transcribe(p, out):
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        die('local audio/video needs faster-whisper: python -m pip install --user faster-whisper (then rerun extract)')
    import os
    model = WhisperModel(os.environ.get('VP_WHISPER_MODEL', 'small'), device='cpu', compute_type='int8')   # first run downloads the model
    segs, info = model.transcribe(str(p), vad_filter=True)
    def ts(x):
        ms = int(x * 1000); return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
    lines, txt = [], []
    for i, s in enumerate(segs, 1):
        lines.append(f'{i}\n{ts(s.start)} --> {ts(s.end)}\n{s.text.strip()}\n'); txt.append(f'[{ts(s.start)[:8]}] {s.text.strip()}')
    (out / f'{p.stem}.transcript.srt').write_text('\n'.join(lines), encoding='utf-8')
    (out / f'{p.stem}.transcript.txt').write_text('\n'.join(txt), encoding='utf-8')
    print(f'transcribed {p.name} ({info.language}) -> extracted/{p.stem}.transcript.srt  (machine transcript: check names and numbers)')


def web_capture(url, out):
    from playwright.sync_api import sync_playwright
    w = out / 'web'; w.mkdir(exist_ok=True)
    name = re.sub(r'[^a-z0-9]+', '-', url.lower().split('//')[-1])[:70].strip('-')
    with sync_playwright() as pw:
        b = pw.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 1600})
        pg.goto(url, wait_until='networkidle', timeout=60000)
        main = pg.locator('article, main').first
        text = main.inner_text() if main.count() else pg.inner_text('body')
        title = pg.title()
        pg.screenshot(path=str(w / f'{name}.png'), full_page=False); b.close()
    (w / f'{name}.txt').write_text(f'URL: {url}\nTitle: {title}\nAccessed: {TODAY}\n\n{text}', encoding='utf-8')
    print(f'web text -> extracted/web/{name}.txt ({len(text)} chars)')


# ---------------------------------------------------------------- videos
def cmd_extract(a):
    _extract(a)
    sync_knowledge()


def cmd_new_video(a):
    src = source_dir(a.source)
    m = re.fullmatch(r'([0-9]+|[A-Za-z])\.([0-9]+)', a.number)
    if not m:
        die('--number like 7.1 (or A.1 for appendices)')
    ch, part = m.groups()
    chn = str(9 + ord(ch.upper()) - ord('A') + 1) if ch.isalpha() else ch   # appendix A=10, B=11 ... (worker needs digits)
    topic = re.sub(r'[^a-z0-9]+', '-', a.topic.lower()).strip('-')
    slug = f'lesson-{chn}-{part}-{topic}'
    d = vdir(slug)
    pascal = ''.join(w.capitalize() for w in re.split(r'[^A-Za-z0-9]+', a.title) if w)[:40]
    comp = f'Lesson{ch.upper()}{part}{pascal}'
    for p in (d, PROJECT / 'out' / slug, PROJECT / 'src' / f'index-{slug}.ts', PROJECT / 'src' / f'Root{comp}.tsx'):
        if p.exists():
            die(f'{p} already exists; finished or in-progress videos are never overwritten (choose another --topic)')
    mapping = {'__SLUG__': slug, '__COMP__': comp, '__TITLE__': a.title, '__LESSON__': f'Lesson {ch.upper()}.{part}',
               '__SOURCE__': a.source, '__DATE__': TODAY, '__TOPLABEL__': f'LESSON {ch.upper()}.{part} · {a.title.upper()}'[:60]}
    d.mkdir(parents=True)
    for t in ('plan.py', 'narration-script.json', 'Video.tsx', 'SCENE-PLAN.md', 'sources.md', 'image-plan.json', 'sfx-cues.json'):
        (d / t).write_text(fill((TEMPLATE_VID / t).read_text(encoding='utf-8'), mapping), encoding='utf-8')
    (PROJECT / 'src' / f'index-{slug}.ts').write_text(fill((TEMPLATE_VID / 'index.ts').read_text(encoding='utf-8'), mapping), encoding='utf-8')
    (PROJECT / 'src' / f'Root{comp}.tsx').write_text(fill((TEMPLATE_VID / 'Root.tsx').read_text(encoding='utf-8'), mapping), encoding='utf-8')
    order = src / 'videos' / 'LESSON-ORDER.md'
    if order.exists() and '<!-- vp:rows -->' in order.read_text(encoding='utf-8'):
        t = order.read_text(encoding='utf-8')
        n = t.count('| lesson-') + 1
        row = f'| {n} | {ch.upper()}.{part} | {a.title} | `{slug}` | `{comp}` | TODO | lessons/L{n:02d}-{ch.upper()}.{part}-{topic}/ |\n'
        order.write_text(t.replace('<!-- vp:rows -->', row + '<!-- vp:rows -->'), encoding='utf-8')
        print(f'added row {n} to {order.relative_to(WORKSPACE)}')
    write_draft(slug)
    print(f'scaffolded {slug} (composition {comp}). Next: write narration-script.json, plan.py, Video.tsx; then vp.py stills {slug}')


def write_draft(slug):
    d = vdir(slug)
    tl = d / 'timeline.json'
    if tl.exists() and any(i['kind'] == 'say' for i in json.loads(tl.read_text(encoding='utf-8'))['items']):
        die('timeline is already voiced; draft would discard measured timing')
    lines = {l['id']: l['text'] for l in json.loads((d / 'narration-script.json').read_text(encoding='utf-8'))['lines']}
    items, start = [], 0
    for iid, kind, ref, scene, pose, effect in runpy.run_path(str(d / 'plan.py'))['PLAN']:
        text = lines.get(ref, '') if kind == 'say' else ''
        dur = max(90, math.ceil(len(text) / 11 * 30)) if kind == 'say' else round(ref * 30)   # ~11 Khmer chars/s estimate
        items.append(dict(id=iid, kind='line' if kind == 'say' else 'hold', text=text, startFrame=start, durationFrames=dur,
                          speechFrames=dur - 6 if kind == 'say' else 0, scene=scene, pose=pose, effect=effect))
        start += dur
    total = start + 45
    tl.write_text(json.dumps(dict(id=slug, fps=30, width=1080, height=1920, durationInFrames=total, draft=True, items=items),
                             ensure_ascii=False, indent=1), encoding='utf-8')
    pres = PROJECT / 'public' / 'presenter' / slug / 'presenter-poses-v2.png'
    pres.parent.mkdir(parents=True, exist_ok=True)
    if not pres.exists():
        shutil.copyfile(PROJECT / 'public' / 'presenter' / 'presenter-poses-v2.png', pres)
    audio = PROJECT / 'public' / 'audio' / slug / 'narration.wav'
    if not audio.exists() or json.loads(tl.read_text(encoding='utf-8')).get('draft'):
        audio.parent.mkdir(parents=True, exist_ok=True)
        with wave.open(str(audio), 'wb') as w:
            w.setparams((1, 2, 48000, 0, 'NONE', 'not compressed')); w.writeframes(bytes(total * 1600 * 2))
    print(f'draft timeline: {total} frames ({total / 30:.1f} s estimated, silent)')


def cmd_draft(a):
    write_draft(a.slug)


def cmd_stills(a):
    d = vdir(a.slug)
    tl = json.loads((d / 'timeline.json').read_text(encoding='utf-8'))
    at = a.at or ','.join(f"{i['id']}+{min(i['durationFrames'] - 1, max(20, i['durationFrames'] // 2))}" for i in tl['items'])
    run(['node', 'scripts/video-method/vp-stills.mjs', a.slug, comp_of(a.slug), at])
    from PIL import Image, ImageDraw
    folder = PROJECT / 'out' / a.slug / 'review-stills'
    names = json.loads((folder / '_order.json').read_text())
    ims = [Image.open(folder / f'{n}.png').convert('RGB') for n in names]
    w, h = ims[0].size; cols = min(5, len(ims)); rows = math.ceil(len(ims) / cols)
    sheet = Image.new('RGB', (cols * w, rows * (h + 34)), '#111')
    dr = ImageDraw.Draw(sheet)
    for k, (n, im) in enumerate(zip(names, ims)):
        x, y = (k % cols) * w, (k // cols) * (h + 34)
        sheet.paste(im, (x, y + 34)); dr.text((x + 8, y + 8), n, fill='#fde047')
    sheet.save(folder / '_sheet.png')
    print(f'LOOK at {folder / "_sheet.png"} (overlaps, Khmer shaping, presenter clear of content) before going on')


def cmd_voice(a):
    d = vdir(a.slug)
    if not HARNESS_PY.exists():
        die(f'harness venv missing: {HARNESS_PY}')
    jobf = d / 'narration-job.json'
    if a.status:
        if not jobf.exists():
            die('no job submitted yet')
        job = json.loads(jobf.read_text(encoding='utf-8'))['job_id']
        code = f"import json;from harness.narration import status;print(json.dumps(status('{job}'),ensure_ascii=False,indent=1))"
        run([HARNESS_PY, '-B', '-c', code], cwd=HARNESS)
        return
    s = json.loads((d / 'narration-script.json').read_text(encoding='utf-8'))
    bad = [l['id'] for l in s['lines'] if 'TODO' in l['text']]
    long = [l['id'] for l in s['lines'] if len(l['text']) > 230]
    if bad:
        die(f'TODO left in lines {bad}')
    if long:
        die(f'lines {long} are too long for one phrase (worker limit 25.7 s); split them')
    plan_ids = {r for (_, k, r, *_x) in runpy.run_path(str(d / 'plan.py'))['PLAN'] if k == 'say'}
    missing = plan_ids - {l['id'] for l in s['lines']}
    if missing:
        die(f'plan.py references lines not in the script: {sorted(missing)}')
    code = f"import json;from harness.narration import submit;print(json.dumps(submit('{a.slug}'),ensure_ascii=False))"
    r = subprocess.run([str(HARNESS_PY), '-B', '-c', code], cwd=HARNESS, capture_output=True, text=True, encoding='utf-8')
    if r.returncode:
        die(r.stderr.strip().splitlines()[-1])
    job = json.loads(r.stdout.strip().splitlines()[-1])
    jobf.write_text(json.dumps(dict(job_id=job['job_id'], submitted=TODAY), indent=1), encoding='utf-8')
    print(json.dumps(job, ensure_ascii=False, indent=1))
    print('Queued. The worker must be running: D:/My Agent/multi-ai-harness/Start-Narration-Worker.cmd. '
          f'Check: vp.py voice {a.slug} --status ; when completed: vp.py assemble {a.slug}')


def speech_shape(x, spf):
    """Per video frame of one voiced line: where speech is (runs, for word-timed live captions) and how loud (env 0-9,
    for speech-reactive presenter motion). Frames relative to the line start. Pure function of the WAV: deterministic."""
    import numpy as np
    n = max(1, math.ceil(len(x) / spf))
    pad = np.zeros(n * spf); pad[:len(x)] = x
    db = 20 * np.log10(np.sqrt(np.mean(pad.reshape(n, spf) ** 2, axis=1)) + 1e-9)
    top = float(np.percentile(db, 95))
    on = db > top - 28
    runs, start = [], None
    for i, v in enumerate(list(on) + [False]):
        if v and start is None:
            start = i
        elif not v and start is not None:
            if runs and start - runs[-1][1] <= 4:          # bridge gaps <= 4 frames (~0.13 s): same breath
                runs[-1][1] = i
            else:
                runs.append([start, i])
            start = None
    runs = [r for r in runs if r[1] - r[0] >= 3] or [[0, n]]
    env = [int(v) for v in np.clip(np.round((db - (top - 30)) / 30 * 9), 0, 9)]
    return runs, env


def cmd_assemble(a):
    import numpy as np
    d = vdir(a.slug); P = runpy.run_path(str(d / 'plan.py'))
    FPS, SR = 30, 48000; SPF = SR // FPS; PAUSE = P.get('PAUSE', 0.16)
    chunks = PROJECT / 'public' / 'audio' / P['SRC'] / 'chunks'
    texts = {l['id']: l['text'] for l in json.loads((d / 'narration-script.json').read_text(encoding='utf-8'))['lines']}
    items, pieces, frame = [], [], 0
    for pid, kind, ref, scene, pose, effect in P['PLAN']:
        if kind == 'say':
            path = chunks / f'{ref}.wav'
            if not path.exists():
                die(f'missing {path} (narration not delivered yet: vp.py voice {a.slug} --status)')
            w = wave.open(str(path)); assert (w.getframerate(), w.getnchannels(), w.getsampwidth()) == (SR, 1, 2), path
            x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64)
            n = math.ceil((len(x) / SR + PAUSE) * FPS); buf = np.zeros(n * SPF); buf[:len(x)] = x
            runs, env = speech_shape(x, SPF)
            items.append(dict(id=pid, kind='say', source=f"{P['SRC']}/chunks/{ref}.wav", sourceSha256=sha(path), text=texts[ref],
                              scene=scene, pose=pose, effect=effect, startFrame=frame, speechFrames=math.ceil(len(x) / SR * FPS),
                              durationFrames=n, speechSeconds=round(len(x) / SR, 3), speechRuns=runs, env=env))
        else:
            n = round(ref * FPS); buf = np.zeros(n * SPF)
            items.append(dict(id=pid, kind='hold', scene=scene, pose=pose, effect=effect, startFrame=frame, durationFrames=n, text=''))
        pieces.append(buf); frame += n
    pieces.append(np.zeros(45 * SPF)); total = frame + 45
    x = np.concatenate(pieces); sp = np.concatenate([p for p, i in zip(pieces, items) if i['kind'] == 'say'])
    rms = np.sqrt(np.mean(sp[np.abs(sp) > 0] ** 2)); peak = np.max(np.abs(x))
    g = min(10 ** (-20 / 20) * 32768 / rms, 10 ** (-1.5 / 20) * 32767 / peak)
    y = np.clip(np.round(x * g), -32768, 32767).astype(np.int16)
    (PROJECT / 'public' / 'audio' / a.slug).mkdir(parents=True, exist_ok=True); (PROJECT / 'out' / a.slug).mkdir(parents=True, exist_ok=True)
    with wave.open(str(PROJECT / 'public' / 'audio' / a.slug / 'narration.wav'), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
    def ts(f):
        ms = round(f / FPS * 1000); return f'{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}'
    srt = [f"{k}\n{ts(i['startFrame'])} --> {ts(i['startFrame'] + i['speechFrames'])}\n{i['text']}\n"
           for k, i in enumerate((i for i in items if i['kind'] == 'say'), 1)]
    (d / 'timeline.json').write_text(json.dumps(dict(id=a.slug, fps=FPS, width=1080, height=1920, durationInFrames=total, gainLinear=round(g, 4),
        speechRmsDbfsAfterGain=round(20 * math.log10(rms * g / 32768), 2), peakDbfsAfterGain=round(20 * math.log10(peak * g / 32768), 2),
        items=items), ensure_ascii=False, indent=1), encoding='utf-8')
    (PROJECT / 'out' / a.slug / f'{a.slug}.srt').write_text('\n'.join(srt), encoding='utf-8')
    pres = PROJECT / 'public' / 'presenter' / a.slug / 'presenter-poses-v2.png'
    pres.parent.mkdir(parents=True, exist_ok=True)
    if not pres.exists():
        shutil.copyfile(PROJECT / 'public' / 'presenter' / 'presenter-poses-v2.png', pres)
    print(f'{a.slug}: {total} frames, {total / FPS:.2f} s, gain {g:.3f}. Next: vp.py stills {a.slug} (look), then vp.py export {a.slug}')


def cmd_images(a):
    run([sys.executable, 'scripts/video-method/image_review.py', a.slug])


def cmd_sfx(a):
    vdir(a.slug)
    run([sys.executable, 'scripts/video-method/sfx_cues.py', f'src/videos/{a.slug}/timeline.json', '--out', f'build/{a.slug}-sfx-draft.json'])
    print(f'Draft written to build/{a.slug}-sfx-draft.json. Copy only the cues you want into src/videos/{a.slug}/sfx-cues.json '
          '(title, scene changes, think ticks, quiz click, answer chime and image shutter are already automatic in Video.tsx).')


def find_pwsh():
    """PowerShell 7 on PATH, else the copy bundled with the Codex app, else Windows PowerShell 5.1."""
    import glob
    hits = [shutil.which('pwsh')] + sorted(glob.glob('C:/Program Files/WindowsApps/OpenAI.Codex*/dependencies/native/powershell/pwsh.exe'), reverse=True)
    if not any(hits) and shutil.which('powershell'):      # WindowsApps cannot be listed: ask Windows for the package path
        r = subprocess.run(['powershell', '-NoProfile', '-Command', "(Get-AppxPackage -Name '*Codex*').InstallLocation"],
                           capture_output=True, text=True)
        hits += [str(Path(loc.strip()) / 'dependencies/native/powershell/pwsh.exe') for loc in r.stdout.splitlines() if loc.strip()]
    for h in hits:
        if h and Path(h).exists():
            return h
    return shutil.which('powershell') or die('no PowerShell found for export-lesson.ps1')


def cmd_export(a):
    tl = json.loads((vdir(a.slug) / 'timeline.json').read_text(encoding='utf-8'))
    if tl.get('draft'):
        die('timeline is a silent draft; run vp.py voice + assemble first')
    shell = find_pwsh()
    run([shell, '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'scripts/video-method/export-lesson.ps1',
         '-Lesson', a.slug, '-Composition', comp_of(a.slug)])
    print(f'Next: vp.py qa {a.slug}, then look at out/{a.slug}/{a.slug}-encoded-effects-review.jpg')


def cmd_qa(a):
    o, d = PROJECT / 'out' / a.slug, vdir(a.slug)
    final = o / f'{a.slug}-final.mp4'
    if not final.exists():
        die(f'no final MP4 yet ({final})')
    cues = d / 'sfx-cues.json'
    r1 = subprocess.run([sys.executable, 'scripts/video-method/audio_qa.py', str(final), str(PROJECT / 'public/audio' / a.slug / 'narration.wav'),
                         str(d / 'timeline.json'), '--json', str(o / f'{a.slug}-audio-qa.json'),
                         *(['--cues', str(cues)] if cues.exists() else [])], cwd=PROJECT)
    r2 = subprocess.run([sys.executable, 'scripts/video-method/image_review.py', a.slug], cwd=PROJECT)
    print(f"\naudio QA: {'PASS' if r1.returncode == 0 else 'FAIL'} · image review: {'PASS' if r2.returncode == 0 else 'FAIL'}")
    if not cues.exists():
        print('No cue manifest found; review inline sound cues manually.')
    if r1.returncode or r2.returncode:
        raise SystemExit(1)
    sync_knowledge()


def sync_knowledge():
    """Refresh knowledge indexes + the vault Project Library mirror (never blocks the pipeline)."""
    r = subprocess.run([sys.executable, 'scripts/video-method/knowledge_sync.py'], cwd=PROJECT)
    if r.returncode:
        print('knowledge sync failed (pipeline result unchanged); rerun: vp.py knowledge')


def cmd_knowledge(a):
    run([sys.executable, 'scripts/video-method/knowledge_sync.py', *(['--dry-run'] if a.dry_run else [])])


def cmd_claims(a):
    import claims
    claims.show()


def cmd_claim(a):
    import claims
    claims.claim(a.slug, a.agent, a.stage, a.note or '')


def cmd_release(a):
    import claims
    claims.release(a.slug, a.agent, a.status, a.note or '')


GUARDED = ('draft', 'stills', 'voice', 'assemble', 'images', 'sfx', 'export')


def cmd_status(a):
    vids = sorted(p for p in (PROJECT / 'src' / 'videos').glob('lesson-*') if (p / 'narration-script.json').exists())
    vfolder = KNOW / (a.title or '') / 'videos'
    listed = ' '.join(f.read_text(encoding='utf-8', errors='ignore') for f in vfolder.glob('*.md')) if a.title and vfolder.is_dir() else ''
    rows = []
    for p in vids:
        s = json.loads((p / 'narration-script.json').read_text(encoding='utf-8'))
        if a.title and s.get('source') != a.title and p.name not in listed:   # older scripts lack 'source'
            continue
        s.setdefault('source', a.title or '?')
        slug = p.name; o = PROJECT / 'out' / slug
        tl = p / 'timeline.json'
        tlj = json.loads(tl.read_text(encoding='utf-8')) if tl.exists() else {}
        flags = dict(script='TODO' not in json.dumps(s, ensure_ascii=False), job=(p / 'narration-job.json').exists() or any((PROJECT / 'public' / 'audio' / f'{slug}-voiced' / 'chunks').glob('l*.wav')),
                     voiced=any(i.get('kind') == 'say' for i in tlj.get('items', [])), final=(o / f'{slug}-final.mp4').exists(),
                     audioQA=(o / f'{slug}-audio-qa.json').exists(), images=(o / f'{slug}-image-review.json').exists())
        rows.append((slug, s.get('source', '?'), flags))
    if not rows:
        print('no matching videos'); return
    print(f"{'slug':58s} {'source':28s} script job voiced final audioQA images")
    for slug, src, f in rows:
        print(f"{slug[:58]:58s} {src[:28]:28s} " + ' '.join(f"{'✓' if f[k] else '·':^{len(k)}}" for k in f))


# ---------------------------------------------------------------- local agents (Codex / Antigravity) on this laptop
TASKS = {
    'next-lesson': 'Make the next lesson video for the source "{source}". Read and follow: '
                   'D:/My Agent/video-generate/knowledge/{source}/videos/NEXT-LESSON-VIDEO-PROMPT.md . '
                   'Finish exactly ONE lesson completely (script, images, draft stills, voice via vp.py voice, assemble, export, QA, '
                   'DELIVERY.md, LESSON-ORDER row DONE, SESSION-MEMORY line), then stop and summarise.',
    'chapter7-next': 'Continue the book render queue. Read D:/My Agent/AGENTS.md, D:/My Agent/video-generate/VIDEO-METHOD.md and '
                     'D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/CHAPTER-7-RENDER-QUEUE.md . '
                     'Take the FIRST lesson in the queue that is not DONE (in book order) and finish it completely: wait for / check its '
                     'narration (python scripts/video-method/vp.py voice <slug> --status, or the harness status), assemble the measured '
                     'timeline (vp.py assemble <slug>), look at stills (vp.py stills <slug>), export (vp.py export <slug>), QA '
                     '(vp.py qa <slug> + encoded effects sheet), write DELIVERY.md, set the LESSON-ORDER and queue rows DONE, add a '
                     'SESSION-MEMORY.md line, and report on the matching harness task (task_report) if your mailbox tools are available. '
                     'Exactly one lesson, then stop and summarise runtime, frames, max sync offset and any issues.',
}


def agent_cmd(agent, prompt, full, last):
    if agent == 'codex':
        exe = next(iter(sorted(Path.home().glob('AppData/Local/OpenAI/Codex/bin/*/codex.exe'))), None) or shutil.which('codex')
        if not exe:
            die('codex.exe not found (install/open the Codex app once)')
        mode = ['--dangerously-bypass-approvals-and-sandbox'] if full else ['-s', 'workspace-write']
        return [str(exe), 'exec', '-C', str(PROJECT), '--skip-git-repo-check', '--add-dir', str(ROOT), *mode, '-o', str(last), prompt]
    if agent == 'antigravity':
        exe = shutil.which('agy') or die('agy (Antigravity CLI) not on PATH')
        return [exe, '-p', prompt, '--mode', 'accept-edits', '--add-dir', str(ROOT), *(['--dangerously-skip-permissions'] if full else [])]
    if agent == 'claude-code':
        # Claude Code CLI shipped inside the VS Code extension (newest version), or `claude` on PATH.
        exe = shutil.which('claude') or next(iter(sorted(Path.home().glob('.vscode/extensions/anthropic.claude-code-*/resources/native-binary/claude.exe'),
                                                        reverse=True)), None) or die('claude.exe not found (install the Claude Code VS Code extension)')
        # Default: edits allowed + only the commands the video pipeline needs (no deletes, no git push, no installs outside these).
        tools = ['Read', 'Edit', 'Write', 'Glob', 'Grep', 'WebFetch', 'WebSearch', 'Bash(python:*)', 'Bash(py:*)', 'Bash(node:*)', 'Bash(npx:*)',
                 'Bash(npm run:*)', 'Bash(ffmpeg:*)', 'Bash(ffprobe:*)', 'Bash(ls:*)', 'Bash(cat:*)', 'Bash(head:*)', 'Bash(tail:*)', 'Bash(grep:*)',
                 'Bash(find:*)', 'Bash(mkdir:*)', 'Bash(cp:*)', 'Bash(mv:*)', 'Bash(wc:*)', 'Bash(df:*)', 'Bash(pip install:*)']
        mode = ['--dangerously-skip-permissions'] if full else ['--permission-mode', 'acceptEdits', '--allowedTools', *tools]
        return [str(exe), '-p', prompt, '--output-format', 'text', '--add-dir', str(ROOT), *mode]
    die(f'unknown agent {agent}')


def cmd_agent(a):
    if a.task:
        if a.task == 'next-lesson' and not a.source:
            die('--task next-lesson needs --source "<Title>"')
        prompt = TASKS[a.task].format(source=a.source or '')
    elif a.prompt:
        prompt = a.prompt
    else:
        die('give a prompt or --task ' + '|'.join(TASKS))
    prompt += (' Work only inside D:/My Agent. Follow D:/My Agent/AGENTS.md rules: authorized voice only, never delete knowledge or '
               'finished videos, archive instead of deleting.')
    runs = PROJECT / 'build' / 'agent-runs'; runs.mkdir(parents=True, exist_ok=True)
    stamp = datetime.datetime.now().strftime('%Y%m%d-%H%M%S')
    log, last = runs / f'{stamp}-{a.agent}.log', runs / f'{stamp}-{a.agent}.last.txt'
    cmd = agent_cmd(a.agent, prompt, a.full, last)
    (runs / f'{stamp}-{a.agent}.prompt.txt').write_text(prompt, encoding='utf-8')
    print(f'{a.agent}: {"FULL access" if a.full else "workspace-write sandbox"} · log {log}')
    if a.detach:
        flags = 0x00000008 | 0x00000200 if sys.platform == 'win32' else 0           # DETACHED_PROCESS | NEW_PROCESS_GROUP
        with open(log, 'w', encoding='utf-8') as out:
            p = subprocess.Popen(cmd, cwd=PROJECT, stdout=out, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, creationflags=flags)
        (runs / f'{stamp}-{a.agent}.pid').write_text(str(p.pid))
        print(f'started in background (pid {p.pid}). Follow: Get-Content -Wait "{log}"   ·   list runs: vp.py agents')
        return
    lines = []
    with open(log, 'w', encoding='utf-8') as out:
        p = subprocess.Popen(cmd, cwd=PROJECT, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, text=True, encoding='utf-8', errors='replace')
        for line in p.stdout:
            out.write(line); print(line, end=''); lines.append(line)
        p.wait()
    if a.agent == 'claude-code' and not last.exists() and ''.join(lines).strip():
        last.write_text(''.join(lines), encoding='utf-8')          # `claude -p --output-format text` prints only the final message
    print(f'\n{a.agent} exited {p.returncode}. Final message: {last if last.exists() else log}')


def cmd_agents(a):
    runs = PROJECT / 'build' / 'agent-runs'
    for pid_file in sorted(runs.glob('*.pid')) if runs.exists() else []:
        pid = pid_file.read_text().strip()
        alive = subprocess.run(['tasklist', '/FI', f'PID eq {pid}'], capture_output=True, text=True).stdout.count(pid) > 0
        log = pid_file.with_suffix('.log'); tail = log.read_text(encoding='utf-8', errors='replace').strip().splitlines()[-1:] if log.exists() else []
        print(f"{pid_file.stem:32s} pid {pid:>6} {'RUNNING' if alive else 'finished'}  {tail[0][:90] if tail else ''}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='cmd', required=True)
    sub.add_parser('doctor')
    s = sub.add_parser('new-source'); s.add_argument('title'); s.add_argument('--type', required=True, choices=['book', 'pdf', 'video', 'web', 'topic'])
    s.add_argument('--file', action='append'); s.add_argument('--url', action='append'); s.add_argument('--author')
    s.add_argument('--audience', default='Cambodian learners (Khmer narration, English technical terms)')
    s = sub.add_parser('extract'); s.add_argument('title')
    s = sub.add_parser('new-video'); s.add_argument('--source', required=True); s.add_argument('--number', required=True)
    s.add_argument('--topic', required=True); s.add_argument('--title', required=True)
    for name in ('draft', 'assemble', 'images', 'sfx', 'export', 'qa'):
        sub.add_parser(name).add_argument('slug')
    s = sub.add_parser('stills'); s.add_argument('slug'); s.add_argument('--at')
    s = sub.add_parser('voice'); s.add_argument('slug'); s.add_argument('--status', action='store_true')
    s = sub.add_parser('status'); s.add_argument('title', nargs='?')
    s = sub.add_parser('agent'); s.add_argument('agent', choices=['codex', 'antigravity', 'claude-code']); s.add_argument('prompt', nargs='?')
    s.add_argument('--task', choices=list(TASKS)); s.add_argument('--source')
    s.add_argument('--full', action='store_true', help='no sandbox (needed if renders fail inside the sandbox)')
    s.add_argument('--detach', action='store_true', help='keep running after this terminal closes')
    sub.add_parser('agents')
    sub.add_parser('claims', help='who is doing which lesson (WORK-BOARD.md)')
    s = sub.add_parser('claim'); s.add_argument('slug'); s.add_argument('--agent'); s.add_argument('--stage', choices=['prep', 'production', 'full'], required=True); s.add_argument('--note')
    s = sub.add_parser('release'); s.add_argument('slug'); s.add_argument('--agent'); s.add_argument('--status', choices=['prep-done', 'done', 'abandoned'], required=True); s.add_argument('--note')
    s = sub.add_parser('knowledge', help='rebuild SOURCES-REGISTRY / MEDIA-LIBRARY and refresh the Obsidian Project Library mirror')
    s.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()
    if a.cmd in GUARDED:
        sys.path.insert(0, str(HERE))
        import claims
        claims.guard(a.slug)
    globals()['cmd_' + a.cmd.replace('-', '_')](a)


if __name__ == '__main__':
    main()
