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
import AnalyticsPage from './pages/AnalyticsPage.jsx';
import CalendarPage from './pages/CalendarPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import LandingPage from './pages/LandingPage.jsx';
import NotesPage from './pages/NotesPage.jsx';
import PlaceholderPage from './pages/PlaceholderPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import TasksPage from './pages/TasksPage.jsx';

function makeId(prefix) {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}`;
}

function App() {
  const [view, setView] = useState('landing');
  const [activePage, setActivePage] = useState('dashboard');
  const [notice, setNotice] = useState('');
  const [isTaskCreateOpen, setIsTaskCreateOpen] = useState(false);

  // Shared Stage-A app data — later synced with Express API + PostgreSQL in M4.11!
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [subjects, setSubjects] = useState(INITIAL_SUBJECTS);
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [events, setEvents] = useState(INITIAL_EVENTS);

  const currentPage =
    NAV_ITEMS.find((item) => item.id === activePage) || NAV_ITEMS[0];

  function handleEnterWorkspace(message = '') {
    setView('app');
    setActivePage('dashboard');
    setNotice(message);
  }

  function handleBackToLanding() {
    setView('landing');
    setIsTaskCreateOpen(false);
    setNotice('');
  }

  function handleNavigate(pageId) {
    setActivePage(pageId);
    setIsTaskCreateOpen(false);
    setNotice('');
  }

  function handleQuickAddTask() {
    setActivePage('tasks');
    setIsTaskCreateOpen(true);
    setNotice('');
  }

  // Task CRUD handlers (Create, Update, Toggle, Delete) — all immutable!
  function handleCreateTask(taskData) {
    const newTask = {
      id: makeId('t'),
      ...taskData,
      status: 'pending',
      completedAt: null,
    };
    setTasks((prevTasks) => [newTask, ...prevTasks]);
    setNotice(`Task "${newTask.title}" added!`);
  }

  function handleUpdateTask(taskId, taskData) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, ...taskData } : task
      )
    );
    setNotice(`Task "${taskData.title}" updated!`);
  }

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

  function handleDeleteTask(taskId) {
    const target = tasks.find((task) => task.id === taskId);
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
    if (target) {
      setNotice(`Task "${target.title}" deleted.`);
    }
  }

  // Subject folder handlers — deleting a subject safely keeps all tasks/notes/events!
  function handleCreateSubject({ name, colorHex }) {
    const newSubject = {
      id: makeId('s'),
      name,
      colorHex,
    };
    setSubjects((prev) => [...prev, newSubject]);
    setNotice(`Subject "${newSubject.name}" added!`);
    return newSubject;
  }

  function handleDeleteSubject(subjectId) {
    const target = subjects.find((s) => s.id === subjectId);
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
  }

  function handleUpdateProfile(profileUpdates) {
    setProfile((prev) => ({ ...prev, ...profileUpdates }));
    setNotice('Profile & daily goal saved!');
  }

  // Note CRUD handlers — all immutable, synced live with Dashboard Total Notes!
  function handleCreateNote(noteData) {
    const newNote = {
      id: makeId('n'),
      ...noteData,
      updatedAt: TODAY_ISO,
    };
    setNotes((prevNotes) => [newNote, ...prevNotes]);
    setNotice(`Note "${newNote.title}" saved!`);
  }

  function handleUpdateNote(noteId, noteData) {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === noteId
          ? { ...note, ...noteData, updatedAt: TODAY_ISO }
          : note
      )
    );
    setNotice(`Note "${noteData.title}" updated!`);
  }

  function handleTogglePinNote(noteId) {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === noteId ? { ...note, isPinned: !note.isPinned } : note
      )
    );
  }

  function handleDeleteNote(noteId) {
    const target = notes.find((note) => note.id === noteId);
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== noteId));
    if (target) {
      setNotice(`Note "${target.title}" deleted.`);
    }
  }

  // Calendar Event CRUD handlers — synced live with Dashboard Upcoming Deadlines!
  function handleCreateEvent(eventData) {
    const newEvent = {
      id: makeId('e'),
      ...eventData,
    };
    setEvents((prevEvents) => [...prevEvents, newEvent]);
    setNotice(`Event "${newEvent.title}" added to your calendar!`);
  }

  function handleUpdateEvent(eventId, eventData) {
    setEvents((prevEvents) =>
      prevEvents.map((ev) => (ev.id === eventId ? { ...ev, ...eventData } : ev))
    );
    setNotice(`Event "${eventData.title}" updated!`);
  }

  function handleDeleteEvent(eventId) {
    const target = events.find((ev) => ev.id === eventId);
    setEvents((prevEvents) => prevEvents.filter((ev) => ev.id !== eventId));
    if (target) {
      setNotice(`Event "${target.title}" deleted.`);
    }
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
          onQuickAdd={handleQuickAddTask}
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
              onQuickAdd={handleQuickAddTask}
            />
          ) : activePage === 'tasks' ? (
            <TasksPage
              tasks={tasks}
              subjects={subjects}
              isCreateModalOpen={isTaskCreateOpen}
              onOpenCreateModal={() => setIsTaskCreateOpen(true)}
              onCloseCreateModal={() => setIsTaskCreateOpen(false)}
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
          ) : activePage === 'profile' ? (
            <ProfilePage
              profile={profile}
              subjects={subjects}
              tasks={tasks}
              notes={notes}
              events={events}
              onUpdateProfile={handleUpdateProfile}
              onCreateSubject={handleCreateSubject}
              onDeleteSubject={handleDeleteSubject}
              onBackToLanding={handleBackToLanding}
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
