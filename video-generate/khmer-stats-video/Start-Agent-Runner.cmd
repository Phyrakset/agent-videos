@echo off
rem Opt-in: lets Claude Desktop (or any agent) hand tasks to Codex / Antigravity on this laptop via the harness mailbox.
rem Keep this window open while you want requests processed. Ctrl+C to stop. Details: scripts\video-method\agent_runner.py
pushd "%~dp0"
python scripts\video-method\agent_runner.py %*
popd
pause
