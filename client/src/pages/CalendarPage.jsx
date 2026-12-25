import { useState } from 'react';
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import ConfirmModal from '../components/ui/ConfirmModal.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import EventFormModal from '../components/calendar/EventFormModal.jsx';
import { TODAY_ISO } from '../data/sampleData.js';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const EVENT_TYPE_META = {
  exam: { label: 'Exam', dot: 'bg-rose-500', badge: 'rose' },
  assignment: { label: 'Assignment', dot: 'bg-amber-500', badge: 'amber' },
  study: { label: 'Study', dot: 'bg-blue-500', badge: 'indigo' },
  class: { label: 'Class', dot: 'bg-teal-500', badge: 'teal' },
  other: { label: 'Other', dot: 'bg-slate-400', badge: 'slate' },
};

function toIso(year, monthIndex, day) {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function formatReadableDate(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function buildMonthCells(year, monthIndex) {
  const firstDay = new Date(year, monthIndex, 1);
  // Convert JS Sunday=0..Saturday=6 into Monday=0..Sunday=6.
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < startOffset; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(toIso(year, monthIndex, day));
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  return cells;
}

function CalendarPage({
  events,
  tasks,
  subjects,
  onCreateEvent,
  onUpdateEvent,
  onDeleteEvent,
  onToggleTask,
}) {
  const [todayYear, todayMonth] = TODAY_ISO.split('-').map(Number);
  const [viewYear, setViewYear] = useState(todayYear);
  const [viewMonth, setViewMonth] = useState(todayMonth - 1);
  const [selectedDate, setSelectedDate] = useState(TODAY_ISO);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [eventToEdit, setEventToEdit] = useState(null);
  const [eventToDelete, setEventToDelete] = useState(null);

  const subjectById = Object.fromEntries(subjects.map((s) => [s.id, s.name]));
  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  const cells = buildMonthCells(viewYear, viewMonth);

  const eventsByDate = {};
  for (const event of events) {
    if (!eventsByDate[event.date]) eventsByDate[event.date] = [];
    eventsByDate[event.date].push(event);
  }

  const tasksByDate = {};
  for (const task of tasks) {
    if (!task.dueDate) continue;
    if (!tasksByDate[task.dueDate]) tasksByDate[task.dueDate] = [];
    tasksByDate[task.dueDate].push(task);
  }

  const upcomingCount = events.filter((e) => e.date >= TODAY_ISO).length;
  const selectedEvents = eventsByDate[selectedDate] || [];
  const selectedTasks = tasksByDate[selectedDate] || [];

  function goPrevMonth() {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function goNextMonth() {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  function goToday() {
    setViewYear(todayYear);
    setViewMonth(todayMonth - 1);
    setSelectedDate(TODAY_ISO);
  }

  function handleSaveEvent(eventData) {
    if (eventToEdit) {
      onUpdateEvent(eventToEdit.id, eventData);
      setEventToEdit(null);
    } else {
      onCreateEvent(eventData);
      setIsCreateOpen(false);
    }
    if (eventData.date) {
      setSelectedDate(eventData.date);
      const [y, m] = eventData.date.split('-').map(Number);
      setViewYear(y);
      setViewMonth(m - 1);
    }
  }

  function handleConfirmDelete() {
    if (!eventToDelete) return;
    onDeleteEvent(eventToDelete.id);
    setEventToDelete(null);
  }

  return (
    <div className="space-y-6">
      {/* Header summary card */}
      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between md:p-6">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Calendar
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Track exams, assignments, and study sessions — task due dates appear automatically!
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge color="indigo">{events.length} Events</Badge>
            <Badge color="amber">{upcomingCount} Upcoming</Badge>
          </div>
        </div>

        <Button
          size="sm"
          onClick={() => setIsCreateOpen(true)}
          className="self-start sm:self-center"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Event
        </Button>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Monthly Calendar Grid */}
        <Card className="lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-semibold text-slate-900">{monthLabel}</h3>
            <div className="flex items-center gap-1.5">
              <Button variant="secondary" size="sm" onClick={goToday}>
                Today
              </Button>
              <button
                type="button"
                onClick={goPrevMonth}
                aria-label="Previous month"
                className="cursor-pointer rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNextMonth}
                aria-label="Next month"
                className="cursor-pointer rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-500">
            {WEEKDAYS.map((day) => (
              <div key={day} className="py-1.5">
                {day}
              </div>
            ))}
          </div>

          {/* Day cells */}
          <div className="mt-1 grid grid-cols-7 gap-1">
            {cells.map((isoDate, index) => {
              if (!isoDate) {
                return <div key={`empty-${index}`} className="h-12 sm:h-14" />;
              }

              const dayNumber = Number(isoDate.split('-')[2]);
              const isToday = isoDate === TODAY_ISO;
              const isSelected = isoDate === selectedDate;
              const dayEvents = eventsByDate[isoDate] || [];
              const dayTasks = tasksByDate[isoDate] || [];

              return (
                <button
                  key={isoDate}
                  type="button"
                  onClick={() => setSelectedDate(isoDate)}
                  aria-label={`${formatReadableDate(isoDate)}${dayEvents.length ? `, ${dayEvents.length} events` : ''}${dayTasks.length ? `, ${dayTasks.length} tasks` : ''}`}
                  aria-pressed={isSelected}
                  className={`flex h-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:h-14 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : isToday
                        ? 'border-indigo-300 bg-indigo-50 font-semibold text-indigo-700 hover:bg-indigo-100'
                        : 'border-transparent bg-slate-50/70 text-slate-800 hover:border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span>{dayNumber}</span>
                  {(dayEvents.length > 0 || dayTasks.length > 0) && (
                    <span className="flex items-center gap-0.5" aria-hidden="true">
                      {dayEvents.slice(0, 3).map((ev) => {
                        const meta = EVENT_TYPE_META[ev.eventType] || EVENT_TYPE_META.other;
                        return (
                          <span
                            key={ev.id}
                            className={`h-1.5 w-1.5 rounded-full ${isSelected ? 'bg-white' : meta.dot}`}
                          />
                        );
                      })}
                      {dayTasks.length > 0 && (
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isSelected ? 'bg-indigo-200' : 'bg-indigo-600'
                          }`}
                        />
                      )}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Color legend */}
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500" aria-hidden="true" />
              Exam
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
              Assignment
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-blue-500" aria-hidden="true" />
              Study
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-teal-500" aria-hidden="true" />
              Class
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-indigo-600" aria-hidden="true" />
              Task Due
            </span>
          </div>
        </Card>

        {/* Selected Day Details Panel */}
        <Card
          title="Selected Day"
          subtitle={formatReadableDate(selectedDate)}
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsCreateOpen(true)}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add
            </Button>
          }
        >
          {selectedEvents.length === 0 && selectedTasks.length === 0 ? (
            <EmptyState
              icon={CalendarIcon}
              title="Nothing scheduled"
              description="This day is free! Add an exam reminder or focused study block."
              actionLabel="Add Event for This Day"
              onAction={() => setIsCreateOpen(true)}
            />
          ) : (
            <div className="space-y-5">
              {selectedEvents.length > 0 && (
                <div>
                  <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Events ({selectedEvents.length})
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedEvents.map((ev) => {
                      const meta = EVENT_TYPE_META[ev.eventType] || EVENT_TYPE_META.other;
                      return (
                        <li
                          key={ev.id}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-medium text-slate-900">{ev.title}</p>
                            <div className="flex shrink-0 items-center gap-0.5">
                              <button
                                type="button"
                                onClick={() => setEventToEdit(ev)}
                                aria-label={`Edit "${ev.title}"`}
                                className="cursor-pointer rounded-md p-1 text-slate-500 hover:bg-indigo-50 hover:text-indigo-700"
                              >
                                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setEventToDelete(ev)}
                                aria-label={`Delete "${ev.title}"`}
                                className="cursor-pointer rounded-md p-1 text-slate-500 hover:bg-rose-50 hover:text-rose-700"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                          {ev.description && (
                            <p className="mt-1 text-xs text-slate-600">{ev.description}</p>
                          )}
                          <div className="mt-2 flex flex-wrap items-center gap-1.5">
                            <Badge color={meta.badge}>{meta.label}</Badge>
                            {subjectById[ev.subjectId] && (
                              <Badge color="slate">{subjectById[ev.subjectId]}</Badge>
                            )}
                            <span className="text-xs text-slate-500">{ev.timeLabel}</span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {selectedTasks.length > 0 && (
                <div>
                  <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Tasks Due ({selectedTasks.length})
                  </h4>
                  <ul className="space-y-2">
                    {selectedTasks.map((task) => {
                      const isDone = task.status === 'completed';
                      return (
                        <li
                          key={task.id}
                          className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5 text-sm"
                        >
                          <button
                            type="button"
                            onClick={() => onToggleTask(task.id)}
                            aria-pressed={isDone}
                            aria-label={isDone ? `Undo "${task.title}"` : `Complete "${task.title}"`}
                            className="mt-0.5 shrink-0 cursor-pointer text-slate-400 hover:text-indigo-600"
                          >
                            {isDone ? (
                              <CheckCircle2 className="h-4.5 w-4.5 text-green-600" aria-hidden="true" />
                            ) : (
                              <Circle className="h-4.5 w-4.5" aria-hidden="true" />
                            )}
                          </button>
                          <div className="min-w-0">
                            <p
                              className={
                                isDone
                                  ? 'text-slate-500 line-through'
                                  : 'font-medium text-slate-800'
                              }
                            >
                              {task.title}
                            </p>
                            {subjectById[task.subjectId] && (
                              <span className="text-xs text-slate-500">
                                {subjectById[task.subjectId]}
                              </span>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          )}
        </Card>
      </div>

      {/* Add / Edit Event Modal */}
      <EventFormModal
        isOpen={isCreateOpen || Boolean(eventToEdit)}
        eventToEdit={eventToEdit}
        defaultDate={selectedDate}
        subjects={subjects}
        onClose={() => {
          setIsCreateOpen(false);
          setEventToEdit(null);
        }}
        onSave={handleSaveEvent}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(eventToDelete)}
        title="Delete this event?"
        message={
          eventToDelete
            ? `"${eventToDelete.title}" will be permanently removed from your calendar.`
            : ''
        }
        confirmLabel="Delete Event"
        onConfirm={handleConfirmDelete}
        onCancel={() => setEventToDelete(null)}
      />
    </div>
  );
}

export default CalendarPage;
