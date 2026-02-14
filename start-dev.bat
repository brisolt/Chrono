@echo off
echo Starting PatriotHacks Development Servers...
echo.

echo Starting Backend (FastAPI)...
start cmd /k "cd backend && venv\Scripts\activate && uvicorn main:app --reload --port 8000"

timeout /t 3 /nobreak >nul

echo Starting Frontend (Next.js)...
start cmd /k "cd frontend && npm run dev"

echo.
echo Both servers are starting in separate windows...
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo API Docs: http://localhost:8000/docs
echo.
pause
