import React, { useState } from 'react';

const TimeSetter = ({ onTimeSet }) => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const totalSeconds = hours * 3600 + minutes * 60 + parseInt(seconds);
    if (totalSeconds > 0) {
      onTimeSet(totalSeconds);
    }
  };

  return (
    <div className="time-setter">
      <h2>Set Countdown Timer</h2>
      <form onSubmit={handleSubmit} className="time-form">
        <div className="time-inputs">
          <div className="time-input-group">
            <label htmlFor="hours">Hours</label>
            <input
              type="number"
              id="hours"
              min="0"
              max="99"
              value={hours}
              onChange={(e) => setHours(parseInt(e.target.value) || 0)}
            />
          </div>
          <div className="time-input-group">
            <label htmlFor="minutes">Minutes</label>
            <input
              type="number"
              id="minutes"
              min="0"
              max="59"
              value={minutes}
              onChange={(e) => setMinutes(parseInt(e.target.value) || 0)}
            />
          </div>
          <div className="time-input-group">
            <label htmlFor="seconds">Seconds</label>
            <input
              type="number"
              id="seconds"
              min="0"
              max="59"
              value={seconds}
              onChange={(e) => setSeconds(parseInt(e.target.value) || 0)}
            />
          </div>
        </div>
        <button type="submit" className="set-time-btn">
          Set Timer
        </button>
      </form>
    </div>
  );
};

export default TimeSetter;
