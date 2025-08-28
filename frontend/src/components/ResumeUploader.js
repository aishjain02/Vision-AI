// frontend/src/components/ResumeUploader.js
import React, { useState } from 'react';

const extractTextFromFile = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = (e) => reject(e);
        reader.readAsText(file); // Assumes plain text for simplicity
    });
};

function ResumeUploader({ onUpload }) {
     const [fileName, setFileName] = useState('');

    const handleFileChange = async (event) => {
        const file = event.target.files[0];
        if (file) {
            setFileName(file.name);
            try {
                const text = await extractTextFromFile(file);
                onUpload(text);
            } catch (error) {
                console.error("Error reading file:", error);
                alert("Failed to read the file. Please try a .txt file.");
                setFileName('');
            }
        }
    };

    return (
        <div className="resume-uploader">
            <label htmlFor="resume-upload">Upload your Resume (Text only for demo): </label>
            <input
                type="file"
                id="resume-upload"
                accept=".txt"
                onChange={handleFileChange}
            />
            {fileName && <p>Uploaded: {fileName}</p>}
        </div>
    );
}

export default ResumeUploader;