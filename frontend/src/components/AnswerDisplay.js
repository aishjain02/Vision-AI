// frontend/src/components/AnswerDisplay.js
import React from 'react';

function AnswerDisplay({ answer, isLoading, boxHeight }) {
	const height = boxHeight !== undefined ? boxHeight : 600;
	return (
		<div className="answer-display" style={{height:height,overflowY:'auto'}}>
			<h2>AI Answer</h2>
			<div className="answer-text" style={{minHeight:'500px',whiteSpace:'pre-line'}}>
				{isLoading ? 'Loading answer...' : (answer || 'No answer yet.')}
			</div>
		</div>
	);
}

export default AnswerDisplay;