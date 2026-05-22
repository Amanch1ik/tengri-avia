@echo off
chcp 65001 >nul
cd /d "%~dp0"

py "%~dp0run.py"
if %errorlevel% neq 0 (
    python "%~dp0run.py"
)
pause
