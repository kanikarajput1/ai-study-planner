import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { callGemini, parsePlanToDays } from '../utils/helpers';

export default function Planner() {
  const { apiKey, saveApiKey } = useApp();

  const [keyInput,    setKeyInput]    = useState('');
  const [subjects,    setSubjects]    = useState('');
  const [topics,      setTopics]      = useState('');
  const [examDate,    setExamDate]    = useState('');
  const [studyHours,  setStudyHours]  = useState('4');

  

  const [planText,    setPlanText]    = useState('');
  const [planDays,    setPlanDays]    = useState([]);
  const [loading,     setLoading]     = useState(false);
  const [status,      setStatus]      = useState('Fill in the form and generate');
  const [error,       setError]       = useState('');

  function handleSaveKey() {
    const k = keyInput.trim();
    if (!k) { alert('Please enter a valid key.'); return; }
    saveApiKey(k);
    setKeyInput('');
    alert('✅ API key saved!');
  }

  async function handleGenerate() {
    if (!subjects.trim()) { alert('Please enter at least one subject'); return; }
    const key = apiKey;
    if (!key) { alert('Please save your API key first'); return; }

    const examD    = examDate ? new Date(examDate) : null;
    const daysLeft = examD ? Math.ceil((examD - new Date()) / (1000 * 60 * 60 * 24)) : 14;

    const prompt = `Create a detailed and practical study plan for a student with the following details:
- Subjects: ${subjects}
- Topics/Chapters: ${topics || 'All standard curriculum topics'}
- Days until exam: ${daysLeft} days
- Daily study hours available: ${studyHours} hours/day

Please create a structured plan with:
1. Day-by-day schedule for the first 7 days (format each as "Day 1:", "Day 2:", etc.)
2. Specific time allocations per subject each day
3. Weekly revision strategy
4. Subject-specific study tips
5. Final 3-day intensive revision plan before the exam

Make it realistic, specific, and motivating. Show clear structure.`;

    setLoading(true);
    setStatus('AI is building your plan...');
    setError('');
    setPlanText('Generating your personalized study plan... ');
    setPlanDays([]);

    try {
      const text = await callGemini(key, prompt, 1500);
      setPlanText(text);
      setPlanDays(parsePlanToDays(text));
      setStatus(' Plan generated successfully!');
    } catch (e) {
      setError(e.message);
      setPlanText(` Error: ${e.message}\n\n`);
      setStatus('Generation failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="page-header">
        <div className="page-title">AI Study Plan Generator</div>
        <div className="page-desc">Create a personalized study plan with AI</div>
      </div>

      <div className="g2">

        <div className="card">
          <div className="ctitle">Configure Your Plan</div>

          <div style={{ marginTop: 14 }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 5 }}>
              <input
                className="inp"
                type="password"
                value={keyInput}
                onChange={e => setKeyInput(e.target.value)}
                placeholder={apiKey ? '••••••••••• (key saved)' : 'Paste your API key...'}
                style={{ flex: 1 }}
              />
              <button className="btn btn-g" onClick={handleSaveKey}>Save</button>
            </div>
            <p className="api-note">
               </p>
          </div>

          <hr className="divider" />


          <div className="ig">
            <label className="il">Subjects (use comma)</label>
            <input className="inp" value={subjects} onChange={e => setSubjects(e.target.value)}
              placeholder="Enter Subjects" />
          </div>


          <div className="ig">
            <label className="il">Topics / Chapters</label>
            <textarea className="inp" value={topics} onChange={e => setTopics(e.target.value)}
              placeholder="Enter Topics / Chapters" />
          </div>

          <div className="g2" style={{ gap: 10 }}>
            <div className="ig">
              <label className="il">Exam Date</label>
              <input className="inp" type="date" value={examDate} onChange={e => setExamDate(e.target.value)} />
            </div>
            <div className="ig">
              <label className="il">Daily Study Hours</label>
              <input className="inp" type="number" min="1" max="16" value={studyHours}
                onChange={e => setStudyHours(e.target.value)} />
            </div>
          </div>

          <button className="btn btn-p btn-full" onClick={handleGenerate} disabled={loading}>
            {loading ? <><span className="spin" />  Generating...</> : 'Generate AI Study Plan'}
          </button>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <div className="ctitle">Your AI Study Plan</div>
              <div className="csub">{status}</div>
            </div>
            {loading && <div className="spin" />}
          </div>

          <div className="aio">
            {planText || `Your personalized AI study plan will appear here...\n\nConfigure your subjects, topics, and exam date on the left, then click Generate.\n\nTip: Be specific with your topics for best results!`}
          </div>

          {error && (
            <p style={{ marginTop: 8, fontSize: 12, color: '#f87171' }}>
              Make sure your API key is valid and has available credits.
            </p>
          )}
        </div>
      </div>


      {planDays.length > 0 && (
        <div className="card mt-20">
          <div className="ctitle">📋 Structured Plan View</div>
          <div style={{ marginTop: 13 }}>
            {planDays.map((day, i) => (
              <div key={i} className="pdc">
                <div className="pdt">{day.title}</div>
                <div className="pdc-body">{day.body}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}