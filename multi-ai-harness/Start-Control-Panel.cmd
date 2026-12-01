@echo off
setlocal
pushd "%~dp0"
".venv\Scripts\python.exe" -B -m harness.ui
popd
pause

