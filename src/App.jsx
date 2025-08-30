import React, { useState, useEffect } from 'react';
import TimeSetter from './components/TimeSetter';
import TimerDisplay from './components/TimerDisplay';
import ControlButtons from './components/ControlButtons';
import './App.css';

function App() {
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [originalTime, setOriginalTime] = useState(0);

  useEffect(() => {
    let interval = null;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prevTime => {
          if (prevTime <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft]);

  const handleTimeSet = (totalSeconds) => {
    setTimeLeft(totalSeconds);
    setOriginalTime(totalSeconds);
    setIsRunning(false);
  };

  const handleStart = () => {
    if (timeLeft > 0) {
      setIsRunning(true);
    }
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setTimeLeft(originalTime);
    setIsRunning(false);
  };

  return (
    <div className="App">
      <div className="container">
        <h1 className="app-title">⏰ Countdown Timer</h1>
        
        <TimeSetter onTimeSet={handleTimeSet} />
        
        <TimerDisplay 
          timeLeft={timeLeft} 
          isRunning={isRunning} 
        />
        
        <ControlButtons
          onStart={handleStart}
          onStop={handleStop}
          onReset={handleReset}
          isRunning={isRunning}
          hasTime={timeLeft > 0}
        />
      </div>
    </div>
  );
}

export default App;
