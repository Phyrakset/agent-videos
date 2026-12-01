"""Lesson claims: stop two agents (Claude, Codex, Antigravity, ...) from doing the same work.

Board (human-readable, regenerated on every change): video-generate/WORK-BOARD.md
Data:                                                 video-generate/WORK-CLAIMS.json

    vp.py claims                                          show the board
    vp.py claim <slug> --agent claude --stage prep --note "real images + visual kit"
    vp.py release <slug> --agent claude --status prep-done --note "ready for voice/render"

Stages:   prep (research, script check, image plan, real images, visual kit, scene code, silent stills)
          production (voice, assemble, export, QA, clips, delivery)   ·   full (both)
Statuses on release: prep-done (next agent does only production), done, abandoned.

Rules (AGENTS.md): look at the board before starting a lesson; claim it first; never work on a lesson
another agent holds; release with a status and a note when you stop. vp.py refuses to change a lesson
claimed by another agent (set VP_AGENT=<name> in your shell, or pass --agent where available).
A claim older than 12 hours is shown as STALE: ask the user before taking it over.
"""
import datetime, json, os, sys
from pathlib import Path

WORKSPACE = Path(__file__).resolve().parents[3]          # video-generate
DATA = WORKSPACE / 'WORK-CLAIMS.json'
BOARD = WORKSPACE / 'WORK-BOARD.md'
STAGES = ('prep', 'production', 'full')
STALE_H = 12


def now():
    return datetime.datetime.now().replace(microsecond=0)


def load():
    return json.loads(DATA.read_text(encoding='utf-8')) if DATA.exists() else {'active': {}, 'history': []}


def save(d):
    DATA.write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding='utf-8')
    write_board(d)


def me(explicit=None):
    return (explicit or os.environ.get('VP_AGENT') or 'unknown').strip().lower()


def stale(c):
    return now() - datetime.datetime.fromisoformat(c['since']) > datetime.timedelta(hours=STALE_H)


def write_board(d):
    lines = ['# Work board: who is doing which lesson', '',
             'Read this before starting any lesson. Claim first (`vp.py claim <slug> --agent <you> --stage prep|production|full`), '
             'never work on a lesson another agent holds, release with a status when you stop (`vp.py release ...`). '
             'Generated from WORK-CLAIMS.json by vp.py: do not edit by hand.', '',
             '## Active claims', '']
    if d['active']:
        lines += ['| Lesson | Agent | Stage | Since | Note |', '|---|---|---|---|---|']
        for slug, c in sorted(d['active'].items()):
            lines.append(f"| `{slug}` | {c['agent']} | {c['stage']} | {c['since']}{' **STALE**' if stale(c) else ''} | {c.get('note', '')} |")
    else:
        lines.append('None.')
    done = [h for h in d['history'] if h.get('status') == 'prep-done' and h['slug'] not in d['active']]
    latest = {}
    for h in d['history']:
        latest[h['slug']] = h
    ready = [h for s, h in sorted(latest.items()) if h.get('status') == 'prep-done' and s not in d['active']]
    lines += ['', '## Prepared, waiting for production (do NOT redo prep: only voice, assemble, export, QA, delivery)', '']
    lines += [f"- `{h['slug']}`: prep by {h['agent']} on {h['at']}. {h.get('note', '')}" for h in ready] or ['None.']
    lines += ['', '## Recent history', '']
    lines += [f"- {h['at']} · {h['agent']} · `{h['slug']}` · {h['event']}{(' → ' + h['status']) if h.get('status') else ''} · {h.get('note', '')}"
              for h in d['history'][-25:][::-1]] or ['None.']
    BOARD.write_text('\n'.join(lines) + '\n', encoding='utf-8')


def claim(slug, agent, stage, note=''):
    agent = me(agent)
    if agent == 'unknown':
        sys.exit('say who you are: --agent claude|codex|antigravity (or set VP_AGENT)')
    if stage not in STAGES:
        sys.exit(f'stage must be one of {STAGES}')
    d = load()
    c = d['active'].get(slug)
    if c and c['agent'] != agent:
        sys.exit(f"{slug} is claimed by {c['agent']} ({c['stage']}) since {c['since']}{' [STALE: ask the user]' if stale(c) else ''}: "
                 'pick another lesson')
    d['active'][slug] = {'agent': agent, 'stage': stage, 'since': now().isoformat(), 'note': note}
    d['history'].append({'at': now().isoformat(), 'agent': agent, 'slug': slug, 'event': f'claim {stage}', 'note': note})
    save(d)
    print(f'{agent} claimed {slug} ({stage}). Board: {BOARD}')


def release(slug, agent, status, note=''):
    agent = me(agent)
    d = load()
    c = d['active'].get(slug)
    if not c:
        sys.exit(f'{slug} has no active claim')
    if c['agent'] != agent:
        sys.exit(f"{slug} is held by {c['agent']}, not {agent}")
    del d['active'][slug]
    d['history'].append({'at': now().isoformat(), 'agent': agent, 'slug': slug, 'event': f"release {c['stage']}", 'status': status, 'note': note})
    save(d)
    print(f'{agent} released {slug} → {status}. Board: {BOARD}')


def guard(slug, agent=None):
    """Called by vp.py before any command that changes a lesson."""
    c = load()['active'].get(slug)
    who = me(agent)
    if c and c['agent'] != who:
        sys.exit(f"STOP: {slug} is claimed by {c['agent']} for {c['stage']} since {c['since']} ({c.get('note', '')}). "
                 f"You are '{who}' (set VP_AGENT). Pick another lesson, or wait until it is released. See {BOARD}")


def show():
    d = load()
    write_board(d)
    print(BOARD.read_text(encoding='utf-8'))
