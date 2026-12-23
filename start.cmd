@echo off
cd /d "%~dp0"
echo Futai CRM http://127.0.0.1:8000
call npm.cmd run build
if errorlevel 1 goto failed
call npm.cmd start
if not errorlevel 1 exit /b
:failed
echo Check README.md for setup instructions.
pause
