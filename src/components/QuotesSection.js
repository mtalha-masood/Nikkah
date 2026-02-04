import React, { useState, useEffect } from 'react';
import './QuotesSection.css';

const quotes = [
  "In your smile, I see something more beautiful than the stars.",
  "You are my today and all of my tomorrows.",
  "Every moment with you is a blessing from Allah.",
  "You are not just my wife, you are my best friend and my everything.",
  "My heart belongs to you, today, tomorrow, and forever.",
  "In your eyes, I found my home. In your heart, I found my love.",
  "You are the answer to every prayer I've ever made.",
  "Being married to you is the greatest gift Allah has given me.",
  "Every day with you is better than the last.",
  "You are my peace, my joy, and my greatest blessing."
];

const QuotesSection = () => {
  const [currentQuote, setCurrentQuote] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="quotes-section">
      <h2 className="quotes-title">Words from My Heart</h2>
      <div className="quote-container">
        <div key={currentQuote} className="quote-card">
          <p className="quote-text">"{quotes[currentQuote]}"</p>
          <p className="quote-author">— Talha</p>
        </div>
      </div>
      <div className="quote-dots">
        {quotes.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentQuote ? 'active' : ''}`}
            onClick={() => setCurrentQuote(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default QuotesSection;

