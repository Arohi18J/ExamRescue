@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo ExamRescue needs Node.js. Install it from the page that opens now, then double-click this file again.
  start "" https://nodejs.org
  pause
  exit /b 1
)
if not exist node_modules (
  echo First start: getting everything ready. This takes a few minutes.
  call npm install || (pause & exit /b 1)
)
rem If a new version was unpacked next to the old one, keep using the AI key.
if not exist .env.local if exist ..\.env.local copy ..\.env.local .env.local >nul
rem Build again after an update: version.txt comes with the files, built.txt remembers what was built.
fc version.txt .next\built.txt >nul 2>nul
if errorlevel 1 (
  echo Getting this version ready. This takes a minute or two.
  call npm install || (pause & exit /b 1)
  call npm run build || (pause & exit /b 1)
  copy /y version.txt .next\built.txt >nul
)
echo Opening http://localhost:3000. Keep this window open while you use the app.
start "" /b cmd /c "timeout /t 4 /nobreak >nul & start http://localhost:3000"
call npm start
pause
