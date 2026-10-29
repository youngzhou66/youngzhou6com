@echo off
title LOL Uploader - Package
cd /d "%~dp0.."

set SRC=tools\lol-uploader
set DIST=dist\uploader
set NODE_EXE=

rem 优先用系统 node 所在目录的 node.exe 做便携版
for %%i in (node.exe) do if not "%%~$PATH:i"=="" set NODE_EXE=%%~$PATH:i

if "%NODE_EXE%"=="" (
  echo   [!] 找不到 node.exe，便携版可能打不出来
)

echo [1/3] 准备目录...
if not exist %DIST% mkdir %DIST%

echo [2/3] 打包轻量版（需要对方装 Node）...
if exist %DIST%\stage-lite rmdir /s /q %DIST%\stage-lite
mkdir %DIST%\stage-lite\src
mkdir %DIST%\stage-lite\public
copy /y %SRC%\start.vbs %DIST%\stage-lite\ >nul
copy /y %SRC%\start.cmd %DIST%\stage-lite\ >nul
copy /y %SRC%\package.json %DIST%\stage-lite\ >nul
copy /y %SRC%\config.json %DIST%\stage-lite\ >nul
copy /y %SRC%\src\* %DIST%\stage-lite\src\ >nul
copy /y %SRC%\public\* %DIST%\stage-lite\public\ >nul
if exist %DIST%\README-给朋友.txt copy /y %DIST%\README-给朋友.txt %DIST%\stage-lite\README.txt >nul
if exist %DIST%\lol-uploader-lite.zip del /q %DIST%\lol-uploader-lite.zip
powershell -NoProfile -Command "Compress-Archive -Path '%DIST%\stage-lite\*' -DestinationPath '%DIST%\lol-uploader-lite.zip' -Force"

echo [3/3] 打包便携版（内置 node.exe，免安装）...
if exist %DIST%\stage-portable rmdir /s /q %DIST%\stage-portable
mkdir %DIST%\stage-portable\src
mkdir %DIST%\stage-portable\public
copy /y %SRC%\start.vbs %DIST%\stage-portable\ >nul
copy /y %SRC%\start.cmd %DIST%\stage-portable\ >nul
copy /y %SRC%\package.json %DIST%\stage-portable\ >nul
copy /y %SRC%\config.json %DIST%\stage-portable\ >nul
copy /y %SRC%\src\* %DIST%\stage-portable\src\ >nul
copy /y %SRC%\public\* %DIST%\stage-portable\public\ >nul
if exist %DIST%\README-给朋友.txt copy /y %DIST%\README-给朋友.txt %DIST%\stage-portable\README.txt >nul
if not "%NODE_EXE%"=="" copy /y "%NODE_EXE%" %DIST%\stage-portable\node.exe >nul
if exist %DIST%\lol-uploader-portable.zip del /q %DIST%\lol-uploader-portable.zip
powershell -NoProfile -Command "Compress-Archive -Path '%DIST%\stage-portable\*' -DestinationPath '%DIST%\lol-uploader-portable.zip' -Force"

rmdir /s /q %DIST%\stage-lite
rmdir /s /q %DIST%\stage-portable

echo.
echo   完成，产物在 %cd%\%DIST%
dir /b %DIST%\*.zip
echo.
start "" "%cd%\%DIST%"
pause
