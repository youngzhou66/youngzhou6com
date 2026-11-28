@echo off
title LOL Smart Group - Release
cd /d "%~dp0"

echo.
echo ================================================
echo   构建发布包
echo ================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo   [X] 找不到 node，请先安装 Node.js
  pause
  exit /b 1
)

echo [1/4] 类型检查...
call npx tsc --noEmit
if errorlevel 1 (
  echo   [X] 类型检查失败，先修好再发版
  pause
  exit /b 1
)

echo [2/4] 跑测试...
call npm test
if errorlevel 1 (
  echo   [X] 测试没通过，先修好再发版
  pause
  exit /b 1
)

echo [3/4] 构建静态站点（后端地址读 .env.production）...
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\build-fonts.ps1
call npm run build
if errorlevel 1 (
  echo   [X] 构建失败
  pause
  exit /b 1
)

echo [4/4] 打包 out 为 zip...
if not exist dist mkdir dist
if exist dist\site.zip del /q dist\site.zip
powershell -NoProfile -ExecutionPolicy Bypass -File "scripts\make-site-zip.ps1"
if errorlevel 1 (
  echo   [X] 打包失败
  pause
  exit /b 1
)

echo.
echo ================================================
echo   完成
echo ================================================
echo.
echo   产物目录： %cd%\out
echo   压缩包：   %cd%\dist\site.zip
echo.
echo   下一步：把 out 目录（或 site.zip）传到 Cloudflare
echo   Workers ^& Pages - lol-group - New deployment
echo   详细步骤见 docs\DEPLOY.md
echo.
start "" "%cd%\dist"
pause
