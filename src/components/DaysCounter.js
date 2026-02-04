import React, { useState, useEffect } from 'react';
import './DaysCounter.css';

const DaysCounter = () => {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const nikkahDate = new Date('2020-02-05T00:00:00');
    
    const updateCounter = () => {
      const now = new Date();
      const diff = now - nikkahDate;
      
      const daysCount = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hoursCount = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutesCount = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secondsCount = Math.floor((diff % (1000 * 60)) / 1000);
      
      setDays(daysCount);
      setHours(hoursCount);
      setMinutes(minutesCount);
      setSeconds(secondsCount);
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="days-counter">
      <h2 className="counter-title">Days of Love & Happiness</h2>
      <div className="counter-grid">
        <div className="counter-item">
          <div className="counter-value">{days.toLocaleString()}</div>
          <div className="counter-label">Days</div>
        </div>
        <div className="counter-item">
          <div className="counter-value">{hours}</div>
          <div className="counter-label">Hours</div>
        </div>
        <div className="counter-item">
          <div className="counter-value">{minutes}</div>
          <div className="counter-label">Minutes</div>
        </div>
        <div className="counter-item">
          <div className="counter-value">{seconds}</div>
          <div className="counter-label">Seconds</div>
        </div>
      </div>
      <p className="counter-message">...and counting! 💕</p>
    </div>
  );
};

export default DaysCounter;

