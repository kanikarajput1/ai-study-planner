import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { section: 'Main' },
  { id: 'dashboard',   icon: '🏠', label: 'Dashboard' },
  { id: 'planner',     icon: '🧠', label: 'AI Planner' },
  { id: 'tasks',       icon: '✅', label: 'Task Manager' },
  { section: 'Tools' },
  { id: 'calendar',    icon: '📅', label: 'Calendar' },
  { id: 'timer',       icon: '⏱️', label: 'Pomodoro Timer' },
  { id: 'progress',    icon: '📊', label: 'Progress' },
  { section: 'AI' },
  { id: 'recommend',   icon: '🎯', label: 'Recommendations' },
];

export default function Navbar({ currentPage, onNavigate }) {
  const { darkMode, setDarkMode } = useApp();

  return (
    <aside style={styles.sidebar}>
      {/* Logo */}
      <div style={styles.logoWrap}>
        <div style={styles.logoIcon}>🌿</div>
        <div>
          <div style={styles.logoName}>AI Study Planner</div>
          <div style={styles.logoTag}>Kanika · Manasvi · Siena</div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={styles.nav}>
        {NAV_ITEMS.map((item, i) =>
          item.section ? (
            <div key={i} style={styles.navSection}>{item.section}</div>
          ) : (
            <button
              key={item.id}
              style={{
                ...styles.navBtn,
                ...(currentPage === item.id ? styles.navBtnActive : {}),
              }}
              onClick={() => onNavigate(item.id)}
            >
              <span style={styles.navIcon}>{item.icon}</span>
              <span style={styles.navLabel}>{item.label}</span>
            </button>
          )
        )}
      </nav>

      <div style={styles.footer}>
        <div style={styles.toggleRow}>
          <span style={styles.toggleLabel}>Light Mode</span>
          <div
            style={{ ...styles.toggle, background: darkMode ? 'var(--accent)' : 'rgba(52,211,153,.2)' }}
            onClick={() => setDarkMode(d => !d)}
          >
            <div style={{ ...styles.knob, left: darkMode ? '20px' : '2px' }} />
          </div>
        </div>
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: 'var(--sidebar)',
    background: 'linear-gradient(180deg, var(--dark2) 0%, var(--dark) 100%)',
    borderRight: '1px solid var(--cardborder)',
    display: 'flex', flexDirection: 'column',
    position: 'fixed', top: 0, left: 0, height: '100vh',
    zIndex: 100, overflow: 'hidden', transition: 'all 0.3s',
  },
  logoWrap: {
    padding: '22px 20px 18px',
    borderBottom: '1px solid var(--cardborder)',
    display: 'flex', alignItems: 'center', gap: 10,
  },
  logoIcon: {
    width: 38, height: 38, borderRadius: 10,
    background: 'linear-gradient(135deg, var(--e500), var(--g500))',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 18, flexShrink: 0,
  },
  logoName: { fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 13, lineHeight: 1.2, color: 'var(--text)' },
  logoTag:  { fontSize: 10, color: 'var(--textsub)', marginTop: 1 },
  nav:      { padding: '14px 10px', flex: 1, overflowY: 'auto' },
  navSection: { fontSize: 10, color: 'var(--textsub)', padding: '10px 10px 5px', textTransform: 'uppercase', letterSpacing: '.08em' },
  navBtn: {
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '9px 12px', borderRadius: 'var(--rsm)',
    cursor: 'pointer', fontSize: 13, fontWeight: 500,
    color: 'var(--textmuted)', marginBottom: 2,
    transition: 'all 0.18s', border: '1px solid transparent',
    background: 'none', width: '100%', textAlign: 'left',
  },
  navBtnActive: {
    background: 'linear-gradient(135deg, rgba(52,211,153,.18), rgba(74,222,128,.08))',
    color: 'var(--accentb)',
    border: '1px solid rgba(52,211,153,.25)',
  },
  navIcon:  { fontSize: 15, width: 18, textAlign: 'center', flexShrink: 0 },
  navLabel: {},
  footer:   { padding: 14, borderTop: '1px solid var(--cardborder)' },
  toggleRow: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: 'var(--textmuted)' },
  toggleLabel: {},
  toggle: {
    width: 38, height: 20, borderRadius: 10,
    border: '1px solid var(--cardborder)', cursor: 'pointer',
    position: 'relative', transition: 'background 0.25s', flexShrink: 0,
  },
  knob: {
    width: 14, height: 14, borderRadius: '50%', background: '#fff',
    position: 'absolute', top: 2, transition: 'left 0.2s',
  },
};