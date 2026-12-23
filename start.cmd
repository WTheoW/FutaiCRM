@echo off
cd /d "%~dp0"
powershell -NoProfile -Command "if (Get-NetTCPConnection -State Listen -LocalPort 3100 -ErrorAction SilentlyContinue) {exit 0} else {exit 1}"
if not errorlevel 1 (
 start "" "http://127.0.0.1:3100"
 exit /b
)
start "" /b powershell -NoProfile -Command "Start-Sleep -Seconds 2; Start-Process 'http://127.0.0.1:3100'"
node server.cjs
pause
