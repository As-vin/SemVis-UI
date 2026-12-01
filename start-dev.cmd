@echo off
chcp 65001 >nul
title SemVis UI Launcher
echo.
echo  ========================================
echo   SemVis UI Dev Launcher
echo  ========================================
echo.
echo  Options:
echo   [1] Launch both frontend and backend (default)
echo   [2] Separate windows
echo   [3] Frontend only (Vite)
echo   [4] Backend only (Rust)
echo.
set /p choice="Select [1-4]: "

cd /d "%~dp0"

if "%choice%"=="2" (
    powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0start-dev.ps1" -Separate
) else if "%choice%"=="3" (
    powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0start-dev.ps1" -FrontendOnly
) else if "%choice%"=="4" (
    powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0start-dev.ps1" -BackendOnly
) else (
    powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0start-dev.ps1"
)

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Launch failed with code %errorlevel%
    pause
    exit /b %errorlevel%
)

echo.
pause
