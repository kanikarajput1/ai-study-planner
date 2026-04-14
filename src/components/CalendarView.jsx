import { useState } from 'react';
import { useApp } from '../context/AppContext';

const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];
const DAY_LABELS = ['Su','Mo','Tu','We','Th','Fr','Sa'];

export default function CalendarView() {
  const { events, addEvent, deleteEvent } = useApp();

  const today = new Date();
  const [year,  setYear]  = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const [evName, setEvName] = useState('');
  const [evDate, setEvDate] = useState('');
  const [evType, setEvType] = useState('exam');

  function navMonth(dir) {
    let m = month + dir, y = year;
    if (m > 11) { m = 0; y++; }
    if (m < 0)  { m = 11; y--; }
    setMonth(m); setYear(y);
  }

  function handleAdd() {
    if (!evName.trim() || !evDate) { alert('Please enter event name and date'); return; }
    addEvent(evName.trim(), evDate, evType);
    setEvName('');
  }

  const firstDay     = new Date(year, month, 1).getDay();
  const daysInMonth  = new Date(year, month + 1, 0).getDate();
  const daysInPrev   = new Date(year, month, 0).getDate();

  const cells = [];

  for (let i = 0; i < firstDay; i++) {
    cells.push({ day: daysInPrev - firstDay + i + 1, type: 'other' });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const ds = `${year}-${String(month + 1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const ev = events.find(e => e.date === ds);
    cells.push({
      day: d, type: 'current', dateStr: ds,
      isToday: today.getDate() === d && today.getMonth() === month && today.getFullYear() === year,
      isDeadline: ev?.type === 'exam',
      hasEvent: !!ev && ev.type !== 'exam',
      evName: ev?.name || '',
    });
  }

  let extra = 0;
  while ((cells.length + extra) % 7 !== 0) extra++;
  for (let i = 1; i <= extra; i++) cells.push({ day: i, type: 'other' });


  const upcoming = events
    .filter(e => new Date(e.date) >= new Date(today.toDateString()))
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 6);

  return (
    <div>

      <div className="page-header">
        <div className="page-title">Calendar</div>
        <div className="page-desc">Track your study schedule and exam deadlines</div>
      </div>

      <div className="g2">

        <div className="card">

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="ctitle">{MONTH_NAMES[month]} {year}</div>
            <div style={{ display: 'flex', gap: 7 }}>
              <button className="btn btn-g" onClick={() => navMonth(-1)} style={{ padding: '5px 12px' }}>←</button>
              <button className="btn btn-g" onClick={() => navMonth(1)}  style={{ padding: '5px 12px' }}>→</button>
            </div>
          </div>

          <div className="cal-grid">
            {DAY_LABELS.map(d => <div key={d} className="cal-header">{d}</div>)}

            {cells.map((cell, i) => (
              <div
                key={i}
                className={[
                  'cal-day',
                  cell.type === 'other'  ? 'other-month' : '',
                  cell.isToday           ? 'today'       : '',
                  cell.isDeadline        ? 'deadline'    : '',
                  cell.hasEvent          ? 'has-ev'      : '',
                ].join(' ')}
                title={cell.evName}
              >
                {cell.day}
              </div>
            ))}
          </div>

          <div style={{ marginTop: 12, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Legend dot="var(--accent)" label="Study session" />
            <Legend dot="#f87171"       label="Exam/Deadline" />
            <Legend dot="rgba(52,211,153,.3)" label="Today" square />
          </div>
        </div>

        <div className="card">
          <div className="ctitle">Add Event / Deadline</div>
          <div style={{ marginTop: 13 }}>
            <div className="ig">
              <label className="il">Event Name</label>
              <input className="inp" value={evName} onChange={e => setEvName(e.target.value)}
                placeholder="Add Event" />
            </div>
            <div className="ig">
              <label className="il">Date</label>
              <input className="inp" type="date" value={evDate} onChange={e => setEvDate(e.target.value)} />
            </div>
            <div className="ig">
              <label className="il">Type</label>
              <select className="inp" value={evType} onChange={e => setEvType(e.target.value)}>
                <option value="exam">Exam</option>
                <option value="study">Study Session</option>
                <option value="deadline">Deadline</option>
              </select>
            </div>
            <button className="btn btn-p btn-full" onClick={handleAdd}>
              + Add to Calendar
            </button>
          </div>

          <hr className="divider" />

          <div className="ctitle" style={{ marginBottom: 9 }}>Upcoming Events</div>
          {upcoming.length === 0 ? (
            <div style={{ fontSize: 12, color: 'var(--textsub)' }}>No upcoming events. Add one!</div>
          ) : (
            upcoming.map(ev => (
              <div key={ev.id} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 0', borderBottom: '1px solid var(--cardborder)',
              }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 7, fontSize: 15,
                  background: ev.type === 'exam' ? 'rgba(239,68,68,.1)' : 'rgba(52,211,153,.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {ev.type === 'exam' ? '' : ''}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{ev.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--textsub)' }}>
                    {new Date(ev.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
                <button
                  onClick={() => deleteEvent(ev.id)}
                  style={{ background: 'none', border: 'none', color: 'var(--textsub)', cursor: 'pointer', fontSize: 17 }}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function Legend({ dot, label, square }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{
        width: 8, height: 8,
        borderRadius: square ? 2 : '50%',
        background: dot,
      }} />
      <span style={{ fontSize: 10, color: 'var(--textmuted)' }}>{label}</span>
    </div>
  );
}