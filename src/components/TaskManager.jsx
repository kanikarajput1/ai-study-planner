import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { completionPct } from '../utils/helpers';

const PRIORITY_EMOJI = { high: '🔴', medium: '🟡', low: '🟢' };

export default function TaskManager() {
  const { tasks, addTask, toggleTask, deleteTask } = useApp();

  const [text,      setText]      = useState('');
  const [cat,       setCat]       = useState('study');
  const [pri,       setPri]       = useState('high');
  const [filterCat, setFilterCat] = useState('all');
  function handleAdd() {
    if (!text.trim()) return;
    addTask(text.trim(), cat, pri);
    setText('');
  }

  const filtered = filterCat === 'all' ? tasks : tasks.filter(t => t.cat === filterCat);
  const pct      = completionPct(tasks);

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Task Manager</div>
        <div className="page-desc">Organize, track, and complete your study tasks</div>
      </div>

      <div className="g2">
        <div className="card">
          <div className="ctitle">Add New Task</div>
          <div style={{ marginTop: 13 }}>
            <div className="ig">
              <label className="il">Task Description</label>
              <input
                className="inp"
                value={text}
                onChange={e => setText(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAdd()}
                placeholder="Set A Task"
              />
            </div>

            <div className="g2" style={{ gap: 10 }}>
              <div className="ig">
                <label className="il">Category</label>
                <select className="inp" value={cat} onChange={e => setCat(e.target.value)}>
                  <option value="study"> Study</option>
                  <option value="revision"> Revision</option>
                  <option value="break"> Break</option>
                </select>
              </div>
              <div className="ig">
                <label className="il">Priority</label>
                <select className="inp" value={pri} onChange={e => setPri(e.target.value)}>
                  <option value="high">🔴 High</option>
                  <option value="medium">🟡 Medium</option>
                  <option value="low">🟢 Low</option>
                </select>
              </div>
            </div>

            <button className="btn btn-p btn-full" onClick={handleAdd}>
              + Add Task
            </button>
          </div>

          <hr className="divider" />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: 'var(--textmuted)' }}>Completion</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent)' }}>{pct}%</span>
          </div>
          <div className="pw"><div className="pb" style={{ width: `${pct}%` }} /></div>

          <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
            {['study','revision','break'].map(c => {
              const cnt = tasks.filter(t => t.cat === c);
              const done = cnt.filter(t => t.done).length;
              return (
                <div key={c} style={{ fontSize: 11, color: 'var(--textmuted)' }}>
                  {c === 'study' ? 'S' : c === 'revision' ? 'R' : 'B'} {done}/{cnt.length}
                </div>
              );
            })}
          </div>
        </div>

        <div className="card" style={{ maxHeight: 520, overflowY: 'auto' }}>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div className="ctitle">All Tasks ({tasks.length})</div>
            <div style={{ display: 'flex', gap: 5 }}>
              {['all','study','revision','break'].map(f => (
                <button
                  key={f}
                  className="btn btn-g"
                  onClick={() => setFilterCat(f)}
                  style={{
                    fontSize: 10, padding: '5px 10px',
                    borderColor: filterCat === f ? 'var(--accent)' : undefined,
                  }}
                >
                  {f === 'all' ? 'All' : f === 'study' ? 'S' : f === 'revision' ? 'R' : 'B'}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <div className="empty-ic"></div>
              No tasks here. Add one!
            </div>
          ) : (
            filtered.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={() => toggleTask(task.id)}
                onDelete={() => deleteTask(task.id)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Single task row ── */
function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 14px',
        background: 'var(--card)', border: '1px solid var(--cardborder)',
        borderRadius: 'var(--rsm)', marginBottom: 7,
        opacity: task.done ? 0.55 : 1, transition: 'all 0.18s',
      }}
    >
      {/* Checkbox */}
      <button
        onClick={onToggle}
        style={{
          width: 19, height: 19, borderRadius: 5, flexShrink: 0,
          border: '2px solid var(--cardborder)',
          background: task.done ? 'var(--accent)' : 'none',
          borderColor: task.done ? 'var(--accent)' : undefined,
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, color: task.done ? '#fff' : 'transparent',
          transition: 'all 0.18s',
        }}
      >
        ✓
      </button>

      {/* Text + tags */}
      <div style={{ flex: 1 }}>
        <div style={{
          fontSize: 13, color: 'var(--text)',
          textDecoration: task.done ? 'line-through' : 'none',
        }}>
          {task.text}
        </div>
        <div style={{ display: 'flex', gap: 5, marginTop: 3 }}>
          <span className={`tag tag-${task.cat}`}>{task.cat}</span>
          <span style={{ fontSize: 10, color: 'var(--textsub)' }}>
            {PRIORITY_EMOJI[task.pri]} {task.pri}
          </span>
        </div>
      </div>

      {/* Delete */}
      <button
        onClick={onDelete}
        style={{
          background: 'none', border: 'none', color: 'var(--textsub)',
          cursor: 'pointer', fontSize: 17, padding: '1px 5px', borderRadius: 4, lineHeight: 1,
        }}
      >
        ×
      </button>
    </div>
  );
}