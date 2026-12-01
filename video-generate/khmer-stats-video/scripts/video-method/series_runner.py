"""Series runner: make every lesson of one source in order, one complete lesson after another, unattended.

Start:  double-click khmer-stats-video/Start-Series-Runner.cmd   (or: python scripts/video-method/series_runner.py --source "<Title>")
Stop:   Ctrl+C or close the window. The lesson in progress keeps its claim and files; the next start continues from it.

Each round takes the first row of `knowledge/<Title>/videos/LESSON-ORDER.md` (planned table) whose Status is not DONE,
runs `vp.py agent <agent>` with the next-lesson task (full pipeline: script, images, stills, voice, assemble, export,
QA, DELIVERY, DONE, release, knowledge) and checks the row afterwards. It stops instead of looping when:
  - the row is not DONE after the run (blocked, usage limit, crash): read the newest build/agent-runs/*.log
  - free space on the drive falls below --min-free-gb
  - every row is DONE
Script approval: only run this after the user gave standing approval for the series' Khmer scripts (recorded in
LESSON-ORDER.md). The scripts stay in each lesson folder for later review; pronunciation review stays pending.
The narration worker must be running (D:/My Agent/multi-ai-harness/Start-Narration-Worker.cmd) for the voice step.
"""
import argparse, os, re, shutil, subprocess, sys, time
from pathlib import Path

for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding='utf-8')
    except Exception:
        pass

HERE = Path(__file__).resolve().parent
PROJECT = HERE.parents[1]
KNOW = PROJECT.parent / 'knowledge'

EXTRA = (' UNATTENDED SERIES RUN: the user gave standing approval for this series\' Khmer scripts (see LESSON-ORDER.md), so do NOT '
         'stop to ask for script approval; keep the script in the lesson folder for later review. Do the planned lesson {num} '
         '"{title}" (--topic {topic}) exactly as planned in LESSON-PLANS.md. Claim it as claude-code; if Codex holds a stale claim '
         'on it, follow videos/HANDOFF-PREP.md step 2. Before voicing, check the narration worker is running (vp.py voice --status); '
         'if it is not, set the row Status to "BLOCKED: narration worker not running" and stop. If anything else prevents a '
         'complete lesson (missing LibreOffice for a render test, failing QA you cannot fix, a fact you cannot verify), set the '
         'planned row Status in LESSON-ORDER.md to "BLOCKED: <reason>" and stop. When done, the planned row Status must be DONE.')


def log(msg):
    print(time.strftime('%H:%M:%S'), msg, flush=True)


def next_row(order):
    for line in order.read_text(encoding='utf-8').splitlines():
        m = re.match(r'\|\s*(L\d+)\s*\|\s*([\d.]+)\s*\|\s*([^|]+?)\s*\|\s*([a-z0-9-]+)\s*\|.*\|\s*([^|]*?)\s*\|\s*$', line)
        if m and not m.group(5).upper().startswith('DONE'):
            return dict(id=m.group(1), num=m.group(2), title=m.group(3), topic=m.group(4), status=m.group(5))
    return None


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--source', default='AI Voice and Smart Slides')
    ap.add_argument('--agent', default='claude-code', choices=('claude-code', 'codex', 'antigravity'))
    ap.add_argument('--min-free-gb', type=float, default=1.5)
    ap.add_argument('--max-lessons', type=int, default=99)
    a = ap.parse_args()
    order = KNOW / a.source / 'videos' / 'LESSON-ORDER.md'
    if not order.exists():
        sys.exit(f'no {order}')
    # Claude Code in -p mode kills background shells 10 min after its last turn; a lesson render here takes 1-3 h.
    os.environ['CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS'] = str(5 * 3600 * 1000)
    log(f'series runner: "{a.source}" with {a.agent} (Ctrl+C to stop)')
    tries = {}
    for _ in range(a.max_lessons * 2):
        row = next_row(order)
        if not row:
            log('every lesson is DONE. Finished.'); return
        if row['status'].upper().startswith('BLOCKED'):
            log(f'{row["id"]} is {row["status"]}. Fix that, set the Status back to TODO, then start again.'); return
        free = shutil.disk_usage(PROJECT).free / 1e9
        if free < a.min_free_gb:
            log(f'only {free:.1f} GB free on the drive (need {a.min_free_gb}). Free space, then start again.'); return
        log(f'{row["id"]} {row["num"]} "{row["title"]}" ({row["status"]}): starting, {free:.1f} GB free')
        prompt = (f'Make the next lesson video for the source "{a.source}". Read and follow: '
                  f'D:/My Agent/video-generate/knowledge/{a.source}/videos/NEXT-LESSON-VIDEO-PROMPT.md . Finish exactly ONE lesson '
                  'completely (script, images, draft stills, voice via vp.py voice, assemble, export, QA incl. VIDEO-METHOD §10, '
                  'DELIVERY.md, LESSON-ORDER row DONE, SESSION-MEMORY line, vp.py release --status done, vp.py knowledge), then stop '
                  'and summarise. If earlier work on this lesson exists (script, voice, render segments), resume from it; do not redo finished steps. Run long renders (vp.py export) in the foreground or wait for them until they finish.' + EXTRA.format(**row))
        rc = subprocess.run([sys.executable, str(HERE / 'vp.py'), 'agent', a.agent, prompt], cwd=PROJECT).returncode
        after = next_row(order)
        if after and after['id'] == row['id'] and not after['status'].upper().startswith('BLOCKED') and tries.get(row['id'], 0) < 1:
            tries[row['id']] = 1
            log(f'{row["id"]} not DONE after the run (exit {rc}); resuming it once (finished steps and render segments are reused).')
            continue
        if after and after['id'] == row['id']:
            log(f'{row["id"]} is not DONE after the run (exit {rc}, status "{after["status"]}"). Stopping: read the newest '
                f'build/agent-runs/*-{a.agent}.log, fix, then start again.'); return
        log(f'{row["id"]} DONE.')
    log('reached --max-lessons; stopping.')


if __name__ == '__main__':
    main()
