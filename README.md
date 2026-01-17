# KI Chat Website - KOSTENLOS gehostet 🚀

Eine moderne KI-Chat-Website mit kostenloser Hugging Face API - **KEINE Backend nötig!**

## ✨ Features

- ✅ **100% Kostenlos** - Für immer
- ✅ **24/7 Online** - Auf Vercel / Netlify
- ✅ **Einfaches Setup** - Nur 1 Token nötig
- ✅ **Schnell** - Instant Responses
- ✅ **Commercial Use** - Kostenlos nutzbar

## 🚀 Schnellstart

### 1. Hugging Face Token (Kostenlos!)

1. Gehe zu: https://huggingface.co/settings/tokens
2. Erstelle einen neuen Token (kostenlos!)
3. Kopiere den Token

### 2. Code anpassen

Öffne `public/api.js` und ersetze:
```javascript
const HUGGINGFACE_TOKEN = 'hf_YOUR_TOKEN_HERE'; // ← HIER EINFÜGEN
```

### 3. Lokal testen

```bash
python -m http.server 8000
```

Öffne: `http://localhost:8000`

### 4. Auf Vercel hosten (KOSTENLOS!)

```bash
npm install -g vercel
vercel
```

## 💰 Kosten

- **Hugging Face**: 0€
- **Vercel**: 0€
- **Total**: 0€/Monat 🎉

## 🚀 Features

- ✅ **Schnelle Antworten**: Direkte Ollama Integration für niedrige Latenzen
- ✅ **Einfache UI**: Moderne, responsive Web-Oberfläche
- ✅ **Datenschutz**: Lokale KI-Verarbeitung, keine externen APIs nötig
- ✅ **Commercial Use**: DeepSeek R1 unter MIT License frei nutzbar
- ✅ **Google Cloud Ready**: Docker-optimiert für Cloud Run / App Engine
- ✅ **Multi-Model Support**: DeepSeek R1, Mistral, Neural Chat
- ✅ **Streaming Support**: Schnellere Antwortzeiten mit Text-Streaming

## 📋 Anforderungen

- Node.js 18+
- Ollama installiert ([ollama.ai](https://ollama.ai))
- Docker (für Google Cloud Hosting)

## ⚙️ Installation

### 1. Ollama installieren und Model laden

```bash
# Ollama herunterladen und installieren
# https://ollama.ai

# Terminal öffnen und Model laden
ollama pull deepseek-r1
ollama pull mistral

# Ollama Server starten
ollama serve
```

### 2. Abhängigkeiten installieren

```bash
npm install
```

### 3. Umgebungsvariablen konfigurieren

```bash
cp .env.example .env
```

Bearbeite `.env` für deine Konfiguration:
```env
PORT=3000
NODE_ENV=development
OLLAMA_API=http://localhost:11434/api/generate
```

### 4. Server starten

```bash
npm start
```

Öffne `http://localhost:3000` im Browser.

## 🏗️ Architektur

```
KI Chat Website
├── Frontend (HTML/CSS/JavaScript)
│   ├── Moderne responsive UI
│   ├── Auto-scrolling Chat
│   └── Model Selection
├── Backend (Node.js/Express)
│   ├── /api/chat - Single response
│   ├── /api/chat-stream - Streaming response
│   ├── /api/models - Available models
│   └── /health - Health check
└── Ollama (Local LLM Engine)
    ├── DeepSeek R1 (Standard)
    ├── Mistral
    └── Neural Chat
```

## 📦 Deployment auf Google Cloud

### Option 1: Cloud Run (Empfohlen)

```bash
# Docker Image bauen
docker build -t ai-chat:latest .

# Tag für Google Cloud
docker tag ai-chat:latest gcr.io/YOUR_PROJECT/ai-chat:latest

# Push zu Container Registry
docker push gcr.io/YOUR_PROJECT/ai-chat:latest

# Deploy auf Cloud Run
gcloud run deploy ai-chat \
  --image gcr.io/YOUR_PROJECT/ai-chat:latest \
  --platform managed \
  --region us-central1 \
  --memory 1Gi \
  --timeout 120
```

**WICHTIG**: Ollama kann auf Cloud Run NICHT laufen (zu groß, GPU nötig).
Nutze stattdessen:
- **Cloud Compute Engine** (VM mit Ollama)
- **Vertex AI** mit vorkonfiguriertem Model Endpoint
- **BigQuery ML** Predictions

### Option 2: Cloud Compute Engine (mit Ollama)

```bash
# VM erstellen mit GPU
gcloud compute instances create ai-chat-vm \
  --zone=us-central1-a \
  --machine-type=n1-standard-4 \
  --accelerator=type=nvidia-tesla-t4,count=1 \
  --boot-disk-size=50GB

# SSH verbinden und installieren
gcloud compute ssh ai-chat-vm

# Im VM Terminal:
curl https://ollama.ai/install.sh | sh
ollama pull deepseek-r1
ollama serve &
npm install
npm start
```

### Option 3: Vertex AI Integration

```bash
# Nutze vorkonfigurierte Models in Vertex AI
# Bearbeite server.js für Vertex AI Endpoints
```

## 🔧 API Endpoints

### Chat Request
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Deine Frage hier",
    "model": "deepseek-r1"
  }'
```

### Stream Response
```bash
curl -X POST http://localhost:3000/api/chat-stream \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Deine Frage hier",
    "model": "deepseek-r1"
  }'
```

### Available Models
```bash
curl http://localhost:3000/api/models
```

### Health Check
```bash
curl http://localhost:3000/health
```

## 📝 Verwendete Technologien

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **LLM Engine**: Ollama (Open Source)
- **Container**: Docker
- **Hosting**: Google Cloud Run / Compute Engine

## 📄 Lizenzierung

- **Code**: MIT License
- **DeepSeek R1**: MIT License (frei für Commercial Use)
- **Mistral**: Apache 2.0 License

## 🚨 Wichtige Hinweise für Production

### Google Cloud Compatibility
- ✅ Port konfigurierbar (default 8080)
- ✅ Health Checks implementiert
- ✅ Graceful Shutdown
- ✅ Stateless Design
- ✅ CORS aktiviert
- ✅ Error Handling

### Performance Tipps
- Nutze Streaming Endpoint für bessere UX
- Erhöhe Timeout für komplexe Fragen (aktuell 120s)
- Cache häufige Anfragen
- Nutze Model Quantization für schnellere Responses

### Sicherheit
- Input Validation auf Backend
- CORS restricted (passe Origin an)
- Rate Limiting empfohlen
- API Key Authentication für Production

## 🐛 Troubleshooting

### "Ollama Service nicht verfügbar"
```bash
# Überprüfe ob Ollama läuft
ollama serve

# Überprüfe Port 11434
netstat -an | grep 11434
```

### Langsame Antworten
- Größeres Model → schneller aber mehr RAM
- GPU aktivieren: `ollama serve --gpu all`
- Quantized Models nutzen
- Temperature und Top-P anpassen

### Memory Issues
- Model mit weniger Parametern nutzen
- Mistral statt DeepSeek R1
- System RAM erhöhen

## 📞 Support

Für Issues oder Fragen:
1. Prüfe die Logs: `docker logs ai-chat`
2. Teste Ollama direkt: `curl http://localhost:11434/api/tags`
3. Browser Console für Frontend Fehler

## 🎯 Roadmap

- [ ] Multi-language Support
- [ ] Chat History Speicherung
- [ ] User Authentication
- [ ] Admin Dashboard
- [ ] Analytics
- [ ] Rate Limiting
- [ ] WebSocket für Real-time Updates

---

**Gemacht mit ❤️ für schnelle und einfache KI Integration**
