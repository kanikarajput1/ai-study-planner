import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { callGemini, completionPct } from '../utils/helpers';

export default function Recommendations() {
  const { tasks, studyLogs, timerStats, apiKey } = useApp();

  const [context,   setContext]   = useState('');
  const [output,    setOutput]    = useState('');
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState('');
  const done    = tasks.filter(t => t.done);
  const pending = tasks.filter(t => !t.done);
  const pct     = completionPct(tasks);
  const totalHrs = studyLogs.reduce((a, l) => a + l.hours, 0);

  async function handleGenerate() {
    if (!apiKey) { alert('Please save your Gemini API key in the AI Planner tab first'); return; }

    setLoading(true);
    setError('');
    setOutput('Analyzing your study data with Gemini...');

    const prompt = `You are an expert academic coach and study strategist. Analyze this student's data and provide smart recommendations.

Student Data:
- Completed tasks (${done.length} total): ${done.slice(0,6).map(t => t.text).join(' | ') || 'None yet'}
- Pending tasks (${pending.length} total): ${pending.slice(0,6).map(t => t.text).join(' | ') || 'None'}
- Study hours logged: ${totalHrs.toFixed(1)} hours
- Pomodoro sessions completed: ${timerStats.s}
${context.trim() ? '- Student context: ' + context.trim() : ''}

Please provide a focused, actionable report with these exact sections:
1. Performance Analysis (2–3 sentences on what's going well)
2. Weak Areas to Address (based on pending tasks and patterns)
3. Top 3 Priority Focus Areas this week
4. Time Management Tip (one specific, practical suggestion)
5. 3-Day Action Plan (concrete daily goals)

Be encouraging, specific, and direct. No filler.`;

    try {

      const text = await callGemini(apiKey, prompt);
      setOutput(text);
    } catch (e) {
      setError(e.message);
      setOutput(`❌ Error: ${e.message}\n\nCheck that your Gemini API key is valid and has credits.`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="page-header">
        <div className="page-title">AI Smart Recommendations</div>
        <div className="page-desc">Personalised study insights powered by Gemini AI</div>
      </div>

      <div className="g2">


        <div className="card">
          <div className="ctitle">Generate Recommendations</div>
          <p style={{ fontSize: 13, color: 'var(--textmuted)', margin: '10px 0 14px', lineHeight: 1.7 }}>
          </p>

          <div className="ig">
            <label className="il">Additional Context (optional)</label>
            <textarea
              className="inp"
              value={context}
              onChange={e => setContext(e.target.value)}
              placeholder=""
            />
          </div>

          <button className="btn btn-p btn-full" onClick={handleGenerate} disabled={loading}>
            {loading ? <><span className="spin" />  Analysing...</> : 'Get AI Recommendations'}
          </button>

          {error && (
            <p style={{ marginTop: 8, fontSize: 11, color: '#f87171' }}>
              Check your Gemini API key has credits.
            </p>
          )}
        </div>

        <div className="card">
          <div className="ctitle">Your Task Summary</div>
          <div style={{ marginTop: 11 }}>
            <div style={{ marginBottom: 11 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: 'var(--textmuted)' }}>Overall Completion</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)' }}>{pct}%</span>
              </div>
              <div className="pw"><div className="pb" style={{ width: `${pct}%` }} /></div>
            </div>

            <div className="g2" style={{ gap: 9, marginTop: 12 }}>
              <div style={{
                background: 'rgba(52,211,153,.09)', border: '1px solid rgba(52,211,153,.18)',
                borderRadius: 10, padding: 13, textAlign: 'center',
              }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent)' }}>{done.length}</div>
                <div style={{ fontSize: 11, color: 'var(--textmuted)' }}>Completed</div>
              </div>
              <div style={{
                background: 'rgba(251,191,36,.09)', border: '1px solid rgba(251,191,36,.18)',
                borderRadius: 10, padding: 13, textAlign: 'center',
              }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: '#fbbf24' }}>{pending.length}</div>
                <div style={{ fontSize: 11, color: 'var(--textmuted)' }}>Pending</div>
              </div>
            </div>

            <div style={{ marginTop: 13 }}>
              {pending.length === 0 ? (
                <div style={{ fontSize: 12, color: 'var(--textsub)' }}>No pending tasks — excellent! </div>
              ) : (
                pending.slice(0, 5).map(t => (
                  <div key={t.id} className="rec-card">
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{t.text}</div>
                    <div style={{ fontSize: 11, color: 'var(--textsub)', marginTop: 2 }}>
                      {t.cat} · {t.pri} priority
                    </div>
                  </div>
                ))
              )}
            </div>

            <div style={{ marginTop: 12, padding: '10px 0', borderTop: '1px solid var(--cardborder)', fontSize: 12, color: 'var(--textmuted)' }}>
               {totalHrs.toFixed(1)} hours logged ·  {timerStats.s} Pomodoro sessions
            </div>
          </div>
        </div>
      </div>

      <div className="card mt-20">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div className="ctitle">AI Recommendations</div>
          {loading && <div className="spin" />}
        </div>
        <div className="aio" style={{ minHeight: 160, whiteSpace: 'pre-wrap' }}>
          {output || `Click "Get AI Recommendations" to receive personalised study advice based on your progress data.`}
        </div>
      </div>
    </div>
  );
}