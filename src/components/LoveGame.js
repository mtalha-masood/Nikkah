import React, { useState, useRef, useEffect } from 'react';
import './LoveGame.css';

const LoveGame = ({ onClose }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showFinal, setShowFinal] = useState(false);
  const noButtonRef = useRef(null);
  const [buttonPosition, setButtonPosition] = useState({ x: 0, y: 0 });
  const [showSuccess, setShowSuccess] = useState(false);
  const [noButtonEffect, setNoButtonEffect] = useState(null);
  const [noButtonDisabled, setNoButtonDisabled] = useState(false);

  const sillyQuestions = [
    {
      question: "Do you think I'm the luckiest man in the world?",
      yes: "Of course! You're absolutely right! 😊",
      no: "Hmm, let me think about that... 🤔"
    },
    {
      question: "Am I your favorite person?",
      yes: "Aww, you're so sweet! 💕",
      no: "Wait, what? 😱"
    },
    {
      question: "Do you enjoy our time together?",
      yes: "Me too! Every moment is special! ✨",
      no: "That can't be right! 😅"
    },
    {
      question: "Do I make you smile?",
      yes: "That's the best compliment! 😄",
      no: "I'll try harder then! 😊"
    },
    {
      question: "Are we the best team ever?",
      yes: "Absolutely! We're unstoppable! 💪",
      no: "No way! We definitely are! 🎉"
    }
  ];

  // Randomly assign effects to each question
  const effects = ['disappear', 'break', 'slide-out', 'burst'];
  const questionEffects = React.useMemo(() => 
    sillyQuestions.map(() => effects[Math.floor(Math.random() * effects.length)]),
    []
  );

  const handleYes = () => {
    // Reset button state for next question
    setNoButtonEffect(null);
    setNoButtonDisabled(false);
    
    if (currentQuestion < sillyQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowFinal(true);
    }
  };

  const handleNo = () => {
    if (noButtonDisabled) return;
    
    // Trigger the random effect for this question
    const effect = questionEffects[currentQuestion];
    setNoButtonEffect(effect);
    setNoButtonDisabled(true);
    
    // Reset after animation completes (button reappears)
    setTimeout(() => {
      setNoButtonEffect(null);
      setNoButtonDisabled(false);
    }, 1800);
  };

  const handleFinalYes = () => {
    setShowSuccess(true);
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  const handleFinalNo = (e) => {
    // Move button away from cursor
    if (noButtonRef.current) {
      const button = noButtonRef.current;
      const rect = button.getBoundingClientRect();
      const buttonX = rect.left + rect.width / 2;
      const buttonY = rect.top + rect.height / 2;
      
      const distanceX = e.clientX - buttonX;
      const distanceY = e.clientY - buttonY;
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
      
      // Move away if cursor is within 120px of button center
      if (distance < 120) {
        const angle = Math.atan2(distanceY, distanceX);
        // Move in opposite direction
        const newX = Math.cos(angle + Math.PI) * 200;
        const newY = Math.sin(angle + Math.PI) * 200;
        
        // Keep button within reasonable bounds
        const maxX = 200;
        const maxY = 200;
        const constrainedX = Math.max(-maxX, Math.min(maxX, newX));
        const constrainedY = Math.max(-maxY, Math.min(maxY, newY));
        
        setButtonPosition({ x: constrainedX, y: constrainedY });
      }
    }
  };

  const handleMouseMove = (e) => {
    if (showFinal && noButtonRef.current) {
      handleFinalNo(e);
    }
  };

  useEffect(() => {
    if (showFinal) {
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [showFinal]);

  const resetButtonPosition = () => {
    // Don't reset immediately, let it stay moved
    // This makes it harder to click
  };

  return (
    <div className="love-game-overlay" onClick={onClose}>
      <div className="love-game-modal" onClick={(e) => e.stopPropagation()}>
        <button className="game-close-btn" onClick={onClose}>×</button>
        
        {showSuccess ? (
          <div className="success-message">
            <div className="success-icon">💕</div>
            <h2>I Knew It!</h2>
            <p>You love me too! ❤️</p>
            <p className="success-subtitle">You made my day, Sara! I love you so much! 💖</p>
          </div>
        ) : showFinal ? (
          <div className="final-question">
            <h2 className="final-title">One Last Question...</h2>
            <div className="final-question-card">
              <p className="final-question-text">Do you love me, Sara? 💕</p>
              <div className="final-buttons">
                <button 
                  className="final-yes-btn"
                  onClick={handleFinalYes}
                >
                  Yes! I Love You! ❤️
                </button>
                <button
                  ref={noButtonRef}
                  className="final-no-btn"
                  style={{
                    transform: `translate(${buttonPosition.x}px, ${buttonPosition.y}px)`,
                    transition: buttonPosition.x === 0 && buttonPosition.y === 0 ? 'none' : 'transform 0.2s ease-out'
                  }}
                  onMouseMove={(e) => {
                    e.stopPropagation();
                    handleFinalNo(e);
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleFinalNo(e);
                  }}
                >
                  No 😢
                </button>
              </div>
              <p className="hint-text">Try clicking "No" if you dare! 😏</p>
            </div>
          </div>
        ) : (
          <div className="game-content">
            <h2 className="game-title">Let's Play a Game! 🎮</h2>
            <div className="question-card">
              <p className="question-number">Question {currentQuestion + 1} of {sillyQuestions.length}</p>
              <p className="question-text">{sillyQuestions[currentQuestion].question}</p>
              <div className="game-buttons">
                <button className="game-yes-btn" onClick={handleYes}>
                  Yes! ✅
                </button>
                <button 
                  className={`game-no-btn ${noButtonEffect ? `no-effect-${noButtonEffect}` : ''}`}
                  onClick={handleNo}
                  disabled={noButtonDisabled}
                >
                  No ❌
                </button>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${((currentQuestion + 1) / sillyQuestions.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoveGame;

