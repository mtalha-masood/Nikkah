import React, { useState, useEffect } from 'react';
import './App.css';
import DaysCounter from './components/DaysCounter';
import QuotesSection from './components/QuotesSection';
import QAModal from './components/QAModal';
import PopupCard from './components/PopupCard';
import QuranicVerse from './components/QuranicVerse';
import LoveGame from './components/LoveGame';

function App() {
  const [showPopup, setShowPopup] = useState(false);
  const [showQAModal, setShowQAModal] = useState(false);
  const [showLoveGame, setShowLoveGame] = useState(false);

  useEffect(() => {
    // Show popup card after 2 seconds
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="App">
      <header className="header">
        <div className="header-content">
          <h1 className="names-title">
            <span className="name">Talha</span>
            <span className="heart">💕</span>
            <span className="name">Sara</span>
          </h1>
          <p className="subtitle">Our Beautiful Journey Together</p>
        </div>
      </header>

      <main className="main-content">
        <DaysCounter />
        
        <QuranicVerse />
        
        <QuotesSection />
        
        <div className="action-buttons">
          <button 
            className="btn-romantic"
            onClick={() => setShowQAModal(true)}
          >
            💌 Open My Heart
          </button>
          <button 
            className="btn-romantic"
            onClick={() => setShowPopup(true)}
          >
            📜 Read My Letter
          </button>
          <button 
            className="btn-romantic btn-game"
            onClick={() => setShowLoveGame(true)}
          >
            🎮 Play a Game
          </button>
        </div>
      </main>

      {showPopup && <PopupCard onClose={() => setShowPopup(false)} />}
      {showQAModal && <QAModal onClose={() => setShowQAModal(false)} />}
      {showLoveGame && <LoveGame onClose={() => setShowLoveGame(false)} />}

      <footer className="footer">
        <p>Made with ❤️ for my beautiful wife</p>
        <p className="date">Nikkah: February 5, 2020</p>
      </footer>
    </div>
  );
}

export default App;

