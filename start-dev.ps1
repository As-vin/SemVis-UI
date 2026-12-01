# SemVis UI - One-click dev launcher
# Usage: .\start-dev.ps1

param(
    [switch]$Separate,
    [switch]$BackendOnly,
    [switch]$FrontendOnly
)

$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$DesktopDir = Join-Path $RootDir "desktop"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  SemVis UI Dev Launcher" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 1. Clean残留进程
Write-Host "[1/3] Cleaning残留 processes..." -ForegroundColor Yellow
$killed = $false

Get-Process -Name "semvis-ui" -ErrorAction SilentlyContinue | ForEach-Object {
    Write-Host "  Killing semvis-ui.exe (PID: $($_.Id))"
    Stop-Process -Id $_.Id -Force
    $killed = $true
}

Get-Process -Name "node" -ErrorAction SilentlyContinue | ForEach-Object {
    try {
        if ($_.CommandLine -like "*vite*" -or $_.CommandLine -like "*tauri*") {
            Write-Host "  Killing Node/Vite process (PID: $($_.Id))"
            Stop-Process -Id $_.Id -Force
            $killed = $true
        }
    } catch {}
}

if ($killed) { Start-Sleep -Seconds 2 }
Write-Host "  Done" -ForegroundColor Green
Write-Host ""

# 2. Check port
Write-Host "[2/3] Checking port 1420..." -ForegroundColor Yellow
try {
    $conn = Get-NetTCPConnection -LocalPort 1420 -ErrorAction Stop
    Write-Host "  Port 1420 occupied (PID: $($conn.OwningProcess))" -ForegroundColor Red
    Stop-Process -Id $conn.OwningProcess -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 1
    Write-Host "  Port freed" -ForegroundColor Green
} catch {
    Write-Host "  Port 1420 available" -ForegroundColor Green
}
Write-Host ""

# 3. Launch
Write-Host "[3/3] Starting dev server..." -ForegroundColor Yellow
Set-Location $DesktopDir
Write-Host "  Working dir: $DesktopDir" -ForegroundColor Gray
Write-Host ""

if ($Separate) {
    Write-Host "Mode: Separate windows" -ForegroundColor Magenta
    $frontendCmd = "Set-Location '$DesktopDir'; npx vite --host --port 1420; Read-Host 'Press Enter to exit'"
    Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendCmd -WindowStyle Normal
    Write-Host "  [Frontend] Vite started in new window" -ForegroundColor Green
    Start-Sleep -Seconds 3
    $backendCmd = "Set-Location '$RootDir'; cargo run --manifest-path desktop/src-tauri/Cargo.toml; Read-Host 'Press Enter to exit'"
    Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendCmd -WindowStyle Normal
    Write-Host "  [Backend] Rust/Cargo started in new window" -ForegroundColor Green
}
elseif ($BackendOnly) {
    Write-Host "Mode: Backend only" -ForegroundColor Magenta
    cargo run --manifest-path src-tauri/Cargo.toml
}
elseif ($FrontendOnly) {
    Write-Host "Mode: Frontend only" -ForegroundColor Magenta
    npx vite --host --port 1420
}
else {
    Write-Host "Mode: One-click launch (default)" -ForegroundColor Magenta
    Write-Host "  Frontend: http://localhost:1420/" -ForegroundColor Gray
    Write-Host "  Backend: cargo run" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Press Ctrl+C to stop all services" -ForegroundColor Yellow
    Write-Host ""
    npx tauri dev
}