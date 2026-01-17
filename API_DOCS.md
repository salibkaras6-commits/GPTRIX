# 🚀 GPTRIX AI API - Hosting & Dokumentation

## 🎯 SCHNELLSTART

```bash
# 1. Terminal 1: Ollama starten (lokal)
ollama serve
ollama run phi

# 2. Terminal 2: GPTRIX Server starten
cd "c:\Users\Karas Salib\Downloads\GPTRIX BOT KI MODEL GPTRIX 1"
npm install
npm start

# 3. Website & API läuft unter:
# 🌐 Website:    http://localhost:3000
# 🔗 API Docs:   http://localhost:3000/api/health
# ⚙️ Admin:      ⚙️ Button im Footer
```

---

## 📡 API ENDPOINTS

### 1. Health Check
```bash
GET /health
```
Response:
```json
{
  "status": "ok",
  "server": "GPTRIX v2.0",
  "timestamp": "2026-01-17T10:00:00.000Z",
  "endpoints": {
    "chat": "POST /api/chat",
    "models": "GET /api/models",
    "admin": "POST /api/admin"
  }
}
```

### 2. Chat Request
```bash
POST /api/chat
Content-Type: application/json

{
  "message": "Hallo, wer bist du?",
  "model": "phi"
}
```

Response:
```json
{
  "success": true,
  "message": "Hallo, wer bist du?",
  "response": "Ich bin GPTRIX, ein KI-Assistent...",
  "model": "phi",
  "timestamp": "2026-01-17T10:00:00.000Z"
}
```

### 3. Available Models
```bash
GET /api/models
```

Response:
```json
{
  "models": [
    { "name": "phi:latest", "size": "2.7 GB" },
    { "name": "deepseek-r1:latest", "size": "11 GB" },
    { "name": "neural-chat:latest", "size": "5 GB" },
    { "name": "mistral:latest", "size": "4.4 GB" }
  ],
  "timestamp": "2026-01-17T10:00:00.000Z"
}
```

### 4. Admin Verify
```bash
POST /api/admin/verify
Content-Type: application/json

{
  "password": "12345678901245@dc!"
}
```

Response:
```json
{
  "success": true,
  "message": "Admin verified"
}
```

### 5. Admin Status
```bash
GET /api/admin/status
```

Response:
```json
{
  "admin": "Dashboard",
  "models_available": ["phi", "deepseek-r1", "neural-chat", "mistral"],
  "ollama_status": "online"
}
```

---

## 🌐 HOSTING MIT API

### Option 1: Lokal (Entwicklung)
```bash
# Terminal 1
ollama serve
ollama run phi

# Terminal 2
cd c:\...\GPTRIX
npm start

# Öffne: http://localhost:3000
```

### Option 2: Docker (Production-Ready)
```bash
# Build & Run
docker-compose up --build

# Öffne: http://localhost:3000
```

**docker-compose.yml:**
```yaml
version: '3.8'
services:
  gptrix:
    build: .
    ports:
      - "3000:3000"
    environment:
      PORT: 3000
      OLLAMA_API: http://host.docker.internal:11434/api/generate
    volumes:
      - ./public:/app/public
```

### Option 3: VPS/Cloud (Hetzner, AWS, etc.)
```bash
# Auf VPS:
cd /var/www/gptrix

# Install Dependencies
npm install

# Start mit PM2 (für Hintergrund)
npm install -g pm2
pm2 start server.js
pm2 startup
pm2 save

# Mit Nginx Reverse Proxy
```

**nginx.conf:**
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Option 4: Vercel + Ollama (Hybrid)
```bash
# Vercel hostet Frontend
# Ollama läuft lokal

vercel deploy
```

---

## 📦 REQUIREMENTS

**Für lokal/Docker:**
```bash
# Installiere Node.js
https://nodejs.org/

# Installiere Ollama
https://ollama.ai/

# Clone & Setup
cd GPTRIX
npm install
npm start
```

**package.json Dependencies:**
```json
{
  "express": "^4.18.0",
  "cors": "^2.8.5",
  "axios": "^1.6.0",
  "dotenv": "^16.0.0"
}
```

---

## 🔧 ENVIRONMENT VARIABLEN

Erstelle `.env` Datei:

```env
# Server
PORT=3000
NODE_ENV=production

# Ollama
OLLAMA_API=http://localhost:11434/api/generate

# Admin
ADMIN_PASSWORD=12345678901245@dc!
```

---

## 🚀 DEPLOYMENT STEPS

### 1. GitHub + Actions (Automatisch)
```yaml
# .github/workflows/deploy.yml
name: Deploy GPTRIX

on: [push]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm install
      - run: npm test
      - run: npm run build
```

### 2. Heroku (1-Click Deploy)
```bash
# Mit Heroku CLI
heroku login
heroku create gptrix-ai-chat
git push heroku main

# Öffne: https://gptrix-ai-chat.herokuapp.com
```

### 3. Railway.app (Super einfach)
```bash
# Verbinde GitHub Repo
# Railway deployed automatisch!
```

### 4. Eigener VPS
```bash
# SSH auf VPS
ssh root@your_ip

# Setup
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
git clone https://github.com/your/repo.git
cd repo
npm install
npm start
```

---

## 📊 PERFORMANCE OPTIMIZATION

### 1. Caching
```javascript
// In server.js
const cache = require('express-cache-ctrl');
app.use(cache({
  maxAge: '5 minutes'
}));
```

### 2. Compression
```bash
npm install compression
```

```javascript
const compression = require('compression');
app.use(compression());
```

### 3. Rate Limiting
```bash
npm install express-rate-limit
```

```javascript
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);
```

---

## 🔐 SICHERHEIT

### 1. HTTPS (Produktiv)
```nginx
# Nginx mit Let's Encrypt
sudo certbot install --nginx
```

### 2. Environment Secrets
```env
# NIE committen! Nutze:
.env (in .gitignore)
GitHub Secrets
Heroku Config Vars
```

### 3. Admin Passwort
```javascript
// Ändere in .env:
ADMIN_PASSWORD=your_new_password

// Server lädt automatisch
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
```

### 4. Rate Limiting
```javascript
// Verhindere Brute Force
const rateLimit = require('express-rate-limit');
app.use('/api/admin/', rateLimit({
  windowMs: 5 * 60 * 1000, // 5 min
  max: 5 // 5 Versuche
}));
```

---

## 📈 MONITORING

### Log Rotation
```bash
npm install winston
```

### Error Tracking
```bash
npm install sentry-node
```

### Health Check (Cron)
```bash
# Überprüfe Server jede Minute
*/1 * * * * curl http://localhost:3000/health
```

---

## 🐛 TROUBLESHOOTING

| Problem | Lösung |
|---------|--------|
| Port 3000 belegt | `lsof -i :3000` → `kill -9 <PID>` |
| Ollama offline | `ollama serve` in anderem Terminal |
| CORS Error | Prüfe `cors()` in server.js |
| 503 Ollama Error | Ollama nicht erreichbar |
| Admin nicht verfügbar | Cache löschen (Ctrl+Shift+Del) |

---

## 📝 PRODUCTION CHECKLIST

- [ ] `.env` konfiguriert
- [ ] `npm install` ausgeführt
- [ ] Ollama lokal läuft
- [ ] `npm start` erfolgreich
- [ ] Health Check: `GET /health` ✅
- [ ] Chat funktioniert
- [ ] Admin Panel funktioniert
- [ ] SSL/HTTPS aktiv
- [ ] Rate Limiting aktiv
- [ ] Logging aktiv

---

## 🌍 LIVE DEPLOYMENT

### Vercel (Empfohlen - Frontend)
```bash
vercel deploy
# Frontend läuft auf Vercel
# Backend (API) bleibt lokal oder auf VPS
```

### Heroku (Schnell)
```bash
heroku login
heroku create gptrix
git push heroku main
heroku config:set OLLAMA_API=http://...
```

### Railway (Super einfach)
```
1. Connect GitHub
2. Railway deploys automatisch
3. Website live!
```

---

## 📞 SUPPORT

- **Discord:** https://discord.gg/rxVjhEFcqW
- **GitHub:** [Repo URL]
- **Docs:** [Siehe oben]

---

**Status:** ✅ Production Ready  
**Version:** 2.0  
**API Version:** 1.0  
**Last Updated:** 2026-01-17
