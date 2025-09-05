// backend/services/geminiService.js
const { geminiModel, getGrokAnswer } = require('../config/gemini');

// Function to generate an answer based on the question and context
async function generateAnswer(question, resumeText = "", context = "", modelChoice = "gemini") {
    const memoryText = arguments.length > 4 && arguments[4] ? `Previous interview context:\n${arguments[4]}\n` : '';

    // Detect if user asked for "detailed" answer
    const isDetailed = /\b(detail|detailed|explain|elaborate|expand)\b/i.test(question);

    // Concise mode
    const concisePrompt = `
You are me, the candidate, in a real interview.
Stay completely in character and reply as if speaking.
Never say you are AI. Never give coaching, templates or meta text.

RULES:
- Answer naturally in 4–5 short sentences
- Use "I have done…, which resulted in…" structure
- Word limit: maximum 50 words
- Tone: confident, genuine, Indian English
- Must feel natural to speak aloud in 20–30 seconds
- Your answer MUST include at least one small paragraph (2-3 lines) summarizing the most important achievements or experiences, no fluff or generic statements. Do not exceed the word limit under any circumstances.

${memoryText}
Job Description:
${context}

Interview Question:
"${question}"

Answer:
`;

    // Detailed mode
    const detailedPrompt = `
You are me, the candidate, in a real interview.
Stay completely in character and reply as if speaking.
Never say you are AI. Never give coaching, templates or meta text.

RULES:
- Answer naturally in 5–6 sentences
- Use "I have done…, which resulted in…" structure
- Include actions + impact for each key experience
- Word limit: 50–60 words
- Tone: confident, genuine, Indian English
- Must feel natural to speak aloud in 30–40 seconds
- Your answer MUST include at least one small paragraph (2-3 lines) with only the most important details and achievements, no fluff or generic statements. Do not exceed the word limit under any circumstances.

${memoryText}
Job Description:
${context}

Interview Question:
"${question}"

Answer:
`;

    const prompt = isDetailed ? detailedPrompt : concisePrompt;

    try {
        if (modelChoice === "grok") {
            return await getGrokAnswer(prompt);
        } else {
            const result = await geminiModel.generateContent(prompt);
            const response = await result.response;
            const text = response.text();
            return text.trim();
        }
    } catch (error) {
        console.error(`Error generating answer with ${modelChoice}:`, error);
        throw error;
    }
}

// Function for summarizing the interview
async function summarizeInterview(transcript) {
    try {
        const prompt = `
Summarize this interview transcript in under 100 words.
Highlight candidate's strengths and improvement areas clearly.
Transcript:
${transcript.substring(0, 2000)}...
        `;
        const result = await geminiModel.generateContent(prompt);
        const response = await result.response;
        return response.text().trim();
    } catch (error) {
        console.error("Error summarizing interview with Gemini:", error);
        throw error;
    }
}

module.exports = { generateAnswer, summarizeInterview };