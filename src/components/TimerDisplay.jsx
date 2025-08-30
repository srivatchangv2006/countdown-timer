import React from 'react';

const TimerDisplay = ({ timeLeft, isRunning }) => {
  const formatTime = (totalSeconds) => {
    if (totalSeconds <= 0) return '00:00:00';
    
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="timer-display">
      <div className={`timer ${isRunning ? 'running' : ''}`}>
        <div className="time-display">
          {formatTime(timeLeft)}
        </div>
        <div className="timer-status">
          {timeLeft > 0 ? (isRunning ? '⏱️ Running...' : '⏸️ Paused') : '⏰ Time\'s Up!'}
        </div>
      </div>
    </div>
  );
};

export default TimerDisplay;
