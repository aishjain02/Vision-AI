// backend/routes/api.js
const express = require('express');
const router = express.Router();
const { generateAnswer, summarizeInterview } = require('../services/geminiService');
const interviewMemory = {};

// Mock transcription endpoint (replace with real-time transcription logic)
router.post('/transcribe', async (req, res) => {
    const { audioData } = req.body;
    console.log("Received request to transcribe:", audioData ? "Audio Data Present" : "No Audio Data");
    // Placeholder transcription - replace with actual logic
    const mockTranscript = "This is a simulated transcription of the interview question. Please implement real-time transcription.";
    res.json({ transcript: mockTranscript });
});

// Endpoint to get AI answer
router.post('/answer', async (req, res) => {
    const { question, resumeText, context, interviewId } = req.body;

    if (!question) {
        return res.status(400).json({ error: "Question is required." });
    }

    // Use interviewId to track memory
    let memory = '';
    if (interviewId) {
        if (!interviewMemory[interviewId]) interviewMemory[interviewId] = [];
        // Add previous Q&A to memory
        memory = interviewMemory[interviewId].map(item => `Q: ${item.question}\nA: ${item.answer}`).join('\n');
    }

    try {
        const answer = await generateAnswer(question, resumeText, context, "gemini", memory);
        // Save to memory
        if (interviewId) {
            interviewMemory[interviewId].push({ question, answer });
        }
        res.json({ answer });
    } catch (error) {
        console.error("API Error generating answer:", error);
        res.status(500).json({ error: "Failed to generate answer. Please check server logs." });
    }
});

// Endpoint for interview summary (stub)
router.post('/summarize', async (req, res) => {
    const { transcript } = req.body;

    if (!transcript) {
       return res.status(400).json({ error: "Transcript is required for summary." });
    }

    try {
        const summary = await summarizeInterview(transcript);
        res.json({ summary });
    } catch (error) {
        console.error("API Error summarizing interview:", error);
        res.status(500).json({ error: "Failed to generate summary. Please check server logs." });
    }
});

module.exports = router;