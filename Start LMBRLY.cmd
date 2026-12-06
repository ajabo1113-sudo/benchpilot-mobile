@echo off
set "SCRIPT=%~dp0Launch LMBRLY.ps1"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%SCRIPT%"
