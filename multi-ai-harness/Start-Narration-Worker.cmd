@echo off
setlocal
pushd "%~dp0"
".venv\Scripts\python.exe" -B -m harness.narration --auto-approve
popd
pause

