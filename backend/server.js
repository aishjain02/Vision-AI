// backend/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000'
}));
app.use(express.json({ limit: '50mb' }));

// Routes
app.use('/api', apiRoutes);

// Basic health check
app.get('/', (req, res) => {
    res.json({ message: '👁️ VisionAI Backend is running!' });
});

app.listen(PORT, () => {
    console.log(`👁️ VisionAI Backend listening on port ${PORT}`);
});