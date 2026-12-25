import { useState } from 'react';
import Sidebar from './components/layout/Sidebar.jsx';
import TopBar from './components/layout/TopBar.jsx';
import MobileNav from './components/layout/MobileNav.jsx';
import { NAV_ITEMS } from './components/layout/navItems.js';
import {
  getInitials,
  INITIAL_EVENTS,
  INITIAL_NOTES,
  INITIAL_PROFILE,
  INITIAL_SUBJECTS,
  INITIAL_TASKS,
  TODAY_ISO,
} from './data/sampleData.js';
import DashboardPage from './pages/DashboardPage.jsx';
import LandingPage from './pages/LandingPage.jsx';
import PlaceholderPage from './pages/PlaceholderPage.jsx';

function App() {
  const [view, setView] = useState('landing');
  const [activePage, setActivePage] = useState('dashboard');
  const [notice, setNotice] = useState('');

  // Shared Stage-A app data — later synced with Express API + PostgreSQL in M4.11!
  const [profile] = useState(INITIAL_PROFILE);
  const [subjects] = useState(INITIAL_SUBJECTS);
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [notes] = useState(INITIAL_NOTES);
  const [events] = useState(INITIAL_EVENTS);

  const currentPage =
    NAV_ITEMS.find((item) => item.id === activePage) || NAV_ITEMS[0];

  function handleEnterWorkspace(message = '') {
    setView('app');
    setActivePage('dashboard');
    setNotice(message);
  }

  function handleBackToLanding() {
    setView('landing');
    setNotice('');
  }

  function handleNavigate(pageId) {
    setActivePage(pageId);
    setNotice('');
  }

  function handleQuickAdd() {
    setActivePage('tasks');
    setNotice('Quick Add will open the real Task form in Milestone M4.5!');
  }

  // Flip a task between pending and completed without mutating the old array directly.
  function handleToggleTask(taskId) {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id !== taskId) return task;
        const willComplete = task.status !== 'completed';
        return {
          ...task,
          status: willComplete ? 'completed' : 'pending',
          completedAt: willComplete ? TODAY_ISO : null,
        };
      })
    );
  }

  if (view === 'landing') {
    return (
      <LandingPage
        onGetStarted={() => handleEnterWorkspace()}
        onLogin={() =>
          handleEnterWorkspace(
            'Real Sign Up & Log In arrive in Phase 5 — exploring the workspace preview for now!'
          )
        }
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        onBackToLanding={handleBackToLanding}
      />

      <div className="flex min-h-screen flex-col lg:pl-60">
        <TopBar
          title={currentPage.label}
          initials={getInitials(profile.fullName)}
          onQuickAdd={handleQuickAdd}
          onOpenProfile={() => handleNavigate('profile')}
          onBackToLanding={handleBackToLanding}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-24 md:px-6 lg:px-8 lg:pb-8">
          {notice && (
            <div
              role="status"
              className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm text-indigo-800"
            >
              <span>{notice}</span>
              <button
                type="button"
                onClick={() => setNotice('')}
                className="cursor-pointer text-xs font-semibold text-indigo-700 hover:underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {activePage === 'dashboard' ? (
            <DashboardPage
              profile={profile}
              subjects={subjects}
              tasks={tasks}
              notes={notes}
              events={events}
              onToggleTask={handleToggleTask}
              onNavigate={handleNavigate}
              onQuickAdd={handleQuickAdd}
            />
          ) : (
            <PlaceholderPage page={currentPage} onNavigate={handleNavigate} />
          )}
        </main>
      </div>

      <MobileNav activePage={activePage} onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
