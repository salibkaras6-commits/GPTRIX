#!/bin/bash
# 🚀 GPTRIX API Server - Quick Start

echo "╔═══════════════════════════════════════╗"
echo "║  🤖 GPTRIX AI Chat Server v2.0       ║"
echo "║  API + Website Hosting                ║"
echo "╚═══════════════════════════════════════╝"
echo ""

# Prüfe Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js nicht gefunden! Installiere: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js gefunden: $(node --version)"
echo ""

# Dependencies installieren
echo "📦 Installiere Dependencies..."
npm install

echo ""
echo "✅ Alles bereit!"
echo ""
echo "🚀 Starten mit:"
echo "   npm start"
echo ""
echo "🌐 Website läuft unter:"
echo "   http://localhost:3000"
echo ""
echo "📡 API Endpoints:"
echo "   POST  /api/chat        - Chat mit KI"
echo "   GET   /api/models      - Verfügbare Modelle"
echo "   GET   /health          - Health Check"
echo "   POST  /api/admin/verify - Admin Login"
echo ""
echo "⚠️  Wichtig: Ollama muss laufen!"
echo "   Terminal: ollama serve"
