@echo off
chcp 65001 >nul
title 内战战绩上传工具
cd /d "%~dp0"

echo.
echo   正在启动，请稍等几秒...
echo   浏览器会自动打开，这个窗口不要关。
echo   用完直接关掉这个窗口，或者点页面右上角的「退出工具」。
echo.

if exist "%~dp0node.exe" goto portable

node src\server.mjs
goto end

:portable
"%~dp0node.exe" src\server.mjs
goto end

:end
if errorlevel 1 (
  echo.
  echo   启动失败。常见原因：
  echo     - 没装 Node.js（请用免安装版压缩包）
  echo     - 上次的工具还没退出，先点页面上的「退出工具」
  echo.
  pause
)
