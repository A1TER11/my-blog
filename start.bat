@echo off
setlocal
cd /d "%~dp0"

echo Starting my-blog...
echo Backend:  http://localhost:3000
echo Frontend: http://localhost:5173
echo.

start "my-blog backend" cmd /k "cd /d %~dp0backend && npm.cmd run dev"
start "my-blog frontend" cmd /k "cd /d %~dp0frontend && npm.cmd run dev"

echo Started. Two command windows were opened.
echo Close them manually or run stop.bat to stop services by port.
pause
