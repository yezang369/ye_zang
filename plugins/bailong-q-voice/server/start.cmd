@echo off
setlocal
set "NODEBIN=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if not exist "%NODEBIN%" set "NODEBIN=node.exe"
"%NODEBIN%" "%~dp0main.cjs"
exit /b %errorlevel%
