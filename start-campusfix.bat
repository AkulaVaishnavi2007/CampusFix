@echo off
cd /d "%~dp0"
start "CampusFix Backend" powershell -NoExit -ExecutionPolicy Bypass -File "%~dp0start-backend.ps1"
timeout /t 20 /nobreak >nul
start "CampusFix Frontend" powershell -NoExit -ExecutionPolicy Bypass -File "%~dp0start-frontend.ps1"
timeout /t 6 /nobreak >nul
start http://localhost:5173
