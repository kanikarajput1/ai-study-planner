// src/context/AppContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';

const SAMPLE_TASKS = [
  { id: '1', text: 'Complete Chapter 5: Integration by Parts',  cat: 'study',    pri: 'high',   done: false, created: new Date().toISOString() },
  { id: '2', text: "Revise Newton's Laws of Motion",             cat: 'revision', pri: 'high',   done: true,  created: new Date().toISOString() },
  { id: '3', text: 'Practice organic chemistry reactions',       cat: 'study',    pri: 'medium', done: false, created: new Date().toISOString() },
  { id: '4', text: 'Take a 15-minute walk break',                cat: 'break',    pri: 'low',    done: false, created: new Date().toISOString() },
  { id: '5', text: 'Review Thermodynamics chapter notes',        cat: 'revision', pri: 'medium', done: true,  created: new Date().toISOString() },
  { id: '6', text: 'Solve past year exam paper (2023)',          cat: 'study',    pri: 'high',   done: false, created: new Date().toISOString() },
];

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [tasks,      setTasksState]   = useState(() => load('gemini_tasks',  SAMPLE_TASKS));
  const [events,     setEventsState]  = useState(() => load('gemini_events', []));
  const [studyLogs,  setLogsState]    = useState(() => load('gemini_logs',   []));
  const [timerStats, setTimerStats]   = useState(() => load('gemini_timer',  { s: 0, f: 0, b: 0 }));
  
  const [apiKey,     setApiKeyState]  = useState(() => localStorage.getItem('gemini_key') || '');
  const [darkMode,   setDarkMode]     = useState(true);

  useEffect(() => { localStorage.setItem('gemini_tasks',  JSON.stringify(tasks));      }, [tasks]);
  useEffect(() => { localStorage.setItem('gemini_events', JSON.stringify(events));     }, [events]);
  useEffect(() => { localStorage.setItem('gemini_logs',   JSON.stringify(studyLogs));  }, [studyLogs]);
  useEffect(() => { localStorage.setItem('gemini_timer',  JSON.stringify(timerStats)); }, [timerStats]);

  useEffect(() => {
    document.body.classList.toggle('light-mode', !darkMode);
  }, [darkMode]);

  function addTask(text, cat, pri) {
    setTasksState(prev => [...prev, {
      id: Date.now().toString(), text, cat, pri,
      done: false, created: new Date().toISOString(),
    }]);
  }
  function toggleTask(id) {
    setTasksState(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }
  function deleteTask(id) {
    setTasksState(prev => prev.filter(t => t.id !== id));
  }

  function addEvent(name, date, type) {
    setEventsState(prev => [...prev, { id: Date.now().toString(), name, date, type }]);
  }
  function deleteEvent(id) {
    setEventsState(prev => prev.filter(e => e.id !== id));
  }

  function addLog(subject, hours) {
    setLogsState(prev => [...prev, { id: Date.now().toString(), subject, hours, date: new Date().toISOString() }]);
  }

  function incrementTimerStats(type, focusDuration) {
    setTimerStats(prev => ({
      s: type === 'focus' ? prev.s + 1 : prev.s,
      f: type === 'focus' ? prev.f + focusDuration : prev.f,
      b: type === 'break' ? prev.b + 1 : prev.b,
    }));
  }

  /* ── API key helper ── */
  function saveApiKey(key) {


    localStorage.setItem('gemini_key', key);
    setApiKeyState(key);
  }

  return (
    <AppContext.Provider value={{
      tasks, addTask, toggleTask, deleteTask,
      events, addEvent, deleteEvent,
      studyLogs, addLog,
      timerStats, incrementTimerStats,
      apiKey, saveApiKey,
      darkMode, setDarkMode,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}