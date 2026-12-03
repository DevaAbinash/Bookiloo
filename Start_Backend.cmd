@echo off
setlocal
cd /d "%~dp0backend" || goto :failed
set "BOOKILOO_DEV_MODE=1"
rem Prototype only: use synthetic documents and review AI results.
set "BOOKILOO_AI_AUTO_APPROVE=1"
set "BOOKILOO_ADMIN_USERNAME=admin"
set "BOOKILOO_ADMIN_PASSWORD=admin12345678"
set "BOOKILOO_RESET_ADMIN_PASSWORD=1"
set "BOOKILOO_FRONTEND_URL=http://localhost:3000"
set "BOOKILOO_COOKIE_SECURE=0"
if not exist ".venv\Scripts\python.exe" (
  echo Creating Python environment...
  py -m venv .venv
  if errorlevel 1 goto :failed
)
.venv\Scripts\python.exe -c "import fastapi, uvicorn, pymupdf, httpx, multipart" >nul 2>&1
if errorlevel 1 (
  echo Installing Python dependencies...
  .venv\Scripts\python.exe -m pip install -r requirements.txt
  if errorlevel 1 goto :failed
)
echo Starting Bookiloo API on port 8000 for local testing only...
.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000
if errorlevel 1 goto :failed
echo Backend stopped.
pause
exit /b 0
:failed
echo Backend could not start. Check the error above.
pause
exit /b 1
