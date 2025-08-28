// frontend/src/App.js
import React from 'react';
import './App.css';
import InterviewAssistant from './components/InterviewAssistant';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>👁️ VisionAI - Your Real-Time Interview Assistant</h1>
        <p>By Aishwarye Jain</p>
      </header>
      <main>
        <InterviewAssistant />
      </main>
      <footer className="App-footer">
        <p>&copy; {new Date().getFullYear()} VisionAI Prototype.</p>
      </footer>
    </div>
  );
}

export default App;