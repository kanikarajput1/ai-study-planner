import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Navbar           from './components/Navbar';
import Dashboard        from './pages/Dashboard';
import Planner          from './components/Planner';
import TaskManager      from './components/TaskManager';
import CalendarView     from './components/CalendarView';
import Timer            from './components/Timer';
import Progress         from './components/Progress';
import Recommendations  from './components/Recommendations';
import './styles/global.css';

const PAGES = {
  dashboard:  (props) => <Dashboard  {...props} />,
  planner:    ()      => <Planner    />,
  tasks:      ()      => <TaskManager />,
  calendar:   ()      => <CalendarView />,
  timer:      ()      => <Timer      />,
  progress:   ()      => <Progress   />,
  recommend:  ()      => <Recommendations />,
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  function navigate(page) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const PageComponent = PAGES[currentPage];

  return (
    <AppProvider>
      <div className="app-layout">
        <Navbar currentPage={currentPage} onNavigate={navigate} />

        <main className="main-content">
          {PageComponent
            ? <PageComponent onNavigate={navigate} />
            : <Dashboard onNavigate={navigate} />
          }
        </main>
      </div>
    </AppProvider>
  );
}