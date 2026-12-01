"""Opt-in local agent runner: lets any agent (e.g. Claude Desktop in a cloud session, which has no laptop shell)
ask Codex or Antigravity to do work on this laptop through the harness mailbox.

Start:  double-click khmer-stats-video/Start-Agent-Runner.cmd   (or: python scripts/video-method/agent_runner.py)
Stop:   Ctrl+C or close the window. Nothing runs while it is closed; tasks simply wait in the mailbox.

Loop (every 30 s): for recipients codex / antigravity in project video-generate, take the oldest task in state
'queued', claim it (task_claim), run that agent unattended via `vp.py agent` with the task's objective + context,
then report the agent's final message (task_report: completed, or blocked if it failed). One task at a time.

Options
  --adopt REQUEST_ID ...   also take over tasks already 'running' under that request id (claimed by an idle desktop
                           session that never finished, e.g. ch7-l72-render). Use only when no other session works on it.
  --agents codex,antigravity,claude-code   which recipients to serve (default all three)
  --full-antigravity       let Antigravity run terminal commands without prompts (its auto mode is not available on
                           this account); Codex always runs in its workspace-write sandbox
  --once                   process at most one task, then exit
Requests are a local, trusted channel (same model as the narration worker). Do not expose the mailbox remotely.
"""
import argparse, json, re, subprocess, sys, time
from pathlib import Path

for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding='utf-8')
    except Exception:
        pass

HERE = Path(__file__).resolve().parent
PROJECT = HERE.parents[1]
ROOT = PROJECT.parents[1]
HARNESS = ROOT / 'multi-ai-harness'
sys.path.insert(0, str(HARNESS))
from harness.mailbox import Mailbox  # noqa: E402

RUNS = PROJECT / 'build' / 'agent-runs'


def log(msg):
    print(time.strftime('%H:%M:%S'), msg, flush=True)


def next_task(agent, adopt):
    mb = Mailbox(agent)
    with mb.connect() as db:
        row = db.execute("SELECT * FROM agent_tasks WHERE recipient=? AND state='queued' ORDER BY updated_at LIMIT 1", (agent,)).fetchone()
        if row is None and adopt:
            q = ','.join('?' * len(adopt))
            row = db.execute(f"SELECT * FROM agent_tasks WHERE recipient=? AND state='running' AND request_id IN ({q}) "
                             "ORDER BY updated_at LIMIT 1", (agent, *adopt)).fetchone()
    return mb, (dict(row) if row else None)


def run_task(mb, agent, task, full_agy):
    if task['state'] == 'queued':
        mb.call('task_claim', {'task_id': task['id']})
    prompt = (f"Harness task {task['request_id']} from {task['sender']} (task id {task['id']}).\n"
              f"Objective: {task['objective']}\nContext: {task['context']}\n"
              "Do the work completely on this laptop, verify it, and end with a short report: what was done, files/links, "
              "QA results, anything not completed. The runner posts your final message back to the sender.")
    cmd = [sys.executable if Path(sys.executable).exists() else 'python', str(HERE / 'vp.py'), 'agent', agent, prompt]
    if agent == 'antigravity' and full_agy:
        cmd.append('--full')
    before = set(RUNS.glob(f'*-{agent}.*')) if RUNS.exists() else set()
    log(f'{agent} ← {task["request_id"]}: started')
    rc = subprocess.run(cmd, cwd=PROJECT).returncode
    new = sorted(set(RUNS.glob(f'*-{agent}.*')) - before)
    last = next((p for p in new if p.name.endswith('.last.txt')), None)
    logf = next((p for p in new if p.suffix == '.log'), None)
    text = last.read_text(encoding='utf-8', errors='replace') if last and last.exists() else \
        '\n'.join(logf.read_text(encoding='utf-8', errors='replace').splitlines()[-25:]) if logf else '(no output)'
    # Exit code 0 is not enough: an agent that hits its usage limit or stops without a final message also exits 0.
    tail = logf.read_text(encoding='utf-8', errors='replace')[-6000:] if logf and logf.exists() else ''
    reason = ('agent usage limit reached (see log; retry after the reset time it gives, or send the task to another agent)'
              if re.search(r"hit your usage limit|usage limit reached|limit will reset|rate limit (?:exceeded|reached)|insufficient_quota", tail, re.I) else
              'agent ended without a final report (work may be partial; check the log and the lesson files)'
              if rc == 0 and not (last and last.exists() and last.read_text(encoding='utf-8', errors='replace').strip()) else '')
    state = 'completed' if rc == 0 and not reason else 'blocked'
    result = f"{state} by {agent} via agent_runner (exit {rc}){': ' + reason if reason else ''}. Log: {logf}\n{text}"[:1500]
    mb.call('task_report', {'task_id': task['id'], 'state': state, 'result': result})
    log(f'{agent} → {task["request_id"]}: {state}')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--agents', default='codex,antigravity,claude-code')
    ap.add_argument('--adopt', nargs='*', default=[])
    ap.add_argument('--full-antigravity', action='store_true')
    ap.add_argument('--once', action='store_true')
    a = ap.parse_args()
    agents = [x for x in a.agents.split(',') if x in ('codex', 'antigravity', 'claude-code')]
    log(f'agent runner serving {agents} for project video-generate (Ctrl+C to stop)')
    while True:
        did = False
        for agent in agents:
            mb, task = next_task(agent, a.adopt)
            if task:
                try:
                    run_task(mb, agent, task, a.full_antigravity)
                except Exception as e:                      # never crash the loop; report and continue
                    log(f'error on {task["request_id"]}: {e}')
                    try:
                        mb.call('task_report', {'task_id': task['id'], 'state': 'blocked', 'result': f'agent_runner error: {e}'[:1500]})
                    except Exception:
                        pass
                did = True
                if a.once:
                    return
        if not did:
            time.sleep(30)


if __name__ == '__main__':
    main()
