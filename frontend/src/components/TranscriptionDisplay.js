// frontend/src/components/TranscriptionDisplay.js
import React from 'react';

function TranscriptionDisplay({ transcript, boxHeight }) {
    const height = boxHeight !== undefined ? boxHeight : 600;
    const [editText, setEditText] = React.useState(transcript);
    React.useEffect(() => {
        setEditText(transcript);
    }, [transcript]);
    return (
        <div className="transcription-display">
            <h2>Transcription (Editable)</h2>
            <textarea
                value={editText || ""}
                onChange={e => setEditText(e.target.value)}
                rows={30}
                style={{width:'100%',borderRadius:'8px',padding:'10px',fontSize:'1rem',minHeight:height,maxHeight:height}}
            />
        </div>
    );
}

export default TranscriptionDisplay;