@echo off
cd /d "%~dp0"

echo Starting the CampusFix backend...
start "CampusFix Backend" powershell -NoExit -ExecutionPolicy Bypass -File "%~dp0start-backend.ps1"
echo Type your MySQL password in the backend window, then wait here.

set tries=0
:waitbackend
set /a tries+=1
if %tries% gtr 60 goto failed
powershell -NoProfile -Command "if (Test-NetConnection localhost -Port 8080 -InformationLevel Quiet -WarningAction SilentlyContinue) { exit 0 } else { exit 1 }"
if not errorlevel 1 goto ready
timeout /t 3 /nobreak >nul
goto waitbackend

:failed
echo The backend did not start within 3 minutes. Check the backend window for errors.
pause
exit /b 1

:ready
echo Backend is ready. Starting the website...
start "CampusFix Frontend" powershell -NoExit -ExecutionPolicy Bypass -File "%~dp0start-frontend.ps1"
timeout /t 8 /nobreak >nul
start http://localhost:5173