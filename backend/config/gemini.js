// backend/config/gemini.js
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

// Gemini setup
const geminiApiKey = process.env.GEMINI_API_KEY;
if (!geminiApiKey) {
    throw new Error("❌ GEMINI_API_KEY is not set in the environment variables.");
}
const genAI = new GoogleGenerativeAI(geminiApiKey);
const geminiModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

module.exports = { geminiModel };