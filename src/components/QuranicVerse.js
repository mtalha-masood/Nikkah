import React from 'react';
import './QuranicVerse.css';

const QuranicVerse = () => {
  return (
    <div className="quranic-verse">
      <div className="verse-container">
        <div className="verse-icon">☪️</div>
        <p className="verse-text">
          "And among His signs is that He created for you mates from among yourselves, 
          that you may dwell in tranquility with them, and He has put love and mercy 
          between your hearts. Verily in that are signs for those who reflect."
        </p>
        <p className="verse-reference">— Quran 30:21 (Ar-Rum)</p>
      </div>
    </div>
  );
};

export default QuranicVerse;

