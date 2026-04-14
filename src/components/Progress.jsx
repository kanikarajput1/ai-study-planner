import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { completionPct, mockWeekHours } from '../utils/helpers';

const CATS = [
  { n: 'study',    e: '📚' },
  { n: 'revision', e: '🔄' },
  { n: 'break',    e: '☕' },
];

export default function Progress() {
  const { tasks, studyLogs, timerStats, addLog } = useApp();

  const [subjectInput, setSubjectInput] = useState('');
  const [hoursInput,   setHoursInput]   = useState('1');

  const totalDone  = tasks.filter(t => t.done).length;
  const totalPend  = tasks.length - totalDone;
  const totalHours = studyLogs.reduce((a, l) => a + l.hours, 0);
  const weekData   = useMemo(() => mockWeekHours(), []);   
  const maxHours   = Math.max(...weekData.map(d => d.hours), 1);

  function handleLog() {
    const subject = subjectInput.trim();
    const hours   = parseFloat(hoursInput);
    if (!subject || isNaN(hours) || hours <= 0) return;
    addLog(subject, hours);
    setSubjectInput('');
  }

  return (
    <div>
      <div className="page-header">
        <div className="page-title"> Progress Tracker</div>
        <div className="page-desc">Monitor your study performance and growth</div>
      </div>

      <div className="g4" style={{ marginBottom: 18 }}>
        <StatChip icon="✅" color="g" value={totalDone}           label="Tasks Done"  />
        <StatChip icon="⏳" color="t" value={totalPend}           label="Pending"     />
        <StatChip icon="⏰" color="e" value={totalHours.toFixed(1)} label="Hrs Logged" />
        <StatChip icon="🔥" color="l" value={timerStats.s}        label="Pomodoros"  />
      </div>

      <div className="g2">

        <div className="card">
          <div className="ctitle">Category Breakdown</div>
          <div style={{ marginTop: 14 }}>
            {CATS.map(c => {
              const ct  = tasks.filter(t => t.cat === c.n);
              const cd  = ct.filter(t => t.done);
              const pct = ct.length ? Math.round(cd.length / ct.length * 100) : 0;
              return (
                <div key={c.n} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 13 }}>{c.e} {c.n.charAt(0).toUpperCase() + c.n.slice(1)}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)' }}>
                      {cd.length}/{ct.length} · {pct}%
                    </span>
                  </div>
                  <div className="pw" style={{ height: 8 }}>
                    <div className="pb" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}

            <div style={{ marginTop: 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 13 }}>Overall</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accentb)' }}>
                  {completionPct(tasks)}%
                </span>
              </div>
              <div className="pw" style={{ height: 10 }}>
                <div className="pb" style={{ width: `${completionPct(tasks)}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="ctitle">Weekly Activity</div>
          <div className="csub">Estimated study hours per day</div>
          <div className="barchart" style={{ height: 100, marginTop: 14 }}>
            {weekData.map(d => (
              <div key={d.day} className="barcol">
                <div className="bar" style={{ height: Math.max(4, (d.hours / maxHours) * 88) }} />
                <div className="barlabel">{d.day}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card mt-20">
        <div className="ctitle">Log Study Hours</div>
        <div className="g3" style={{ gap: 10, marginTop: 13 }}>
          <div className="ig">
            <label className="il">Subject</label>
            <input
              className="inp" value={subjectInput}
              onChange={e => setSubjectInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLog()}
              placeholder=""
            />
          </div>
          <div className="ig">
            <label className="il">Hours Studied</label>
            <input
              className="inp" type="number" min="0.5" max="12" step="0.5"
              value={hoursInput} onChange={e => setHoursInput(e.target.value)}
            />
          </div>
          <div className="ig" style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button className="btn btn-p btn-full" onClick={handleLog}>Log Hours</button>
          </div>
        </div>

        {/* Recent sessions */}
        {studyLogs.length > 0 ? (
          <div style={{ marginTop: 13 }}>
            <div className="ctitle" style={{ marginBottom: 8 }}>Recent Sessions</div>
            {[...studyLogs].reverse().slice(0, 6).map(log => (
              <div key={log.id} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '7px 0', borderBottom: '1px solid var(--cardborder)',
              }}>
                <div style={{ fontSize: 12, fontWeight: 600, flex: 1 }}>{log.subject}</div>
                <span className="badge">{log.hours}h</span>
                <div style={{ fontSize: 10, color: 'var(--textsub)' }}>
                  {new Date(log.date).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ fontSize: 12, color: 'var(--textsub)', marginTop: 10 }}>
            No study sessions logged yet.
          </div>
        )}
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