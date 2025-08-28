// backend/services/geminiService.js
const { geminiModel, getGrokAnswer } = require('../config/gemini');

// Function to generate an answer based on the question and context (e.g., resume)
async function generateAnswer(question, resumeText = "", context = "", modelChoice = "gemini") {
    let prompt;
    if (modelChoice === "grok") {
        prompt = `
        You are an expert job interview coach. Answer the following interview question in Indian English, using easy and natural words as Indian people do. Make the answer very detailed, long, and directly related to the job description and resume below. Use specific examples, skills, and experiences from the resume that match the job description. The answer should help the candidate get selected for the job and sound like a real Indian person speaking English.

        Interview Question:
        "${question}"

        Resume:
        ${resumeText ? resumeText.substring(0, 2000) : 'No resume provided.'}

        Job Description:
        ${context ? context : 'No job description provided.'}

        Answer:
        `;
    } else {
        prompt = `
        You are an expert job interview coach. Provide a very detailed, thorough, and personalized answer to the following interview question for the candidate:
        "${question}"

        Use the candidate's resume and job description below to tailor your answer. Include specific examples, skills, and experiences from the resume that match the job description. Make the answer impressive and relevant for the interviewer, as if you want the candidate to get selected for the job.

        Resume:
        ${resumeText ? resumeText.substring(0, 2000) : 'No resume provided.'}

        Job Description:
        ${context ? context : 'No job description provided.'}

        Answer:
        `;
    }
    try {
        if (modelChoice === "grok") {
            return await getGrokAnswer(prompt);
        } else {
            const result = await geminiModel.generateContent(prompt);
            const response = await result.response;
            const text = response.text();
            return text;
        }
    } catch (error) {
        console.error(`Error generating answer with ${modelChoice}:`, error);
        throw error;
    }
}

// Function for summarizing the interview (stub)
async function summarizeInterview(transcript) {
    try {
        const prompt = `Summarize the following interview transcript, highlighting key points discussed and potential areas of strength or improvement for the candidate:\n\n${transcript.substring(0, 2000)}...`; // Limit input size
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const summary = response.text();
        return summary;
    } catch (error) {
        console.error("Error summarizing interview with Gemini:", error);
        throw error;
    }
}

module.exports = { generateAnswer, summarizeInterview };