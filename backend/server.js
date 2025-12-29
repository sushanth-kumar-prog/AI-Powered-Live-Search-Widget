require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const connectDB = require('./src/db');
const ragService = require('./src/rag-service');

const app = express();
const server = http.createServer(app);

// Connect to MongoDB
connectDB();
const Analytics = require('./src/models/Analytics');
const adminRoutes = require('./src/routes/admin');

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Increased limit for page content

// Admin API Routes
app.use('/api/admin', adminRoutes);

// Socket.io Setup
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // Join a specific session room if requested
    socket.on('join-session', (sessionId) => {
        socket.join(sessionId);
        console.log(`Socket ${socket.id} joined session ${sessionId}`);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Routes
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'AI Search Backend is running' });
});

app.post('/search', async (req, res) => {
    try {
        const { apiKey, query, chunks, sessionId } = req.body;

        if (!sessionId || !query) {
            return res.status(400).json({ error: 'Missing sessionId or query' });
        }

        // TODO: Validate apiKey here

        // Acknowledge receipt immediately so client doesn't hang
        res.json({ status: 'processing' });

        // Process asynchronously
        (async () => {
            const startTime = Date.now();
            let fullAnswer = '';

            try {
                // 1. Search for relevant chunks
                const relevantChunks = await ragService.search(query, chunks || []);

                // 2. Stream Answer via Socket.io
                await ragService.streamAnswer(relevantChunks, query, (token) => {
                    fullAnswer += token;
                    io.to(sessionId).emit('search:stream', { token });
                });

                io.to(sessionId).emit('search:end');

                // 3. Log to Analytics
                await Analytics.create({
                    sessionId,
                    query,
                    responseLength: fullAnswer.length,
                    latencyMs: Date.now() - startTime,
                    successful: true
                });

            } catch (err) {
                console.error("RAG Error:", err);
                io.to(sessionId).emit('search:error', { message: 'Failed to generate answer' });

                // Log failure
                await Analytics.create({
                    sessionId,
                    query,
                    latencyMs: Date.now() - startTime,
                    successful: false
                });
            }
        })();

    } catch (error) {
        console.error("Search API Error:", error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
