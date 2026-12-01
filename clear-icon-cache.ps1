# SemVis UI - Windows 图标缓存清理脚本
# 运行后需要重新启动应用才能看到新图标

Write-Host "=== SemVis UI 图标缓存清理 ===" -ForegroundColor Cyan

# 1. 结束资源管理器
Write-Host "[1/4] 结束 Explorer 进程..." -ForegroundColor Yellow
Stop-Process -Name explorer -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 1

# 2. 删除图标缓存文件
Write-Host "[2/4] 删除图标缓存数据库..." -ForegroundColor Yellow
$cachePaths = @(
    "$env:LOCALAPPDATA\IconCache.db",
    "$env:LOCALAPPDATA\Microsoft\Windows\Explorer\iconcache_*.db",
    "$env:LOCALAPPDATA\Microsoft\Windows\Explorer\thumbcache_*.db"
)
foreach ($path in $cachePaths) {
    Remove-Item -Path $path -Force -ErrorAction SilentlyContinue
    if ($?) { Write-Host "  已删除: $path" -ForegroundColor Green }
}

# 3. 清理 Tauri 构建缓存
Write-Host "[3/4] 清理 Tauri 构建缓存..." -ForegroundColor Yellow
$tauriTarget = "f:\Java_Project\vin_mainCode\SemVis-UI\desktop\src-tauri\target"
if (Test-Path $tauriTarget) {
    Remove-Item -Path "$tauriTarget\debug" -Recurse -Force -ErrorAction SilentlyContinue
    Remove-Item -Path "$tauriTarget\release" -Recurse -Force -ErrorAction SilentlyContinue
    Write-Host "  已清理 target/debug 和 target/release" -ForegroundColor Green
}

# 4. 重启资源管理器
Write-Host "[4/4] 重启 Explorer 进程..." -ForegroundColor Yellow
Start-Process explorer

Write-Host "`n=== 清理完成 ===" -ForegroundColor Cyan
Write-Host "请重新运行 start-dev.cmd 启动应用，图标应该已更新。" -ForegroundColor Green
Write-Host "如果任务栏仍显示旧图标，请右键点击任务栏图标 -> 取消固定，然后重新固定。" -ForegroundColor Yellow
pause

