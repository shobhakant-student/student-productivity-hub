import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Flame,
  Plus,
} from 'lucide-react';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import ProgressBar from '../components/ui/ProgressBar.jsx';
import StatCard from '../components/ui/StatCard.jsx';
import TaskItem from '../components/tasks/TaskItem.jsx';
import {
  formatDueDate,
  getGreeting,
  TODAY_ISO,
} from '../data/sampleData.js';

const EVENT_TYPE_META = {
  exam: { label: 'Exam', dot: 'bg-rose-500', badge: 'rose' },
  assignment: { label: 'Assignment', dot: 'bg-amber-500', badge: 'amber' },
  study: { label: 'Study', dot: 'bg-blue-500', badge: 'indigo' },
  class: { label: 'Class', dot: 'bg-teal-500', badge: 'teal' },
  other: { label: 'Event', dot: 'bg-slate-400', badge: 'slate' },
};

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };

function DashboardPage({
  profile,
  subjects,
  tasks,
  notes,
  events,
  onToggleTask,
  onNavigate,
  onQuickAdd,
}) {
  const firstName = profile.fullName.split(' ')[0];

  // Lookup map turns subjectId -> subject name quickly without repeated loops.
  const subjectById = Object.fromEntries(subjects.map((s) => [s.id, s.name]));

  // Live calculated metrics — update automatically whenever a task is toggled!
  const dueTodayPending = tasks.filter(
    (task) => task.dueDate === TODAY_ISO && task.status !== 'completed'
  ).length;
  const completedToday = tasks.filter(
    (task) => task.status === 'completed' && task.completedAt === TODAY_ISO
  ).length;
  const totalCompleted = tasks.filter((task) => task.status === 'completed').length;

  // Show today's tasks first, then highest-priority pending tasks (max 4 on Dashboard).
  const priorityTasks = [...tasks]
    .sort((a, b) => {
      const aToday = a.dueDate === TODAY_ISO ? 0 : 1;
      const bToday = b.dueDate === TODAY_ISO ? 0 : 1;
      if (aToday !== bToday) return aToday - bToday;
      const aDone = a.status === 'completed' ? 1 : 0;
      const bDone = b.status === 'completed' ? 1 : 0;
      if (aDone !== bDone) return aDone - bDone;
      return (PRIORITY_RANK[a.priority] ?? 1) - (PRIORITY_RANK[b.priority] ?? 1);
    })
    .slice(0, 4);

  const upcomingEvents = [...events]
    .filter((event) => event.date >= TODAY_ISO)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 4);

  const goalReached = completedToday >= profile.dailyTaskGoal;

  return (
    <div className="space-y-6">
      {/* Greeting row */}
      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between md:p-6">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
            {getGreeting()}, {firstName}!
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {dueTodayPending === 0
              ? 'All tasks due today are done — great work keeping steady!'
              : `You have ${dueTodayPending} task${dueTodayPending === 1 ? '' : 's'} due today. Let’s take them one step at a time.`}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={onQuickAdd}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Task
          </Button>
          <Button variant="secondary" size="sm" onClick={() => onNavigate('notes')}>
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Open Notes
          </Button>
        </div>
      </section>

      {/* 4 Summary Stat Cards */}
      <section
        aria-label="Study summary statistics"
        className="grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        <StatCard
          label="Due Today"
          value={dueTodayPending}
          hint={dueTodayPending === 0 ? 'All caught up!' : 'Pending for today'}
          icon={ClipboardList}
          tone="indigo"
        />
        <StatCard
          label="Done This Week"
          value={totalCompleted}
          hint={`of ${tasks.length} total tasks`}
          icon={CheckCircle2}
          tone="green"
        />
        <StatCard
          label="Total Notes"
          value={notes.length}
          hint="Across your subjects"
          icon={BookOpen}
          tone="amber"
        />
        <StatCard
          label="Study Streak"
          value={`${profile.studyStreakDays} days`}
          hint="Keep it going!"
          icon={Flame}
          tone="teal"
        />
      </section>

      {/* Main 2-column grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today's Priority Tasks (takes 2/3 width on desktop) */}
        <Card
          title="Today's Priority Tasks"
          subtitle="Click a circle to mark a task done — watch your stats update live!"
          className="lg:col-span-2"
          action={
            <Button variant="ghost" size="sm" onClick={() => onNavigate('tasks')}>
              <span>See All</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          }
        >
          {priorityTasks.length === 0 ? (
            <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
              No tasks yet — click Add Task to plan your day!
            </p>
          ) : (
            <ul className="space-y-2.5">
              {priorityTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  subjectName={subjectById[task.subjectId]}
                  onToggle={onToggleTask}
                />
              ))}
            </ul>
          )}
        </Card>

        {/* Upcoming Deadlines (takes 1/3 width on desktop) */}
        <Card
          title="Upcoming Deadlines"
          subtitle="Next exams & assignments"
          action={
            <Button variant="ghost" size="sm" onClick={() => onNavigate('calendar')}>
              <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Calendar</span>
            </Button>
          }
        >
          {upcomingEvents.length === 0 ? (
            <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
              No upcoming deadlines scheduled yet.
            </p>
          ) : (
            <ul className="space-y-3">
              {upcomingEvents.map((event) => {
                const meta = EVENT_TYPE_META[event.eventType] || EVENT_TYPE_META.other;
                return (
                  <li
                    key={event.id}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${meta.dot}`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-900">{event.title}</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <Badge color={meta.badge}>{meta.label}</Badge>
                        <span className="text-xs text-slate-500">
                          {formatDueDate(event.date)} • {event.timeLabel}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>

      {/* Daily Goal Progress Bar */}
      <Card
        title="Today's Goal Progress"
        subtitle={
          goalReached
            ? 'Daily goal reached — nice consistency!'
            : `Aiming for ${profile.dailyTaskGoal} completed tasks today`
        }
      >
        <ProgressBar
          value={completedToday}
          max={profile.dailyTaskGoal}
          label="Tasks completed today"
          tone={goalReached ? 'green' : 'teal'}
        />
      </Card>
    </div>
  );
}

export default DashboardPage;
