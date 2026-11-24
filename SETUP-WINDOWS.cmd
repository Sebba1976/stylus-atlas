@echo off
setlocal
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\setup-windows.ps1" %*
if errorlevel 1 (echo Setup failed. See errors above. & pause & exit /b 1)
echo Setup completed.
pause
