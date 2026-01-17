@echo off
REM GPTRIX API Server - Windows Start Script

echo.
echo ╔═══════════════════════════════════════╗
echo ║  🤖 GPTRIX AI Chat Server v2.0       ║
echo ║  API + Website Hosting                ║
echo ╚═══════════════════════════════════════╝
echo.

REM Prüfe Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js nicht gefunden!
    echo Installiere: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js gefunden: 
node --version
echo.

REM Dependencies installieren
echo 📦 Installiere Dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ npm install fehler!
    pause
    exit /b 1
)

echo.
echo ✅ Alles bereit!
echo.
echo 🚀 Starten mit:
echo    npm start
echo.
echo 🌐 Website läuft unter:
echo    http://localhost:3000
echo.
echo 📡 API Endpoints:
echo    POST  /api/chat        - Chat mit KI
echo    GET   /api/models      - Verfügbare Modelle
echo    GET   /health          - Health Check
echo    POST  /api/admin/verify - Admin Login
echo.
echo ⚠️  Wichtig: Ollama muss laufen!
echo    Terminal: ollama serve
echo.
echo Drücke eine Taste zum Starten...
pause

echo.
echo 🚀 Starte Server...
call npm start
