@echo off
setlocal
cd /d "%~dp0" || goto :failed
where npm.cmd >nul 2>&1
if errorlevel 1 goto :failed
if not exist "node_modules\.bin\vite.cmd" (
  echo Installing website dependencies...
  call npm.cmd install
  if errorlevel 1 goto :failed
)
echo Starting Bookiloo website on port 3000...
call npm.cmd run dev -- --host 127.0.0.1 --port 3000 --strictPort
if errorlevel 1 goto :failed
echo Website stopped.
pause
exit /b 0
:failed
echo Website could not start. Check the error above.
pause
exit /b 1
