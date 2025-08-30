import React from 'react';

const ControlButtons = ({ onStart, onStop, onReset, isRunning, hasTime }) => {
  return (
    <div className="control-buttons">
      <button
        onClick={onStart}
        disabled={!hasTime || isRunning}
        className="control-btn start-btn"
      >
        ▶️ Start
      </button>
      <button
        onClick={onStop}
        disabled={!isRunning}
        className="control-btn stop-btn"
      >
        ⏸️ Stop
      </button>
      <button
        onClick={onReset}
        disabled={!hasTime}
        className="control-btn reset-btn"
      >
        🔄 Reset
      </button>
    </div>
  );
};

export default ControlButtons;
