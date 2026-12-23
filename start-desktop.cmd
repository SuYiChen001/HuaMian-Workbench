@echo off
setlocal
set "ELECTRON_RUN_AS_NODE="
cd /d "%~dp0desktop"
start "" ".\node_modules\electron\dist\electron.exe" .
endlocal
