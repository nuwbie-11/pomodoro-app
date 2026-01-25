import { useState, useEffect, useRef } from 'react';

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
      setTimeLeft(savedTime || (savedIsBreak ? 5 * 60 : 25 * 60));
      setTotalTime(savedIsBreak ? 5 * 60 : 25 * 60);
      setIsBreak(savedIsBreak || false);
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

  // Timer logic
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
      if (timeLeft === 0 && isActive) {
        handleTimerComplete();
      }
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive, timeLeft]);

  const handleTimerComplete = () => {
    setIsActive(false);

    // Play notification sound (simple beep using Web Audio API)
    playNotificationSound();

    if (!isBreak) {
      // Just finished a work session
      setSessionCount(prev => prev + 1);
      setIsBreak(true);
      setTimeLeft(5 * 60); // 5 minute break
      setTotalTime(5 * 60);

      // Show notification
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Time for a break! 🎮', {
          body: 'You\'ve completed a Pomodoro session!',
          icon: '/vite.svg'
        });
      }
    } else {
      // Just finished a break
      setIsBreak(false);
      setTimeLeft(25 * 60); // 25 minute work session
      setTotalTime(25 * 60);

      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Back to work! 💪', {
          body: 'Break time is over, let\'s be productive!',
          icon: '/vite.svg'
        });
      }
    }
  };

  const playNotificationSound = () => {
    // Create a simple beep using Web Audio API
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
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    clearInterval(intervalRef.current);
    const time = isBreak ? 5 * 60 : 25 * 60;
    setTimeLeft(time);
    setTotalTime(time);
  };

  const skipToBreak = () => {
    setIsActive(false);
    clearInterval(intervalRef.current);
    setIsBreak(true);
    setTimeLeft(5 * 60);
    setTotalTime(5 * 60);
  };

  const skipToWork = () => {
    setIsActive(false);
    clearInterval(intervalRef.current);
    setIsBreak(false);
    setTimeLeft(25 * 60);
    setTotalTime(25 * 60);
  };

  const setShortTime = () => {
    setIsActive(false);
    clearInterval(intervalRef.current);
    setTimeLeft(10);
    setTotalTime(10);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Request notification permission on first use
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
