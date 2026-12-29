@echo off
setlocal
chcp 65001 >nul
set "NODEBIN=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if not exist "%NODEBIN%" set "NODEBIN=node.exe"
"%NODEBIN%" "%~dp0setup.cjs" --install
set "RESULT=%errorlevel%"
if not "%~1"=="--quiet" pause
exit /b %RESULT%
