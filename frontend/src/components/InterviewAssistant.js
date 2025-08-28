// frontend/src/components/InterviewAssistant.js
import React, { useState, useRef } from 'react';
import TranscriptionDisplay from './TranscriptionDisplay';
import AnswerDisplay from './AnswerDisplay';
import './InterviewAssistant.css';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5001/api';

function InterviewAssistant() {
    // Clear transcription and answer
    const handleClear = () => {
        setTranscript('');
        setRawTranscript('');
        setAnswer('');
    };
    const [transcript, setTranscript] = useState('');
    const [selectedModel, setSelectedModel] = useState('grok');
    const [jobFileName, setJobFileName] = useState('');
    const [resumeFileName, setResumeFileName] = useState('');
    // File upload handlers
    const handleJobFileChange = async (event) => {
        const file = event.target.files[0];
        if (file) {
            setJobFileName(file.name);
            const text = await file.text();
            setJobDescription(text);
        }
    };
    const handleResumeFileChange = async (event) => {
        const file = event.target.files[0];
        if (file) {
            setResumeFileName(file.name);
            const text = await file.text();
            setResumeText(text);
        }
    };
    const [rawTranscript, setRawTranscript] = useState('');
    const [answer, setAnswer] = useState('');
    const [isLoadingAnswer, setIsLoadingAnswer] = useState(false);
    const [resumeText, setResumeText] = useState('');
    const [jobDescription, setJobDescription] = useState('');


    // Voice recognition state
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef(null);
    if (!recognitionRef.current && 'webkitSpeechRecognition' in window) {
        recognitionRef.current = new window.webkitSpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.lang = 'en-US';
    }


    // Start listening to voice
    const startListening = () => {
        const recognition = recognitionRef.current;
        if (!recognition) {
            alert('Speech Recognition not supported in this browser.');
            return;
        }
        setTranscript('');
        setRawTranscript('');
        setIsListening(true);
        recognition.start();
        recognition.onresult = (event) => {
            let liveTranscript = '';
            for (let i = 0; i < event.results.length; ++i) {
                liveTranscript += event.results[i][0].transcript;
            }
            setRawTranscript(liveTranscript);
            setTranscript(liveTranscript); // Show raw until corrected
        };
        recognition.onend = () => {
            setIsListening(false);
        };
    };

    // Stop listening
    const stopListening = () => {
        const recognition = recognitionRef.current;
        if (recognition && isListening) {
            recognition.stop();
            setIsListening(false);
        }
    };

    // Button to trigger AI answer instantly
    const handleAnswerMe = () => {
        correctTranscript(rawTranscript);
    };

    // Send transcript to backend for AI correction
    const correctTranscript = async (rawText) => {
        if (!rawText.trim()) return;
        setIsLoadingAnswer(true);
        try {
            const response = await fetch(`${API_BASE_URL}/correct-transcript`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ rawText }),
            });
            const data = await response.json();
            setTranscript(data.correctedText);
            getAnswer(data.correctedText);
        } catch (error) {
            setTranscript(rawText); // fallback
            getAnswer(rawText);
        }
    };

    // Function to get professional AI answer from backend
    const getAnswer = async (question) => {
        if (!question.trim()) return;
        setIsLoadingAnswer(true);
        setAnswer('');

        try {
            const response = await fetch(`${API_BASE_URL}/answer`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    question,
                    resumeText,
                    jobDescription,
                    professional: true,
                    modelChoice: selectedModel
                }),
            });

            if (!response.ok) {
                 const errorData = await response.json();
                 throw new Error(errorData.error || 'Network response was not ok');
            }

            const data = await response.json();
            setAnswer(data.answer);
        } catch (error) {
            console.error("Error fetching answer:", error);
            setAnswer(`Error: ${error.message || 'Could not fetch answer. Please try again.'}`);
        } finally {
            setIsLoadingAnswer(false);
        }
    };

    // Remove unused handleResumeUpload and fix closing bracket
    return (
        <div className="interview-assistant attractive-bg">
            <h2 className="section-title">VisionAI Interview Assistant</h2>
            <div className="input-section">
                <div className="input-block">
                    <label htmlFor="job-desc">Job Description:</label>
                    <textarea
                        id="job-desc"
                        rows={5}
                        placeholder="Paste or type the job description here..."
                        value={jobDescription}
                        onChange={e => setJobDescription(e.target.value)}
                    />
                    <input type="file" accept=".txt" onChange={handleJobFileChange} style={{marginTop:8}} />
                    {jobFileName && <p style={{fontSize:'0.9em',color:'#3b3b6d'}}>Uploaded: {jobFileName}</p>}
                </div>
                <div className="input-block">
                    <label htmlFor="resume">Resume:</label>
                    <textarea
                        id="resume"
                        rows={5}
                        placeholder="Paste or upload your resume here..."
                        value={resumeText}
                        onChange={e => setResumeText(e.target.value)}
                    />
                    <input type="file" accept=".txt" onChange={handleResumeFileChange} style={{marginTop:8}} />
                    {resumeFileName && <p style={{fontSize:'0.9em',color:'#3b3b6d'}}>Uploaded: {resumeFileName}</p>}
                </div>
            </div>

            <div className="controls" style={{display:'flex',alignItems:'center',gap:'16px',flexWrap:'wrap',marginBottom:'24px'}}>
                <button className="listen-btn" onClick={startListening} disabled={isListening}>
                    {isListening ? 'Listening...' : 'Start Listening'}
                </button>
                <button className="stop-btn" onClick={stopListening} disabled={!isListening}>
                    Stop Listening
                </button>
                <button className="answer-btn" onClick={handleAnswerMe} disabled={isLoadingAnswer || !transcript}>
                    Answer Me
                </button>
                <button className="clear-btn" onClick={handleClear} style={{background:'#ffb347',color:'#fff',borderRadius:6,border:'none',padding:'8px 16px',cursor:'pointer'}}>
                    Clear
                </button>
                <div style={{display:'flex',alignItems:'center',gap:'8px',marginLeft:'16px'}}>
                    <span style={{fontWeight:600}}>Choose Model:</span>
                    <button
                        style={{marginRight:8, background:selectedModel==='gemini'?'#3b3b6d':'#b3b3d1', color:'#fff', borderRadius:6, border:'none', padding:'8px 16px', cursor:'pointer'}}
                        onClick={()=>setSelectedModel('gemini')}
                        disabled={selectedModel==='gemini'}
                    >Gemini</button>
                    <button
                        style={{background:selectedModel==='grok'?'#4f8cff':'#b3b3d1', color:'#fff', borderRadius:6, border:'none', padding:'8px 16px', cursor:'pointer'}}
                        onClick={()=>setSelectedModel('grok')}
                        disabled={selectedModel==='grok'}
                    >Grok</button>
                </div>
            </div>

            <div className="content-area" style={{display:'flex',gap:'32px',marginTop:'16px',alignItems:'stretch'}}>
                <div style={{flex:1, minHeight:'600px'}}>
                    <TranscriptionDisplay transcript={transcript} boxHeight={600} />
                </div>
                <div style={{flex:1, minHeight:'600px'}}>
                    <AnswerDisplay answer={answer} isLoading={isLoadingAnswer} boxHeight={600} />
                </div>
            </div>
        </div>
    );
}

export default InterviewAssistant;