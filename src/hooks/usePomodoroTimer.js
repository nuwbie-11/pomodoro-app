import { useState, useEffect, useRef, useCallback } from 'react';

const usePomodoroTimer = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);
  const [totalTime, setTotalTime] = useState(25 * 60);
  const intervalRef = useRef(null);

  // Load saved state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('pomodoroTimer');
    if (saved) {
      const { timeLeft: savedTime, isBreak: savedIsBreak, sessionCount: savedCount } = JSON.parse(saved);
      const isBreakVal = savedIsBreak || false;
      const defaultTime = isBreakVal ? 5 * 60 : 25 * 60;

      setTimeLeft(savedTime || defaultTime);
      setTotalTime(defaultTime);
      setIsBreak(isBreakVal);
      setSessionCount(savedCount || 0);
    }
  }, []);

  // Save state to localStorage
  useEffect(() => {
    localStorage.setItem('pomodoroTimer', JSON.stringify({
      timeLeft,
      isBreak,
      sessionCount
    }));
  }, [timeLeft, isBreak, sessionCount]);

  // Helper to update timer configuration
  const updateTimerConfig = useCallback((seconds, breakState = null) => {
    setIsActive(false);
    if (breakState !== null) setIsBreak(breakState);
    setTimeLeft(seconds);
    setTotalTime(seconds);
  }, []);

  const playNotificationSound = useCallback(() => {
    // Create a simple beep using Web Audio API
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.type = 'square'; // Retro-style square wave

      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
      console.warn('Audio context failed', e);
    }
  }, []);

  const handleTimerComplete = useCallback(() => {
    setIsActive(false);
    playNotificationSound();

    if (!isBreak) {
      // Just finished a work session
      setSessionCount(prev => prev + 1);
      updateTimerConfig(5 * 60, true);

      // Show notification
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Time for a break! 🎮', {
          body: "You've completed a Pomodoro session!",
          icon: '/vite.svg'
        });
      }
    } else {
      // Just finished a break
      updateTimerConfig(25 * 60, false);

      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Back to work! 💪', {
          body: 'Break time is over, let\'s be productive!',
          icon: '/vite.svg'
        });
      }
    }
  }, [isBreak, playNotificationSound, updateTimerConfig]);

  // Timer logic - Refactored for efficiency
  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((time) => {
          if (time <= 1) {
            clearInterval(intervalRef.current);
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive]);

  // Handle completion when timeLeft reaches 0
  useEffect(() => {
    if (timeLeft === 0 && isActive) {
      handleTimerComplete();
    }
  }, [timeLeft, isActive, handleTimerComplete]);

  const toggleTimer = () => setIsActive(prev => !prev);
  const resetTimer = () => updateTimerConfig(isBreak ? 5 * 60 : 25 * 60);
  const skipToBreak = () => updateTimerConfig(5 * 60, true);
  const skipToWork = () => updateTimerConfig(25 * 60, false);
  const setShortTime = () => updateTimerConfig(10);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const requestNotificationPermission = () => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  };

  return {
    timeLeft,
    totalTime,
    isActive,
    isBreak,
    sessionCount,
    formatTime,
    toggleTimer,
    resetTimer,
    skipToBreak,
    skipToWork,
    requestNotificationPermission,
    setShortTime
  };
};

export default usePomodoroTimer;
