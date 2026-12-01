@echo off
rem Makes every lesson of a series in order (one complete lesson after another) with Claude Code on this laptop.
rem Also start D:\My Agent\multi-ai-harness\Start-Narration-Worker.cmd (voice). Ctrl+C to stop. Details: scripts\video-method\series_runner.py
pushd "%~dp0"
python scripts\video-method\series_runner.py %*
popd
pause
