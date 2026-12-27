import React from 'react';
import '../../components/style/card.css';

function Card({ word, handleClick, clicked }) {
    return (
        <div className="separate-cards">
            <p className="english-word">{word.english}</p>
            <p className="transcription">{word.transcription}</p>

            {clicked ? (
                <p className="russian-word">{word.russian}</p>
            ) : (
                <button onClick={handleClick}>Translate</button>
            )}
        </div>
    );
}

export default Card;
