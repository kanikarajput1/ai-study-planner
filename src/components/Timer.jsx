import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useTimer } from '../hooks/useTimer';

export default function Timer() {
  const { timerStats, incrementTimerStats } = useApp();

  const [focusInput, setFocusInput] = useState(25);
  const [breakInput, setBreakInput] = useState(5);

  const {
    isBreak, running, sessionNum,
    displayTime, dashOffset, circumference,
    toggle, reset, switchMode, updateDurations,
  } = useTimer((completedType, focusMins) => {
    incrementTimerStats(completedType, focusMins);
  });

  function handleDurationChange() {
    updateDurations(Number(focusInput), Number(breakInput));
  }

  return (
    <div>
      <div className="page-header">
        <div className="page-title">⏱ Pomodoro Timer</div>
        <div className="page-desc">25 min focus + 5 min break — build deep, sustainable study habits</div>
      </div>

      <div style={{ maxWidth: 480, margin: '0 auto' }}>

        <div className="card" style={{ textAlign: 'center' }}>

          <div style={{ margin: '18px 0' }}>
            <div className="timer-wrap">
              <svg className="timer-svg" width="210" height="210" viewBox="0 0 210 210">
                <defs>
                  <linearGradient id="tg" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%"   stopColor="#10b981" />
                    <stop offset="100%" stopColor="#4ade80" />
                  </linearGradient>
                </defs>
                <circle className="t-track" cx="105" cy="105" r="90" />
                <circle
                  className="t-prog"
                  cx="105" cy="105" r="90"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
              </svg>

              <div className="t-display">
                <div className="t-time">{displayTime}</div>
                <div className="t-mode">{isBreak ? 'Break Time' : 'Focus Time'}</div>
                <div className="t-sess">Session {sessionNum}</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 9, justifyContent: 'center' }}>
            <button className="btn btn-g" onClick={() => switchMode('focus')}> Focus</button>
            <button className="btn btn-p" onClick={toggle}>
              {running ? '⏸ Pause' : '▶ Start'}
            </button>
            <button className="btn btn-g" onClick={() => switchMode('break')}> Break</button>
          </div>
          <button className="btn btn-g" onClick={reset} style={{ marginTop: 9 }}>↺ Reset</button>

          <hr className="divider" />

          <div className="g3" style={{ gap: 9, textAlign: 'left' }}>
          </div>
        </div>

        <div className="card mt-16">
          <div className="ctitle">Custom Durations</div>
          <div className="g2" style={{ gap: 10, marginTop: 12 }}>
            <div className="ig">
              <label className="il">Focus (minutes)</label>
              <input
                className="inp" type="number" min="1" max="60"
                value={focusInput}
                onChange={e => setFocusInput(e.target.value)}
              />
            </div>
            <div className="ig">
              <label className="il">Break (minutes)</label>
              <input
                className="inp" type="number" min="1" max="30"
                value={breakInput}
                onChange={e => setBreakInput(e.target.value)}
              />
            </div>
          </div>
          <button className="btn btn-g btn-full" onClick={handleDurationChange}>
            Apply Durations
          </button>
        </div>

        {/* ── Tips card ── */}
        <div className="card mt-16">
          <div className="ctitle">Pomodoro Tips</div>
          <ul style={{ marginTop: 10, paddingLeft: 16, fontSize: 12, color: 'var(--textmuted)', lineHeight: 2 }}>
            <li>Work on one task per session — no multitasking</li>
            <li>After 4 sessions, take a longer 15–30 min break</li>
            <li>Put your phone face-down during focus time</li>
            <li>Note distracting thoughts; return to them later</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function StatChip({ icon, color, value, label }) {
  return (
    <div className="sc">
      <div className={`sic ${color}`}>{icon}</div>
      <div>
        <div className="snum">{value}</div>
        <div className="slabel">{label}</div>
      </div>
    </div>
  );
}