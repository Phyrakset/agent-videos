"""AI Voice and Smart Slides · production queue (deterministic, no LLM): takes PREPARED lessons in order and runs
voice -> assemble -> stills -> export -> qa, one step at a time so voicing and rendering never compete for the CPU.

Start (detached):  python scripts/video-method/avss_queue.py            (reads build/avss-queue.txt, one slug per line)
Status:            build/avss-queue-status.md   (one line per step; the agent closes out each lesson: DELIVERY, DONE, release)
Add a lesson:      append its slug to build/avss-queue.txt (only after its script, Video.tsx, images and stills are checked)
Stops on the first failure (written to the status file). Re-run to continue: finished steps are skipped.
The narration worker must be running (D:/My Agent/multi-ai-harness/Start-Narration-Worker.cmd).
"""
import json, os, socket, subprocess, sys, time
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROJECT = HERE.parents[1]
QUEUE = PROJECT / 'build' / 'avss-queue.txt'
STATUS = PROJECT / 'build' / 'avss-queue-status.md'
ENV = dict(os.environ, VP_AGENT=os.environ.get('VP_AGENT', 'claude-code'), PYTHONIOENCODING='utf-8')


def log(msg):
    line = f"{time.strftime('%Y-%m-%d %H:%M')} · {msg}"
    print(line, flush=True)
    with STATUS.open('a', encoding='utf-8') as fh:
        fh.write(f'- {line}\n')


def vp(*args, capture=False):
    r = subprocess.run([sys.executable, str(HERE / 'vp.py'), *args], cwd=PROJECT, env=ENV,
                       capture_output=capture, text=True, encoding='utf-8', errors='replace')
    return r if capture else r.returncode


def voice_info(slug):
    r = vp('voice', slug, '--status', capture=True)
    try:
        return json.loads(r.stdout[:r.stdout.rindex('}') + 1])
    except Exception:
        return {}


def voice_state(slug):
    return voice_info(slug).get('state', 'none')


def voice_port_busy():
    """Another agent (e.g. Antigravity's own synthesis script) may hold the shared VoxCPM2 server on port 8766."""
    try:
        with socket.create_connection(('127.0.0.1', 8766), timeout=0.5):
            return True
    except OSError:
        return False


def wait_voice_free(slug):
    if voice_port_busy() and voice_state(slug) not in ('queued', 'running'):
        log(f'{slug}: voice server busy (another agent is voicing), waiting')
        while voice_port_busy() and voice_state(slug) not in ('queued', 'running'):
            time.sleep(60)


def voice_retry(slug):
    """A job id is a hash of script + voice profile, so resubmitting returns the same failed job: use the harness retry."""
    job = voice_info(slug).get('job_id')
    harness = PROJECT.parents[1] / 'multi-ai-harness'
    subprocess.run([str(harness / '.venv' / 'Scripts' / 'python.exe'), '-B', '-m', 'harness.narration', '--retry', job], cwd=harness, env=ENV)


def export_running(slug):
    r = subprocess.run(['powershell', '-NoProfile', '-Command',
                        f"(Get-CimInstance Win32_Process | ?{{$_.CommandLine -match '(render-lesson-segments.mjs \\S+ |export-lesson.ps1.*){slug}'}}).Count"],
                       capture_output=True, text=True)
    return (r.stdout.strip() or '0') != '0'



def disk_guard(slug, need_gb=3.0):
    """Renders copy public/ (~1.5 GB) into build/lesson-render-temp; crashed renders leave those copies behind and fill D:.
    Before an export: remove stale temp copies (only when no render is running), then require free space."""
    import shutil as _sh
    tmp = PROJECT / 'build' / 'lesson-render-temp'
    if tmp.exists() and not any(export_running(s) for s in [slug]):
        r = subprocess.run(['powershell', '-NoProfile', '-Command',
                            "(Get-CimInstance Win32_Process | ?{$_.CommandLine -match 'render-lesson-segments'}).Count"], capture_output=True, text=True)
        if (r.stdout.strip() or '0') == '0':
            for d in tmp.iterdir():
                _sh.rmtree(d, ignore_errors=True)
    free = _sh.disk_usage(PROJECT).free / 1e9
    if free < need_gb:
        raise RuntimeError(f'low disk: {free:.1f} GB free on the project drive (need {need_gb} GB) - free space, then restart the queue')
    log(f'{slug}: disk check ok ({free:.1f} GB free)')

from avss_closeout import closeout  # noqa: E402  (DELIVERY.md, DONE, release, knowledge)


def produce(slug):
    out = PROJECT / 'out' / slug
    final = out / f'{slug}-final.mp4'
    if export_running(slug):
        log(f'{slug}: an export is already running, waiting for it')
        while export_running(slug):
            time.sleep(120)
    if not final.exists():
        tl = json.loads((PROJECT / 'src' / 'videos' / slug / 'timeline.json').read_text(encoding='utf-8'))
        if tl.get('draft'):
            st = voice_state(slug)
            for attempt in range(5):
                if st != 'completed':
                    wait_voice_free(slug)
                    if st == 'failed':
                        log(f'{slug}: voice retry of the failed job (attempt {attempt + 1})')
                        voice_retry(slug)
                    elif st not in ('queued', 'running'):
                        log(f'{slug}: voice submitted (attempt {attempt + 1})')
                        vp('voice', slug, capture=True)
                    while (st := voice_state(slug)) in ('queued', 'running', 'none', 'unknown'):
                        time.sleep(60)
                if st == 'completed':
                    break
                log(f'{slug}: voice {st}')
            if st != 'completed':
                raise RuntimeError('voice failed 5 times (narration worker running? voice server shared with another agent?)')
            log(f'{slug}: voice completed')
            if vp('assemble', slug):
                raise RuntimeError('assemble failed')
            log(f'{slug}: assembled')
            vp('stills', slug)
            log(f'{slug}: stills -> out/{slug}/review-stills/_sheet.png')
        disk_guard(slug)
        for attempt in range(3):  # a headless-browser crash ("Target closed") is usually transient: retry from cached segments
            if not vp('export', slug):
                break
            log(f'{slug}: export failed (attempt {attempt + 1}), retrying in 2 min')
            time.sleep(120)
        else:
            raise RuntimeError('export failed 3 times')
        log(f'{slug}: exported')
    rc = vp('qa', slug)
    qa = out / f'{slug}-audio-qa.json'
    lufs = json.loads(qa.read_text(encoding='utf-8')).get('loudness', {}).get('integratedLufs') if qa.exists() else None
    if lufs is not None and lufs < -20:
        log(f'{slug}: loudness {lufs} LUFS below -20, applying the suggested mux gain (remux_gain.py)')
        rc = subprocess.run([sys.executable, str(HERE / 'remux_gain.py'), slug], cwd=PROJECT, env=ENV).returncode
        lufs = json.loads(qa.read_text(encoding='utf-8')).get('loudness', {}).get('integratedLufs') if qa.exists() else None
    log(f'{slug}: QA {"PASS" if rc == 0 else "FAIL"} (loudness {lufs} LUFS)')
    if rc != 0:
        raise RuntimeError('QA failed - left for review')
    closeout(slug, log)


def main():
    STATUS.parent.mkdir(parents=True, exist_ok=True)
    log('queue started')
    done = set()
    while True:
        slugs = [s.strip() for s in QUEUE.read_text(encoding='utf-8-sig').splitlines() if s.strip() and not s.startswith('#')] if QUEUE.exists() else []
        todo = [s for s in slugs if s not in done]
        if not todo:
            time.sleep(300)          # wait for the agent to append the next prepared lesson
            continue
        slug = todo[0]
        try:
            produce(slug)
        except Exception as e:
            log(f'{slug}: STOPPED - {e}')
            return
        done.add(slug)


if __name__ == '__main__':
    main()
