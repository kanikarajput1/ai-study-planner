import { useState, useEffect, useRef, useCallback } from 'react';

const CIRCUMFERENCE = 2 * Math.PI * 90; // SVG circle r=90

export function useTimer(onSessionComplete) {
  const [focusMins,  setFocusMins]  = useState(25);
  const [breakMins,  setBreakMins]  = useState(5);
  const [isBreak,    setIsBreak]    = useState(false);
  const [running,    setRunning]    = useState(false);
  const [secsLeft,   setSecsLeft]   = useState(25 * 60);
  const [sessionNum, setSessionNum] = useState(1);

  const intervalRef = useRef(null);

  const totalSecs  = (isBreak ? breakMins : focusMins) * 60;
  const progress   = secsLeft / totalSecs;          // 0..1
  const dashOffset = CIRCUMFERENCE * (1 - progress);
  const displayTime = `${String(Math.floor(secsLeft / 60)).padStart(2, '0')}:${String(secsLeft % 60).padStart(2, '0')}`;

  useEffect(() => () => clearInterval(intervalRef.current), []);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSecsLeft(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            const finishedBreak = isBreak;
            setIsBreak(b => !b);                       // flip mode
            setSecsLeft((finishedBreak ? focusMins : breakMins) * 60);
            if (!finishedBreak) setSessionNum(n => n + 1);
            onSessionComplete?.(finishedBreak ? 'break' : 'focus', focusMins);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const toggle = useCallback(() => setRunning(r => !r), []);

  const reset = useCallback(() => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setIsBreak(false);
    setSecsLeft(focusMins * 60);
    setSessionNum(1);
  }, [focusMins]);

  const switchMode = useCallback((mode) => {
    clearInterval(intervalRef.current);
    setRunning(false);
    const newBreak = mode === 'break';
    setIsBreak(newBreak);
    setSecsLeft((newBreak ? breakMins : focusMins) * 60);
  }, [focusMins, breakMins]);

  const updateDurations = useCallback((newFocus, newBreak) => {
    setFocusMins(newFocus);
    setBreakMins(newBreak);
    clearInterval(intervalRef.current);
    setRunning(false);
    setIsBreak(false);
    setSecsLeft(newFocus * 60);
  }, []);

  return {
    focusMins, breakMins,
    isBreak, running, secsLeft,
    sessionNum, displayTime,
    dashOffset, circumference: CIRCUMFERENCE,
    toggle, reset, switchMode, updateDurations,
  };
}