import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { greeting, formatDate, completionPct, mockWeekHours } from '../utils/helpers';

const CATS = [
  { n: 'study',    e: '' },
  { n: 'revision', e: '' },
  { n: 'break',    e: '' },
];

export default function Dashboard({ onNavigate }) {
  const { tasks, studyLogs, toggleTask } = useApp();

  const totalDone  = tasks.filter(t => t.done).length;
  const totalPend  = tasks.length - totalDone;
  const totalHrs   = studyLogs.reduce((a, l) => a + l.hours, 0);
  const pendingFew = tasks.filter(t => !t.done).slice(0, 4);

  const weekData = useMemo(() => mockWeekHours(), []);
  const maxH     = Math.max(...weekData.map(d => d.hours), 1);

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div className="page-title">{greeting()}, Scholar! </div>
          <div className="page-desc">Here's your study overview for today</div>
        </div>
        <span className="badge">{formatDate()}</span>
      </div>

      <div className="g4" style={{ marginBottom: 18 }}>
        <StatChip icon="📚" color="g" value={tasks.length}        label="Total Tasks"  />
        <StatChip icon="✅" color="t" value={totalDone}           label="Completed"    />
        <StatChip icon="⏳" color="e" value={totalPend}           label="Pending"      />
        <StatChip icon="⏰" color="l" value={totalHrs.toFixed(1)} label="Study Hours"  />
      </div>


      <div className="g2">


        <div className="card">
          <div className="ctitle">Today's Focus</div>
          <div className="csub">Pending tasks</div>
          <div style={{ marginTop: 12 }}>
            {pendingFew.length === 0 ? (
              <div className="empty">
                <div className="empty-ic"></div>
                All caught up! Great work.
                You have completed all your tasks for today!
              </div>
            ) : (
              pendingFew.map(task => (
                <div key={task.id} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '9px 13px', marginBottom: 7,
                  background: 'var(--card)', border: '1px solid var(--cardborder)',
                  borderRadius: 'var(--rsm)',
                }}>
                  <button
                    onClick={() => toggleTask(task.id)}
                    style={{
                      width: 17, height: 17, borderRadius: 4, flexShrink: 0,
                      border: '2px solid var(--cardborder)', background: 'none',
                      cursor: 'pointer',
                    }}
                  />
                  <div style={{ flex: 1, fontSize: 13, color: 'var(--text)' }}>{task.text}</div>
                  <span className={`tag tag-${task.cat}`}>{task.cat}</span>
                </div>
              ))
            )}
            {pendingFew.length > 0 && (
              <button
                className="btn btn-g btn-full"
                onClick={() => onNavigate('tasks')}
                style={{ marginTop: 4, fontSize: 12 }}
              >
                View all tasks →
              </button>
            )}
          </div>
        </div>

        <div className="card">
          <div className="ctitle">Weekly Study Hours</div>
          <div className="csub">Estimated distribution this week</div>
          <div className="barchart" style={{ marginTop: 14 }}>
            {weekData.map(d => (
              <div key={d.day} className="barcol">
                <div className="bar" style={{ height: Math.max(4, (d.hours / maxH) * 60) }} />
                <div className="barlabel">{d.day}</div>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 8, textAlign: 'center',
          }}>
            {[
              { label: 'This week', value: `${weekData.reduce((a,d)=>a+d.hours,0)}h` },
              { label: 'Daily avg',  value: `${(weekData.reduce((a,d)=>a+d.hours,0)/7).toFixed(1)}h` },
              { label: 'Best day',   value: `${Math.max(...weekData.map(d=>d.hours))}h` },
            ].map(s => (
              <div key={s.label} style={{ padding: '8px 0', borderRadius: 'var(--rsm)', background: 'var(--card)', border: '1px solid var(--cardborder)' }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--accent)' }}>{s.value}</div>
                <div style={{ fontSize: 10, color: 'var(--textsub)', marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card mt-20">
        <div className="ctitle">Progress by Category</div>
        <div className="csub">Task completion overview</div>
        <div style={{ marginTop: 16 }}>
          {CATS.map(c => {
            const ct  = tasks.filter(t => t.cat === c.n);
            const cd  = ct.filter(t => t.done);
            const pct = ct.length ? Math.round(cd.length / ct.length * 100) : 0;
            return (
              <div key={c.n} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 13 }}>{c.e} {c.n.charAt(0).toUpperCase() + c.n.slice(1)}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)' }}>{pct}%</span>
                </div>
                <div className="pw"><div className="pb" style={{ width: `${pct}%` }} /></div>
              </div>
            );
          })}

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}> Overall Completion</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--accentb)' }}>
                {completionPct(tasks)}%
              </span>
            </div>
            <div className="pw" style={{ height: 10 }}>
              <div className="pb" style={{ width: `${completionPct(tasks)}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 20, flexWrap: 'wrap' }}>
        {[
          { label: ' Generate Study Plan', page: 'planner' },
          { label: ' Start Pomodoro',       page: 'timer'   },
          { label: ' Get AI Advice',        page: 'recommend'},
        ].map(a => (
          <button key={a.page} className="btn btn-g" onClick={() => onNavigate(a.page)}>
            {a.label}
          </button>
        ))}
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