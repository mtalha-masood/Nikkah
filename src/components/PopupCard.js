import React, { useState } from 'react';
import './PopupCard.css';

const PopupCard = ({ onClose }) => {
  const [isOpen, setIsOpen] = useState(false);

  React.useEffect(() => {
    setTimeout(() => setIsOpen(true), 100);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(onClose, 300);
  };

  return (
    <div className={`popup-overlay ${isOpen ? 'open' : ''}`} onClick={handleClose}>
      <div className={`popup-card ${isOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
        <button className="popup-close" onClick={handleClose}>×</button>
        <div className="letter-content">
          <div className="letter-header">
            <h2>My Dearest Sara,</h2>
          </div>
          <div className="letter-body">
            <p>
              As I sit here thinking about our journey together, my heart fills with overwhelming gratitude 
              and love. It's been an incredible journey since February 5, 2020, and every single day with 
              you has been a blessing.
            </p>
            <p>
              You are not just my wife; you are my best friend, my confidant, my partner in every sense of 
              the word. Your smile lights up my world, your laughter is my favorite sound, and your presence 
              makes everything better.
            </p>
            <p>
              I want you to know that I love you more than words can express. I love the way you care for 
              others, your strength, your kindness, and the beautiful person you are inside and out. I am 
              grateful to Allah every day for bringing you into my life.
            </p>
            <p>
              On this special day, I want to remind you that you are loved beyond measure. You are cherished, 
              you are valued, and you are my everything. Here's to many more years of love, laughter, and 
              beautiful memories together.
            </p>
            <p className="letter-signature">
              Forever yours,<br />
              <span className="signature-name">Talha</span>
            </p>
          </div>
          <div className="letter-hearts">💕 ❤️ 💕</div>
        </div>
      </div>
    </div>
  );
};

export default PopupCard;

