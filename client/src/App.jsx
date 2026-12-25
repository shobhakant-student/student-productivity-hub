import { useCallback, useEffect, useState } from 'react';
import Sidebar from './components/layout/Sidebar.jsx';
import TopBar from './components/layout/TopBar.jsx';
import MobileNav from './components/layout/MobileNav.jsx';
import { NAV_ITEMS } from './components/layout/navItems.js';
import { getInitials, TODAY_ISO } from './data/sampleData.js';
import { api } from './services/api.js';
import AnalyticsPage from './pages/AnalyticsPage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import CalendarPage from './pages/CalendarPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import LandingPage from './pages/LandingPage.jsx';
import NotesPage from './pages/NotesPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import TasksPage from './pages/TasksPage.jsx';

const EMPTY_PROFILE = {
  fullName: 'Student',
  email: '',
  courseOrClass: '',
  dailyTaskGoal: 4,
  themePreference: 'light',
  studyStreakDays: 0,
};

function App() {
  // 'landing' | 'login' | 'signup' | 'app'
  const [view, setView] = useState('landing');
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [activePage, setActivePage] = useState('dashboard');
  const [notice, setNotice] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTaskCreateOpen, setIsTaskCreateOpen] = useState(false);

  // Private per-user data loaded from Express.js + PostgreSQL!
  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const [subjects, setSubjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [events, setEvents] = useState([]);

  const clearWorkspaceState = useCallback(() => {
    setProfile(EMPTY_PROFILE);
    setSubjects([]);
    setTasks([]);
    setNotes([]);
    setEvents([]);
    setActivePage('dashboard');
    setIsTaskCreateOpen(false);
    setNotice('');
    setErrorMessage('');
  }, []);

  const loadWorkspaceData = useCallback(async ({ silentOnAuthError = false } = {}) => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const data = await api.getBootstrap();
      setProfile(data.profile);
      setSubjects(data.subjects);
      setTasks(data.tasks);
      setNotes(data.notes);
      setEvents(data.events);
      return true;
    } catch (error) {
      if (error.status === 401 && silentOnAuthError) {
        return false;
      }
      if (error.status === 401) {
        clearWorkspaceState();
        setView('login');
        return false;
      }
      setErrorMessage(
        `Could not connect to the backend API (${error.message}). Make sure the Express server is running on port 5000!`
      );
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [clearWorkspaceState]);

  // On first load, check if the student already has a valid login session cookie!
  useEffect(() => {
    let active = true;
    async function restoreSession() {
      const ok = await loadWorkspaceData({ silentOnAuthError: true });
      if (!active) return;
      if (ok) {
        setView('app');
      }
      setIsCheckingSession(false);
    }
    restoreSession();
    return () => {
      active = false;
    };
  }, [loadWorkspaceData]);

  const currentPage =
    NAV_ITEMS.find((item) => item.id === activePage) || NAV_ITEMS[0];

  async function handleAuthSubmit(mode, credentials) {
    if (mode === 'signup') {
      await api.register(credentials);
    } else {
      await api.login(credentials);
    }
    const ok = await loadWorkspaceData();
    if (ok) {
      setActivePage('dashboard');
      setView('app');
      setNotice(
        mode === 'signup'
          ? 'Welcome! Your private PostgreSQL study workspace is ready.'
          : ''
      );
    }
  }

  async function handleLogout() {
    try {
      await api.logout();
    } catch {
      // Always clear local UI state even if network dropped briefly.
    }
    clearWorkspaceState();
    setView('landing');
  }

  function handleNavigate(pageId) {
    setActivePage(pageId);
    setIsTaskCreateOpen(false);
    setNotice('');
    setErrorMessage('');
  }

  function handleQuickAddTask() {
    setActivePage('tasks');
    setIsTaskCreateOpen(true);
    setNotice('');
    setErrorMessage('');
  }

  function showApiError(error) {
    setNotice('');
    if (error.status === 401) {
      clearWorkspaceState();
      setView('login');
      return;
    }
    setErrorMessage(error.message || 'Could not save your change. Please try again.');
  }

  // Task CRUD handlers
  async function handleCreateTask(taskData) {
    try {
      setErrorMessage('');
      const created = await api.createTask(taskData);
      setTasks((prev) => [created, ...prev]);
      setNotice(`Task "${created.title}" saved to database!`);
    } catch (error) {
      showApiError(error);
    }
  }

  async function handleUpdateTask(taskId, taskData) {
    try {
      setErrorMessage('');
      const updated = await api.updateTask(taskId, taskData);
      setTasks((prev) => prev.map((task) => (task.id === taskId ? updated : task)));
      setNotice(`Task "${updated.title}" updated!`);
    } catch (error) {
      showApiError(error);
    }
  }

  async function handleToggleTask(taskId) {
    const target = tasks.find((task) => task.id === taskId);
    if (!target) return;

    const willComplete = target.status !== 'completed';
    try {
      setErrorMessage('');
      const updated = await api.updateTask(taskId, {
        status: willComplete ? 'completed' : 'pending',
        completedAt: willComplete ? TODAY_ISO : null,
      });
      setTasks((prev) => prev.map((task) => (task.id === taskId ? updated : task)));
    } catch (error) {
      showApiError(error);
    }
  }

  async function handleDeleteTask(taskId) {
    const target = tasks.find((task) => task.id === taskId);
    try {
      setErrorMessage('');
      await api.deleteTask(taskId);
      setTasks((prev) => prev.filter((task) => task.id !== taskId));
      if (target) {
        setNotice(`Task "${target.title}" deleted.`);
      }
    } catch (error) {
      showApiError(error);
    }
  }

  // Subject handlers
  async function handleCreateSubject({ name, colorHex }) {
    try {
      setErrorMessage('');
      const created = await api.createSubject({ name, colorHex });
      setSubjects((prev) => [...prev, created]);
      setNotice(`Subject "${created.name}" added!`);
      return created;
    } catch (error) {
      showApiError(error);
      return null;
    }
  }

  async function handleDeleteSubject(subjectId) {
    const target = subjects.find((s) => s.id === subjectId);
    try {
      setErrorMessage('');
      await api.deleteSubject(subjectId);
      setSubjects((prev) => prev.filter((s) => s.id !== subjectId));
      setTasks((prev) =>
        prev.map((t) => (t.subjectId === subjectId ? { ...t, subjectId: null } : t))
      );
      setNotes((prev) =>
        prev.map((n) => (n.subjectId === subjectId ? { ...n, subjectId: null } : n))
      );
      setEvents((prev) =>
        prev.map((e) => (e.subjectId === subjectId ? { ...e, subjectId: null } : e))
      );
      if (target) {
        setNotice(`Subject "${target.name}" removed. Existing items kept under No Subject!`);
      }
    } catch (error) {
      showApiError(error);
    }
  }

  // Note CRUD handlers
  async function handleCreateNote(noteData) {
    try {
      setErrorMessage('');
      const created = await api.createNote(noteData);
      setNotes((prev) => [created, ...prev]);
      setNotice(`Note "${created.title}" saved to database!`);
    } catch (error) {
      showApiError(error);
    }
  }

  async function handleUpdateNote(noteId, noteData) {
    try {
      setErrorMessage('');
      const updated = await api.updateNote(noteId, noteData);
      setNotes((prev) => prev.map((note) => (note.id === noteId ? updated : note)));
      setNotice(`Note "${updated.title}" updated!`);
    } catch (error) {
      showApiError(error);
    }
  }

  async function handleTogglePinNote(noteId) {
    const target = notes.find((note) => note.id === noteId);
    if (!target) return;
    try {
      setErrorMessage('');
      const updated = await api.updateNote(noteId, { isPinned: !target.isPinned });
      setNotes((prev) => prev.map((note) => (note.id === noteId ? updated : note)));
    } catch (error) {
      showApiError(error);
    }
  }

  async function handleDeleteNote(noteId) {
    const target = notes.find((note) => note.id === noteId);
    try {
      setErrorMessage('');
      await api.deleteNote(noteId);
      setNotes((prev) => prev.filter((note) => note.id !== noteId));
      if (target) {
        setNotice(`Note "${target.title}" deleted.`);
      }
    } catch (error) {
      showApiError(error);
    }
  }

  // Calendar Event CRUD handlers
  async function handleCreateEvent(eventData) {
    try {
      setErrorMessage('');
      const created = await api.createEvent(eventData);
      setEvents((prev) => [...prev, created]);
      setNotice(`Event "${created.title}" saved to database!`);
    } catch (error) {
      showApiError(error);
    }
  }

  async function handleUpdateEvent(eventId, eventData) {
    try {
      setErrorMessage('');
      const updated = await api.updateEvent(eventId, eventData);
      setEvents((prev) => prev.map((ev) => (ev.id === eventId ? updated : ev)));
      setNotice(`Event "${updated.title}" updated!`);
    } catch (error) {
      showApiError(error);
    }
  }

  async function handleDeleteEvent(eventId) {
    const target = events.find((ev) => ev.id === eventId);
    try {
      setErrorMessage('');
      await api.deleteEvent(eventId);
      setEvents((prev) => prev.filter((ev) => ev.id !== eventId));
      if (target) {
        setNotice(`Event "${target.title}" deleted.`);
      }
    } catch (error) {
      showApiError(error);
    }
  }

  // Profile & Password handlers
  async function handleUpdateProfile(profileUpdates) {
    try {
      setErrorMessage('');
      const updated = await api.updateProfile(profileUpdates);
      setProfile(updated);
      setNotice('Profile & daily goal saved to database!');
    } catch (error) {
      showApiError(error);
    }
  }

  async function handleChangePassword(payload) {
    await api.changePassword(payload);
  }

  if (isCheckingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <p className="text-sm font-medium text-slate-600">
          Checking your session...
        </p>
      </div>
    );
  }

  if (view === 'landing') {
    return (
      <LandingPage
        onGetStarted={() => setView('signup')}
        onLogin={() => setView('login')}
      />
    );
  }

  if (view === 'login' || view === 'signup') {
    return (
      <AuthPage
        mode={view}
        onSwitchMode={setView}
        onBack={() => setView('landing')}
        onSubmitAuth={(credentials) => handleAuthSubmit(view, credentials)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />

      <div className="flex min-h-screen flex-col lg:pl-60">
        <TopBar
          title={currentPage.label}
          initials={getInitials(profile.fullName) || 'ST'}
          onQuickAdd={handleQuickAddTask}
          onOpenProfile={() => handleNavigate('profile')}
          onBackToLanding={() => setView('landing')}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-24 md:px-6 lg:px-8 lg:pb-8">
          {errorMessage && (
            <div
              role="alert"
              className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-800"
            >
              <span>{errorMessage}</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => loadWorkspaceData()}
                  className="cursor-pointer text-xs font-semibold text-rose-700 underline"
                >
                  Retry
                </button>
                <button
                  type="button"
                  onClick={() => setErrorMessage('')}
                  className="cursor-pointer text-xs font-medium text-rose-600 hover:underline"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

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

          {isLoading ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <p className="text-sm font-medium text-slate-700">
                Loading your study workspace...
              </p>
            </div>
          ) : activePage === 'dashboard' ? (
            <DashboardPage
              profile={profile}
              subjects={subjects}
              tasks={tasks}
              notes={notes}
              events={events}
              onToggleTask={handleToggleTask}
              onNavigate={handleNavigate}
              onQuickAdd={handleQuickAddTask}
            />
          ) : activePage === 'tasks' ? (
            <TasksPage
              tasks={tasks}
              subjects={subjects}
              isCreateModalOpen={isTaskCreateOpen}
              onOpenCreateModal={() => setIsTaskCreateOpen(true)}
              onCloseCreateModal={() => setIsTaskCreateOpen(false)}
              onCreateSubject={handleCreateSubject}
              onCreateTask={handleCreateTask}
              onUpdateTask={handleUpdateTask}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
            />
          ) : activePage === 'notes' ? (
            <NotesPage
              notes={notes}
              subjects={subjects}
              onCreateSubject={handleCreateSubject}
              onCreateNote={handleCreateNote}
              onUpdateNote={handleUpdateNote}
              onTogglePinNote={handleTogglePinNote}
              onDeleteNote={handleDeleteNote}
            />
          ) : activePage === 'calendar' ? (
            <CalendarPage
              events={events}
              tasks={tasks}
              subjects={subjects}
              onCreateEvent={handleCreateEvent}
              onUpdateEvent={handleUpdateEvent}
              onDeleteEvent={handleDeleteEvent}
              onToggleTask={handleToggleTask}
            />
          ) : activePage === 'analytics' ? (
            <AnalyticsPage
              profile={profile}
              subjects={subjects}
              tasks={tasks}
              notes={notes}
            />
          ) : (
            <ProfilePage
              profile={profile}
              subjects={subjects}
              tasks={tasks}
              notes={notes}
              events={events}
              onUpdateProfile={handleUpdateProfile}
              onChangePassword={handleChangePassword}
              onCreateSubject={handleCreateSubject}
              onDeleteSubject={handleDeleteSubject}
              onLogout={handleLogout}
            />
          )}
        </main>
      </div>

      <MobileNav activePage={activePage} onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
