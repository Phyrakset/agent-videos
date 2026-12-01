"""Supervise the authorized AVSS queue on this laptop; no startup registration.

Never changes lesson content. Restarts a stopped queue up to three times per
lesson, preserving logs and queue files, and verifies all 22 final deliveries.
"""
import datetime
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import time

PROJECT = Path(__file__).resolve().parents[2]
BUILD = PROJECT / 'build'
ORDER = PROJECT.parent / 'knowledge/AI Voice and Smart Slides/videos/LESSON-ORDER.md'
ENV = dict(os.environ, VP_AGENT='codex', PYTHONIOENCODING='utf-8', LESSON_RENDER_CONCURRENCY='1')
LOG = BUILD / 'avss-watchdog-status.md'


def log(message):
    line = f'- {datetime.datetime.now().isoformat(timespec="seconds")} · {message}\n'
    with LOG.open('a', encoding='utf-8') as fh:
        fh.write(line)
    print(line.rstrip(), flush=True)


def processes():
    script = "Get-CimInstance Win32_Process | Where-Object {$_.Name -match '^(python|node)(\\.exe)?$'} | Select-Object ProcessId,CommandLine | ConvertTo-Json -Compress"
    result = subprocess.run(['powershell', '-NoProfile', '-Command', script], capture_output=True, text=True, check=True)
    data = json.loads(result.stdout or '[]')
    return data if isinstance(data, list) else [data]


def matching(procs, pattern):
    return [p for p in procs if re.search(pattern, p.get('CommandLine') or '')]


def lessons():
    text = ORDER.read_text(encoding='utf-8')
    rows = [line.split('|') for line in text.splitlines() if re.match(r'\| \d+ \| \d+\.\d+ \|', line)]
    result = [(row[2].strip(), row[4].strip().strip('`'), row[6].strip()) for row in rows]
    if len(result) != 22 or len({r[1] for r in result}) != 22:
        raise RuntimeError('Expected exactly 22 unique scaffolded AVSS lessons')
    return result


def backup(path):
    dest = PROJECT / '_archive' / (datetime.datetime.now().strftime('%Y%m%d-%H%M%S-%f') + '-avss-watchdog')
    dest.mkdir(parents=True)
    shutil.copy2(path, dest / path.name)
    (dest / 'MANIFEST.txt').write_text(f'Backup before queue recovery: {path}\n', encoding='utf-8')


def mark_done(rows):
    path = BUILD / 'avss-queue.txt'
    old = path.read_text(encoding='utf-8-sig')
    done = {slug for _, slug, state in rows if state == 'DONE'}
    new = '\n'.join('# done ' + line if line.strip() in done else line for line in old.splitlines()) + '\n'
    if new != old:
        backup(path)
        path.write_text(new, encoding='utf-8')


def verify_all(rows):
    if any(state != 'DONE' for _, _, state in rows):
        return False
    master = [line.split('|') for line in ORDER.read_text(encoding='utf-8').splitlines() if re.match(r'\| L\d+ \|', line)]
    if len(master) != 22 or any(row[-2].strip() != 'DONE' for row in master):
        raise RuntimeError('Master lesson order does not show all 22 DONE')
    report = ['# AI Voice and Smart Slides · all 22 deliveries verified', '']
    for number, slug, _ in rows:
        out = PROJECT / 'out' / slug
        final = out / f'{slug}-final.mp4'
        val = json.loads((out / f'{slug}-validation.json').read_text(encoding='utf-8'))
        qa = json.loads((out / f'{slug}-audio-qa.json').read_text(encoding='utf-8'))
        if not final.is_file() or final.stat().st_size == 0 or qa.get('status') == 'FAIL':
            raise RuntimeError(f'{slug}: missing final or failed audio QA')
        with final.open('rb') as fh:
            digest = hashlib.file_digest(fh, 'sha256').hexdigest()
        if digest != val['exports'][0]['sha256']:
            raise RuntimeError(f'{slug}: final hash differs from validation')
        if abs(val['maxAbsoluteSyncMs']) > 1000 / 30:
            raise RuntimeError(f'{slug}: sync outside one frame')
        report.append(f'- {number}: [{slug}](<{final.as_posix()}>)')
    report += ['', 'Pending human review: Khmer pronunciation, physical phone playback, and encoded visual review where listed in each validation receipt.', '']
    subprocess.run([sys.executable, 'scripts/video-method/vp.py', 'knowledge'], cwd=PROJECT, env=ENV, check=True)
    (BUILD / 'avss-completion-report.md').write_text('\n'.join(report), encoding='utf-8')
    return True


def main():
    attempts = {}
    log('Watchdog started: sequential queue recovery and final 22-video verification')
    while True:
        procs = processes()
        if len(matching(procs, r'avss_watchdog\.py')) > 1:
            raise RuntimeError('Duplicate watchdog detected; exiting without touching production')
        queues = matching(procs, r'avss_queue\.py')
        renders = matching(procs, r'render-lesson-segments\.mjs')
        rows = lessons()
        if all(state == 'DONE' for _, _, state in rows) and not renders:
            if verify_all(rows):
                mark_done(rows)
                for proc in queues:
                    subprocess.run(['taskkill', '/F', '/PID', str(proc['ProcessId'])], check=True, capture_output=True)
                log('COMPLETE: 22/22 final videos and validation hashes verified; knowledge refreshed; queue stopped')
                return
        if not queues and not renders:
            slug = next(s for _, s, state in rows if state != 'DONE')
            attempts[slug] = attempts.get(slug, 0) + 1
            if attempts[slug] > 3:
                raise RuntimeError(f'{slug}: three queue recoveries exhausted; inspect queue logs')
            mark_done(rows)
            for name in ['avss-queue.out.log', 'avss-queue.err.log']:
                path = BUILD / name
                if path.exists():
                    backup(path)
            # Check again immediately before starting a new queue.
            current = processes()
            if matching(current, r'avss_queue\.py|render-lesson-segments\.mjs'):
                continue
            with (BUILD / 'avss-queue.out.log').open('w', encoding='utf-8') as stdout, (BUILD / 'avss-queue.err.log').open('w', encoding='utf-8') as stderr:
                proc = subprocess.Popen([sys.executable, '-u', 'scripts/video-method/avss_queue.py'], cwd=PROJECT, env=ENV, stdout=stdout, stderr=stderr, creationflags=subprocess.CREATE_NO_WINDOW)
            log(f'{slug}: restarted queue PID {proc.pid}, recovery {attempts[slug]}/3')
        # The worker is normally present while its synthesis server starts lazily.
        if not matching(procs, r'-m harness\.narration.*--auto-approve'):
            worker = PROJECT.parents[1] / 'multi-ai-harness'
            subprocess.Popen([str(worker / '.venv/Scripts/python.exe'), '-B', '-m', 'harness.narration', '--auto-approve'], cwd=worker, env=ENV, creationflags=subprocess.CREATE_NO_WINDOW)
            log('Restarted missing authorized narration worker')
        time.sleep(60)


if __name__ == '__main__':
    try:
        main()
    except Exception as exc:
        log(f'ATTENTION: {exc}')
        raise
