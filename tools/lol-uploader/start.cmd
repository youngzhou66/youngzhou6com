@echo off
cd /d "%~dp0"

rem Portable package: node.exe sits next to this file
if exist "%~dp0node.exe" goto portable

where node >nul 2>nul
if errorlevel 1 goto nonode

node src\server.mjs
goto end

:portable
"%~dp0node.exe" src\server.mjs
goto end

:nonode
echo.
echo   Node.js not found.
echo   Install it from https://nodejs.org  (LTS version), or use the portable package.
echo.
pause
exit /b 1

:end
if errorlevel 1 pause
