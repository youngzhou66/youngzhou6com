@echo off
title LOL Match Uploader
cd /d "%~dp0"

echo.
echo   Starting... the browser will open in a few seconds.
echo.
echo   Keep this window open while using the tool.
echo   Close this window (or click Quit in the page) when you are done.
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
  echo   Failed to start. Common causes:
  echo     - Node.js not installed  ^(use the portable package^)
  echo     - The tool is already running  ^(click Quit in the page first^)
  echo.
  pause
)
