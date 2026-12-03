@echo off
setlocal
cd /d "%~dp0"
start "Bookiloo Backend" "%ComSpec%" /d /c call "%~dp0Start_Backend.cmd"
start "Bookiloo Website" "%ComSpec%" /d /c call "%~dp0Start_Website.cmd"
echo Both Bookiloo server windows are opening.
echo First run may install dependencies using the Internet.
echo When BOTH servers are ready, open http://localhost:3000/login
echo Keep both server windows open. This launcher is local testing only.
pause
