const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const OLLAMA_API = process.env.OLLAMA_API || 'http://localhost:11434/api/generate';
const ADMIN_PASSWORD = '12345678901245@dc!';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

console.log(`
╔════════════════════════════════════════╗
║   🤖 GPTRIX AI CHAT SERVER v2.0      ║
║   Production Ready - API + Website    ║
╚════════════════════════════════════════╝
`);

// Health Check
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        server: 'GPTRIX v2.0',
        timestamp: new Date(),
        endpoints: {
            chat: 'POST /api/chat',
            models: 'GET /api/models',
            admin: 'POST /api/admin'
        }
    });
});

// Admin Endpoints
app.post('/api/admin/verify', (req, res) => {
    const { password } = req.body;

    if (password === ADMIN_PASSWORD) {
        res.json({
            success: true,
            message: 'Admin verified'
        });
    } else {
        res.status(401).json({
            success: false,
            error: 'Wrong password'
        });
    }
});

// Admin Status
app.get('/api/admin/status', (req, res) => {
    res.json({
        admin: 'Dashboard',
        models_available: ['phi', 'deepseek-r1', 'neural-chat', 'mistral'],
        ollama_status: 'connecting...'
    });
});

// AI Chat Endpoint
app.post('/api/chat', async (req, res) => {
    try {
        const { message, model = 'phi' } = req.body;

        if (!message || message.trim().length === 0) {
            return res.status(400).json({ error: 'Message cannot be empty' });
        }

        // Request zu Ollama API
        const response = await axios.post(OLLAMA_API, {
            model: model,
            prompt: message,
            stream: false,
            temperature: 0.3,
            top_p: 0.9,
            num_predict: 256
        }, {
            timeout: 60000
        });

        // Response senden
        res.json({
            success: true,
            message: message,
            response: response.data.response,
            model: model,
            timestamp: new Date()
        });

    } catch (error) {
        console.error('Error:', error.message);

        if (error.code === 'ECONNREFUSED') {
            return res.status(503).json({
                error: 'Ollama Service nicht verfügbar',
                details: 'Stelle sicher, dass Ollama läuft: ollama serve'
            });
        }

        res.status(500).json({
            error: 'Fehler bei der KI Verarbeitung',
            details: error.message
        });
    }
});

// Stream endpoint für schnellere Antworten
app.post('/api/chat-stream', async (req, res) => {
    try {
        const { message, model = 'phi' } = req.body;

        if (!message || message.trim().length === 0) {
            return res.status(400).json({ error: 'Message cannot be empty' });
        }

        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Transfer-Encoding', 'chunked');

        const response = await axios.post(OLLAMA_API, {
            model: model,
            prompt: message,
            stream: true,
            temperature: 0.7,
            top_p: 0.9
        }, {
            timeout: 120000,
            responseType: 'stream'
        });

        let fullResponse = '';

        response.data.on('data', (chunk) => {
            try {
                const lines = chunk.toString().split('\n');
                lines.forEach(line => {
                    if (line.trim()) {
                        const json = JSON.parse(line);
                        if (json.response) {
                            fullResponse += json.response;
                            res.write(JSON.stringify({ chunk: json.response }) + '\n');
                        }
                    }
                });
            } catch (e) {
                console.error('Stream parse error:', e);
            }
        });

        response.data.on('end', () => {
            res.write(JSON.stringify({
                complete: true,
                full_response: fullResponse,
                timestamp: new Date()
            }) + '\n');
            res.end();
        });

        response.data.on('error', (error) => {
            console.error('Stream error:', error);
            res.status(500).json({ error: 'Stream error' });
        });

    } catch (error) {
        console.error('Stream Error:', error.message);
        res.status(500).json({
            error: 'Stream Fehler',
            details: error.message
        });
    }
});

// Models endpoint
app.get('/api/models', async (req, res) => {
    try {
        const response = await axios.get('http://localhost:11434/api/tags', {
            timeout: 10000
        });

        res.json({
            models: response.data.models || [],
            timestamp: new Date()
        });
    } catch (error) {
        console.error('Models Error:', error.message);
        res.status(503).json({
            error: 'Ollama nicht erreichbar',
            available_models: ['deepseek-r1', 'mistral', 'neural-chat']
        });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        error: 'Interner Fehler',
        details: process.env.NODE_ENV === 'development' ? err.message : 'Ein Fehler ist aufgetreten'
    });
});

// Server starten
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 KI Chat Server läuft auf Port ${PORT}`);
    console.log(`📡 Ollama API: ${OLLAMA_API}`);
    console.log(`🌐 Website: http://localhost:${PORT}`);
});

module.exports = app;
