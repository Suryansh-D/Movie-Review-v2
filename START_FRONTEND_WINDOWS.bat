@echo off
echo ====================================
echo Starting Movie Review Frontend...
echo ====================================
echo.

cd mobile

echo Installing dependencies (if needed)...
call npm install

echo.
echo Starting Expo...
echo When you see "Press w", press the W key to open in browser!
echo.

call npm start

pause
