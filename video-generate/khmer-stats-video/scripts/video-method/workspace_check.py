"""Check that every project under D:/My Agent and every agent/skill file points at things that really exist.

    python scripts/video-method/workspace_check.py        (also run by: vp.py doctor)

Checks
  1. Path references in instruction/skill/README files (AGENTS.md, CLAUDE.md, GEMINI.md, SKILL.md, references/*.md,
     VIDEO-METHOD.md, knowledge prompts, harness README, vault project notes) resolve to real files or folders.
  2. Skill discovery links (.agents/skills, .claude/skills) at each level resolve to the ONE real skill folder.
  3. Harness wiring: projects.json workspace/memory/vault paths, narration worker WORKSPACE + approved voice profile hash.
  4. Commands named in docs exist: vp.py sub-commands and npm scripts.
Exit 1 if anything is broken. Fix the reference or the file, never by deleting knowledge.
"""
import hashlib, json, re, sys
from pathlib import Path

for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding='utf-8')
    except Exception:
        pass

HERE = Path(__file__).resolve().parent
PROJECT = HERE.parents[1]
WS = PROJECT.parent
ROOT = WS.parent
SKILL = PROJECT / '.agents' / 'skills' / 'khmer-presenter-video'
HARNESS = ROOT / 'multi-ai-harness'
VAULT = ROOT / 'AI-Shared-Brain'
problems, notes = [], []
KNOWN_MISSING = {'tap.wav': 'old tap click, missing since before 2026-11-22; only older Statistics compositions use it (SFX library has click)'}


def bad(msg):
    problems.append(msg)


DOCS = [ROOT / n for n in ('AGENTS.md', 'CLAUDE.md', 'GEMINI.md')]
DOCS += [WS / n for n in ('AGENTS.md', 'CLAUDE.md', 'GEMINI.md', 'VIDEO-METHOD.md')]
DOCS += [PROJECT / n for n in ('AGENTS.md', 'CLAUDE.md', 'GEMINI.md', 'NEXT-VIDEO-PROMPT.txt')]
DOCS += sorted(SKILL.parent.glob('*/SKILL.md')) + sorted((SKILL / 'references').glob('*.md'))
DOCS += [WS / 'knowledge' / n for n in ('README.md', 'NEW-BOOK-VIDEO-PIPELINE.md')]
DOCS += sorted((WS / 'knowledge' / '_TEMPLATE').rglob('*.md'))
DOCS += sorted(p for p in (WS / 'knowledge').glob('*/SOURCE.md'))
DOCS += sorted(p for p in (WS / 'knowledge').glob('*/videos/NEXT-LESSON-VIDEO-PROMPT.md'))
DOCS += [HERE / 'README.md', HARNESS / 'README.md']
DOCS += sorted((VAULT / 'Projects').glob('*/*.md'))

BASES_FOR = lambda f: [f.parent, ROOT, WS, PROJECT, SKILL, SKILL / 'references', WS / 'knowledge', HERE, HARNESS, VAULT]
TOKEN = re.compile(r'`([^`\n]{3,160})`|\]\(([^)\s]+)\)')
SKIP = re.compile(r'[<>\[\]{}*|$]|TODO|__[A-Z]+__|\bLNN\b|\bNN\b|<slug>|example\.com|^https?:|^[a-z]+:$|\.\.\.|…')
PATHLIKE = re.compile(r'^[\w ./()&+\'-]+\.(md|py|mjs|ps1|ts|tsx|json|txt|cmd|png|pdf|wav|mp3|yaml)$|^[\w ./()&+\'-]+/$|^[\w.()&+\'-]+(/[\w .()&+\'-]+)+$')


# Names that commands CREATE (documented as outputs, so they may not exist yet) and module paths.
GENERATED = {'extracted', 'extracted/', 'extracted/pages/', 'extracted/pages/pNNNN.txt', 'toc.json', 'page-offset.json',
             'extracted/video/', 'extracted/web/', 'harness.narration.submit/status', 'MANIFEST.md', 'audio-qa.json', 'sources.json',
             'build/tools-selftest/', 'build/tools-selftest/_sheet.png', '_sheet.png', 'src/videos/lesson-1-1-short-topic/'}
SKIPDIRS = {'node_modules', '.venv', '.git', 'narration-jobs', '__pycache__', 'build', '.obsidian'}
INDEX_NAMES, INDEX_PATHS = set(), []
for p in ROOT.rglob('*'):
    if SKIPDIRS & set(p.parts) or 'VoxCPM' in p.parts[len(ROOT.parts):len(ROOT.parts) + 1]:
        continue
    INDEX_NAMES.add(p.name)
    INDEX_PATHS.append(p.relative_to(ROOT).as_posix())


def indexed(s):
    s = s.rstrip('/')
    if '/' not in s:
        return s in INDEX_NAMES
    return any(x == s or x.endswith('/' + s) for x in INDEX_PATHS)


def resolve(raw, f):
    if raw.strip() in GENERATED or raw.strip().rstrip('/') in GENERATED:
        return True
    s = raw.strip().strip('"').replace('\\', '/')
    s = re.sub(r'^D:/My Agent/', '', s)
    s = s.split('#')[0].split(' (')[0].strip()
    s = re.sub(r'%20', ' ', s)
    if not s:
        return True
    p = Path(s)
    if p.is_absolute():
        return p.exists()
    cands = [b / s for b in BASES_FOR(f)] + [ROOT / s]
    return any(c.exists() for c in cands) or indexed(s)


for f in DOCS:
    if not f.exists():
        bad(f'missing instruction file: {f}')
        continue
    text = f.read_text(encoding='utf-8', errors='ignore')
    in_code = False
    for ln, line in enumerate(text.splitlines(), 1):
        if line.strip().startswith('```'):
            in_code = not in_code
            continue
        if in_code:
            continue
        for m in TOKEN.finditer(line):
            raw = m.group(1) or m.group(2)
            if raw.startswith('-') or SKIP.search(raw) or ' ' in raw.strip() and not re.search(r'\.(md|pdf|cmd|py)$', raw.strip()):
                continue
            if not PATHLIKE.match(raw.strip()):
                continue
            if raw.startswith(('npm ', 'python ', 'node ')):
                continue
            if raw.strip() in KNOWN_MISSING:
                notes.append(f'known gap: {raw.strip()} ({KNOWN_MISSING[raw.strip()]})') if not any(raw.strip() in n for n in notes) else None
                continue
            if not resolve(raw, f):
                bad(f'{f.relative_to(ROOT)}:{ln}: points to missing `{raw}`')

# 2. skill links: every skill in the real skills folder must be a link (not a copy) in every agent's skill folder
SKILLS_SRC = SKILL.parent
# Claude (.claude/skills) and Codex (.agents/skills, ~/.codex/skills) follow junctions. Antigravity does NOT follow
# junctions: it loads the real folder through ~/.gemini/config/skills.json (checked below).
LINK_DIRS = [WS / '.agents' / 'skills', PROJECT / '.claude' / 'skills', WS / '.claude' / 'skills',
             ROOT / '.agents' / 'skills', ROOT / '.claude' / 'skills', Path.home() / '.codex' / 'skills']
agy_cfg = Path.home() / '.gemini' / 'config' / 'skills.json'
try:
    declared = [Path(e['path'].replace('~', str(Path.home()), 1)).resolve() for e in json.loads(agy_cfg.read_text(encoding='utf-8')).get('entries', [])]
except Exception:
    declared = []
if SKILL.parent.resolve() not in declared:
    bad(f'Antigravity cannot see the skills: add {{"entries":[{{"path":"{SKILL.parent.as_posix()}"}}]}} to {agy_cfg}')
else:
    notes.append('Antigravity loads the skills folder via ~/.gemini/config/skills.json')
for skill in sorted(d for d in SKILLS_SRC.iterdir() if (d / 'SKILL.md').exists()):
    real = skill.resolve()
    head = (skill / 'SKILL.md').read_text(encoding='utf-8').splitlines()[:2]
    if head != ['---', f'name: {skill.name}']:
        bad(f'{skill.name}/SKILL.md must start with front matter "name: {skill.name}"')
    for link_dir in LINK_DIRS:
        p = link_dir / skill.name
        if not p.exists():
            bad(f'skill {skill.name} not discoverable from {link_dir} (create a junction to {real})')
        elif p.resolve() != real:
            bad(f'{p} is a separate copy, not a link to {real} (copies drift)')
    notes.append(f'skill {skill.name}: linked in {len(LINK_DIRS)} Claude/Codex skill folders')

# 3. harness wiring
pj = HARNESS / 'projects.json'
if pj.exists():
    cfg = json.loads(pj.read_text(encoding='utf-8')).get('projects', {}).get('video-generate', {})
    for k in ('workspace', 'memory', 'vault'):
        if not cfg.get(k) or not Path(cfg[k]).exists():
            bad(f'multi-ai-harness/projects.json video-generate.{k} -> missing {cfg.get(k)}')
else:
    bad('multi-ai-harness/projects.json missing')
nar = HARNESS / 'harness' / 'narration.py'
if nar.exists():
    t = nar.read_text(encoding='utf-8')
    if 'ROOT.parent / "video-generate" / "khmer-stats-video"' not in t:
        bad('harness narration WORKSPACE no longer points at video-generate/khmer-stats-video')
    m = re.search(r'APPROVED_PROFILE = "([0-9a-f]{64})"', t)
    prof = PROJECT / 'private' / 'voice' / 'profile.json'
    local_ok = PROJECT / 'private' / 'voice' / 'local-approved-profile.sha256'
    if m and prof.exists():
        actual_sha = hashlib.sha256(prof.read_bytes()).hexdigest()
        local_sha = local_ok.read_text(encoding='utf-8').strip().lower() if local_ok.is_file() else ''
        if actual_sha != m.group(1) and actual_sha != local_sha:
            bad('private/voice/profile.json changed: harness auto-approval will refuse narration until the profile is re-reviewed (or run setup-machine.py --bootstrap-voice)')
    if 'lesson-[0-9]+-[0-9]+-' in t:
        notes.append('narration worker slug rule lesson-<n>-<n>-<topic> matches vp.py')
else:
    bad('multi-ai-harness/harness/narration.py missing')
if not (VAULT / 'Projects' / 'video-generate').exists():
    bad('AI-Shared-Brain/Projects/video-generate missing')

# 4. commands named in docs
vp = (HERE / 'vp.py').read_text(encoding='utf-8')
subs = set(re.findall(r"cmd_([a-z_]+)\(", vp))
pkg = json.loads((PROJECT / 'package.json').read_text(encoding='utf-8'))['scripts']
for f in DOCS:
    if not f.exists():
        continue
    t = f.read_text(encoding='utf-8', errors='ignore')
    for c in set(re.findall(r'vp\.py ([a-z][a-z-]+)', t)):
        if c.replace('-', '_') not in subs:
            bad(f'{f.relative_to(ROOT)} mentions unknown command `vp.py {c}`')
    for c in set(re.findall(r'npm run ([a-z][\w:-]+)', t)):
        if c not in pkg:
            bad(f'{f.relative_to(ROOT)} mentions missing npm script `npm run {c}`')

print(f'checked {sum(1 for f in DOCS if f.exists())} instruction/skill files across {ROOT}')
for n in notes:
    print('OK   ', n)
for p in problems:
    print('FIX  ', p)
print('PASS: all references, skill links, harness wiring and commands resolve' if not problems else f'{len(problems)} problem(s)')
sys.exit(1 if problems else 0)
