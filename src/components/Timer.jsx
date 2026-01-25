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
  }, [requestNotificationPermission]);

  const getTimerColor = () => {
    if (isBreak) return 'var(--secondary-color)';
    if (timeLeft < 300) return 'var(--accent-color)';
    return 'var(--text-color)';
  };

  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  return (
    <div className="pixel-border timer-card">
      <header className="timer-header">
        <h2 className="timer-title" style={{ color: getTimerColor() }}>
          {isBreak ? 'BREAK TIME' : 'WORK TIME'}
        </h2>
        <div className="timer-stats">
          <Bell size={12} />
          <span>SESSIONS: {sessionCount}</span>
        </div>
      </header>

      <div
        className="timer-display"
        style={{
          color: getTimerColor(),
          textShadow: `4px 4px 0px var(--shadow-color)`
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
      <section className="timer-progress-section">
        <div className="progress-bar-container">
          <div style={{
            width: `${progress}%`,
            height: '100%',
            background: getTimerColor(),
            transition: 'width 1s linear'
          }} />
        </div>
        <div className="progress-label">
          {isBreak ? 'Break Progress' : 'Work Progress'}
        </div>
      </section>
    </div>
  );
};

export default Timer;
