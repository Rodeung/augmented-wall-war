@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 20 or newer is required. See README.md.
  pause
  exit /b 1
)
start "" "http://localhost:3000"
node server.mjs
pause
