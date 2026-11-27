@echo off
title Cloudflare 后端部署
cd /d "%~dp0"

echo ================================================
echo   战绩后端：登录 - 建表 - 部署
echo ================================================
echo.

echo [1/5] 登录 Cloudflare
echo   会打开浏览器，登录后点 "Allow" 授权
echo   如果浏览器没打开，把下面打印的链接复制到 Chrome
echo.
node node_modules\wrangler\bin\wrangler.js login
if errorlevel 1 goto failed

echo.
echo [2/5] 建表 002（BAN / 徽章）
echo   如果提示 duplicate column name: bans_json，说明字段早就建好了，属正常
node node_modules\wrangler\bin\wrangler.js d1 execute lol-stats --remote --file=./db/migrations/002_bans_badges.sql

echo.
echo [3/5] 建表 003（分组记录）
node node_modules\wrangler\bin\wrangler.js d1 execute lol-stats --remote --file=./db/migrations/003_group_sessions.sql

echo.
echo [4/5] 建表 004（分组里的英雄）
node node_modules\wrangler\bin\wrangler.js d1 execute lol-stats --remote --file=./db/migrations/004_group_champions.sql
if errorlevel 1 goto failed

echo.
echo [5/5] 部署 Worker
node node_modules\wrangler\bin\wrangler.js deploy
if errorlevel 1 goto failed

echo.
echo ================================================
echo   完成，后端已更新
echo ================================================
echo   验证：浏览器打开
echo   https://stats-api.youngzhou6.space/api/champion-stats?limit=1
echo   看到 ok:true 就说明新接口通了
echo.
pause
exit /b 0

:failed
echo.
echo   某一步失败了，把上面的红字发出来排查
echo   002/003 重复执行会提示 already exists，属正常
echo.
pause
exit /b 1