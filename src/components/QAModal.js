import React, { useState } from 'react';
import './QAModal.css';

const QAModal = ({ onClose }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const questions = [
    {
      question: "Do you know how much I love you?",
      answer: "More than all the stars in the sky, more than all the grains of sand on every beach. My love for you is infinite and grows stronger every single day. You are my everything, Sara. ❤️"
    },
    {
      question: "What do you love most about me?",
      answer: "Everything! Your beautiful smile, your kind heart, your strength, your laughter, the way you care for others, and the way you make every day brighter. But most of all, I love that you chose to spend your life with me. 💕"
    },
    {
      question: "What's your favorite memory with me?",
      answer: "Every single moment with you is my favorite, but if I had to choose, it would be our Nikkah day - the day I became the luckiest man in the world. Every day since then has been a blessing. 🌟"
    },
    {
      question: "What do you wish for our future?",
      answer: "I wish for countless more years of love, laughter, and happiness together. I wish to grow old with you, to share every joy and overcome every challenge together. I wish for a lifetime of making beautiful memories with you, my love. ✨"
    }
  ];

  const handleNext = () => {
    if (showAnswer) {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setShowAnswer(false);
      } else {
        onClose();
      }
    } else {
      setShowAnswer(true);
    }
  };

  return (
    <div className="qa-modal-overlay" onClick={onClose}>
      <div className="qa-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="qa-content">
          <h2 className="qa-title">Questions from My Heart</h2>
          <div className="question-card">
            <p className="question-text">{questions[currentQuestion].question}</p>
            {showAnswer && (
              <div className="answer-card">
                <p className="answer-text">{questions[currentQuestion].answer}</p>
              </div>
            )}
          </div>
          <button className="qa-button" onClick={handleNext}>
            {showAnswer 
              ? (currentQuestion < questions.length - 1 ? 'Next Question →' : 'Close')
              : 'See Answer 💕'}
          </button>
          <div className="qa-progress">
            {questions.map((_, index) => (
              <span
                key={index}
                className={`progress-dot ${index <= currentQuestion ? 'completed' : ''} ${index === currentQuestion ? 'active' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QAModal;

