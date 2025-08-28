// backend/config/gemini.js
const { GoogleGenerativeAI } = require("@google/generative-ai");
const axios = require('axios');
require('dotenv').config();

// Gemini setup
const geminiApiKey = process.env.GEMINI_API_KEY;
if (!geminiApiKey) {
    throw new Error("❌ GEMINI_API_KEY is not set in the environment variables.");
}
const genAI = new GoogleGenerativeAI(geminiApiKey);
const geminiModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// Grok setup
const grokApiKey = process.env.GROK_API_KEY;
if (!grokApiKey) {
    throw new Error("❌ GROK_API_KEY is not set in the environment variables.");
}
const grokEndpoint = 'https://api.x.ai/v1/chat/completions';

async function getGrokAnswer(prompt) {
    try {
        const response = await axios.post(grokEndpoint, {
            model: 'grok-1',
            messages: [{ role: 'user', content: prompt }],
        }, {
            headers: {
                'Authorization': `Bearer ${grokApiKey}`,
                'Content-Type': 'application/json',
            }
        });
        // Return the main answer text
        return response.data.choices[0].message.content;
    } catch (error) {
        throw error;
    }
}

module.exports = { geminiModel, getGrokAnswer };