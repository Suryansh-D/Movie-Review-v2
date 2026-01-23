@echo off
echo ====================================
echo Starting Movie Review Backend...
echo ====================================
echo.

cd backend

echo Installing dependencies (if needed)...
call npm install

echo.
echo Starting server on port 3000...
echo Keep this window open!
echo.

call npm start

pause
