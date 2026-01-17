# 🚀 GPTRIX - Hosting & Deployment Anleitung

## ⚡ Schnelle Optionen

### 1. LOKAL (Jetzt - Funktioniert!)
```bash
cd public
python -m http.server 8000
# http://localhost:8000
```
✅ **Funktioniert sofort**  
❌ **Nur im eigenen Netzwerk erreichbar**

---

### 2. GITHUB PAGES (Kostenlos, öffentlich)

#### A. GitHub Repo erstellen:
1. Gehe zu https://github.com/new
2. Repo-Name: `gptrix-ai-chat`
3. Public ✅
4. Create Repository

#### B. Git Setup:
```bash
cd "c:\Users\Karas Salib\Downloads\GPTRIX BOT KI MODEL GPTRIX 1"

git init
git config user.email "your@email.com"
git config user.name "Your Name"

git add .
git commit -m "GPTRIX Release v2.0"

git remote add origin https://github.com/YOUR_USERNAME/gptrix-ai-chat.git
git branch -M main
git push -u origin main
```

#### C. GitHub Pages aktivieren:
1. Gehe zu Repository Settings
2. Scrolle zu "Pages"
3. Branch: `main` / Folder: `/ (root)`
4. Save

#### D. Website läuft unter:
```
https://YOUR_USERNAME.github.io/gptrix-ai-chat
```

**⚠️ WICHTIG:** Ollama muss **lokal laufen**!
```bash
ollama serve
```

---

### 3. VERCEL (Noch einfacher)

```bash
# Installiere Vercel CLI
npm install -g vercel

# Deploy
cd "c:\Users\Karas Salib\Downloads\GPTRIX BOT KI MODEL GPTRIX 1"
vercel

# Folge Anweisungen...
```

Website läuft unter: `https://gptrix.vercel.app` (oder dein custom Name)

---

### 4. NETLIFY (Auch einfach)

1. Gehe zu https://app.netlify.com
2. Drag & Drop den `public` Ordner
3. Website deployed automatisch

---

### 5. EIGENER SERVER (AWS/Google Cloud/Hetzner)

```bash
# Beispiel: Hetzner Cloud VPS
ssh root@your_server_ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs

# Copy Files
scp -r public root@your_server_ip:/var/www/gptrix

# Start Server
cd /var/www/gptrix
python3 -m http.server 80

# Oder mit Nginx:
sudo apt install nginx
# ... Nginx config ...
```

---

## 🎯 EMPFOHLENE SETUP (Für dich)

### Option A: GitHub Pages + Lokal Ollama ⭐ (BESTE)
```bash
# Terminal 1: Ollama
ollama serve
ollama run phi

# Terminal 2: GitHub Deploy
# (Siehe GitHub Pages Anleitung oben)

# Dann: https://YOUR_USERNAME.github.io/gptrix-ai-chat
```
✅ Kostenlos  
✅ Öffentlich  
✅ Einfach  
✅ Ollama lokal → Schnell & Datenschutz

### Option B: Vercel (Noch einfacher)
```bash
npm install -g vercel
vercel
```
✅ Super einfach  
✅ Kostenlos  
✅ Automatische Updates

---

## 📊 Vergleich

| Feature | Lokal | GitHub Pages | Vercel | Netlify |
|---------|-------|--------------|--------|---------|
| Kostenlos | ✅ | ✅ | ✅ | ✅ |
| Öffentlich | ❌ | ✅ | ✅ | ✅ |
| Einfach | ✅ | ⭐ | ✅ | ✅ |
| HTTPS | ❌ | ✅ | ✅ | ✅ |
| Custom Domain | ❌ | ✅ | ✅ | ✅ |

---

## 🔐 SICHERHEIT

**WICHTIG:** Ollama läuft **local only** auf deinem PC!

Wenn du Ollama auf einen Public Server packst:
```bash
# NIE machen:
ollama serve 0.0.0.0:11434  # ❌ UNSICHER!

# IMMER:
ollama serve 127.0.0.1:11434  # ✅ Nur lokal
```

---

## 🌐 PUBLIC LINK TEMPLATE

Wenn du GitHub Pages nutzt:
```
https://[GitHub-Username].github.io/gptrix-ai-chat
```

Beispiel:
```
https://karaslib.github.io/gptrix-ai-chat
```

Teile diesen Link! 🚀

---

## 🆘 Falls nicht funktioniert

### "❌ Offline" Error
→ Ollama läuft nicht!
```bash
ollama serve
```

### "Modell nicht gefunden"
→ Modell runterladen:
```bash
ollama pull phi
ollama pull deepseek-r1
ollama pull neural-chat
ollama pull mistral
```

### "Passwort gesperrt"
→ localStorage löschen:
```javascript
// In Browser Console:
localStorage.clear()
```

---

**Status:** ✅ Produktiv-ready  
**Version:** 2.0  
**Last Updated:** 2026-01-17
