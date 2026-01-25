import React, { useEffect } from 'react';
import { Play, Pause, RotateCcw, SkipForward, Bell, Timer as TimerIcon } from 'lucide-react';
import usePomodoroTimer from '../hooks/usePomodoroTimer';

const Timer = () => {
  const {
    timeLeft,
    isActive,
    isBreak,
    sessionCount,
    formatTime,
    toggleTimer,
    resetTimer,
    skipToBreak,
    skipToWork,
    requestNotificationPermission,
    setShortTime,
    totalTime
  } = usePomodoroTimer();

  useEffect(() => {
    // Request notification permission when component mounts
    requestNotificationPermission();
  }, []);

  const getTimerColor = () => {
    if (isBreak) return 'var(--secondary-color)';
    if (timeLeft < 300) return 'var(--accent-color)';
    return 'var(--text-color)';
  };

  return (
    <div className="pixel-border" style={{ textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h2 style={{ color: getTimerColor() }}>{isBreak ? 'BREAK TIME' : 'WORK TIME'}</h2>
        <div style={{ fontSize: '10px', display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--primary-color)' }}>
          <Bell size={12} />
          <span>Sessions: {sessionCount}</span>
        </div>
      </div>

      <div
        className="timer-display"
        style={{
          color: getTimerColor(),
          textShadow: `3px 3px 0px var(--shadow-color)`,
          marginBottom: '20px'
        }}
      >
        {formatTime(timeLeft)}
      </div>

      <div className="timer-controls">
        <button className="pixel-button" onClick={toggleTimer}>
          {isActive ? <Pause size={16} /> : <Play size={16} />}
          {isActive ? ' Pause' : ' Start'}
        </button>

        <button className="pixel-button secondary" onClick={resetTimer}>
          <RotateCcw size={16} /> Reset
        </button>

        <button className="pixel-button secondary" onClick={setShortTime} title="Set to 10s">
          <TimerIcon size={16} /> 10s
        </button>

        {!isBreak ? (
          <button className="pixel-button" onClick={skipToBreak} title="Skip to break">
            <SkipForward size={16} /> Break
          </button>
        ) : (
          <button className="pixel-button" onClick={skipToWork} title="Skip to work">
            <SkipForward size={16} /> Work
          </button>
        )}
      </div>

      {/* Progress indicator */}
      <div style={{ marginTop: '20px' }}>
        <div className="progress-bar-container">
          <div style={{
            width: `${(totalTime - timeLeft) / totalTime * 100}%`,
            height: '100%',
            background: getTimerColor(),
            transition: 'width 1s linear'
          }} />
        </div>
        <div style={{ fontSize: '8px', marginTop: '5px', opacity: 0.7 }}>
          {isBreak ? 'Break Progress' : 'Work Progress'}
        </div>
      </div>
    </div>
  );
};

export default Timer;
