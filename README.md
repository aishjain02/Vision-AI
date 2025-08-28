# VisionAI - Your Real-Time Interview Assistant

This is a local prototype of an AI interview assistant, inspired by tools like ParakeetAI, built using Node.js, Express, React, and the Google Gemini API.

**Features (Planned/Prototype):**

*   Real-time transcription (simulated in this prototype).
*   AI-powered answers using Google Gemini.
*   Resume context integration.
*   Basic UI for interaction.

**Setup Instructions:**

1.  **Prerequisites:**
    *   Node.js and npm installed on your machine.
    *   A Google Gemini API key.

2.  **Backend Setup (`backend/` directory):**
    *   Navigate to the `backend` directory: `cd backend`
    *   Install dependencies: `npm install`
    *   Create a `.env` file in the `backend` directory and add your Gemini API key:
        ```
        GEMINI_API_KEY=your_actual_gemini_api_key_here
        PORT=5001
        FRONTEND_URL=http://localhost:3000
        ```
    *   Start the backend server: `npm run dev` (or `npm start`)

3.  **Frontend Setup (`frontend/` directory - in a new terminal):**
    *   Navigate to the `frontend` directory: `cd frontend`
    *   Install dependencies: `npm install`
    *   Start the frontend development server: `npm start`
    *   Your browser should automatically open `http://localhost:3000`.

**Important Notes:**

*   This is a **prototype**. Real-time transcription is simulated. Integrating actual transcription, screen capture, and achieving full platform compatibility (like Zoom, Teams) requires significantly more complex implementation.
*   The core AI interaction with Gemini is functional based on the provided setup.
*   This project is for educational/local use only. Using such tools in real, unpermitted interviews may violate policies.