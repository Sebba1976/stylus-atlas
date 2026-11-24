@echo off
setlocal
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\github-setup.ps1" %*
if errorlevel 1 (echo GitHub setup failed. See errors above. & pause & exit /b 1)
pause
