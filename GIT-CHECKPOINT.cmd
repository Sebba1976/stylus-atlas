@echo off
setlocal
cd /d "%~dp0"
set /p COMMIT_MSG=Description of change to commit: 
if "%COMMIT_MSG%"=="" (echo Message is required. & exit /b 1)
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\git-checkpoint.ps1" -Message "%COMMIT_MSG%"
if errorlevel 1 (echo Checkpoint failed. & pause & exit /b 1)
pause
