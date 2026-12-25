import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Flame,
  Lightbulb,
  Target,
} from 'lucide-react';
import Badge from '../components/ui/Badge.jsx';
import Card from '../components/ui/Card.jsx';
import ProgressBar from '../components/ui/ProgressBar.jsx';
import StatCard from '../components/ui/StatCard.jsx';
import { TODAY_ISO } from '../data/sampleData.js';

function getLast7Days() {
  const days = [];
  const [y, m, d] = TODAY_ISO.split('-').map(Number);

  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = new Date(y, m - 1, d - offset);
    const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    const shortDay = date.toLocaleDateString('en-IN', { weekday: 'short' });
    days.push({
      iso,
      label: shortDay,
      isToday: offset === 0,
    });
  }
  return days;
}

function AnalyticsPage({ profile, subjects, tasks, notes }) {
  const [range, setRange] = useState('week');

  const last7Days = getLast7Days();
  const last7Set = new Set(last7Days.map((day) => day.iso));

  // Filter tasks cleanly depending on the selected timeframe toggle.
  const scopedTasks =
    range === 'week'
      ? tasks.filter(
          (task) =>
            (task.dueDate && last7Set.has(task.dueDate)) ||
            (task.completedAt && last7Set.has(task.completedAt))
        )
      : tasks;

  const totalCount = scopedTasks.length;
  const completedTasks = scopedTasks.filter((t) => t.status === 'completed');
  const completedCount = completedTasks.length;
  const completionRate =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Build daily counts for the Last 7 Days vertical bar chart.
  const dailyData = last7Days.map((day) => ({
    ...day,
    count: tasks.filter(
      (task) => task.status === 'completed' && task.completedAt === day.iso
    ).length,
  }));
  const maxDailyCount = Math.max(1, ...dailyData.map((d) => d.count));

  // Build Subject Breakdown (tasks done / total + notes count per subject).
  const subjectStats = subjects.map((subject) => {
    const subjectTasks = scopedTasks.filter((t) => t.subjectId === subject.id);
    const subjectDone = subjectTasks.filter((t) => t.status === 'completed').length;
    const subjectNotes = notes.filter((n) => n.subjectId === subject.id).length;
    return {
      ...subject,
      total: subjectTasks.length,
      done: subjectDone,
      pending: subjectTasks.length - subjectDone,
      notesCount: subjectNotes,
    };
  });

  const bestSubject = [...subjectStats]
    .filter((s) => s.done > 0)
    .sort((a, b) => b.done - a.done)[0];

  const subjectNeedingAttention = [...subjectStats]
    .filter((s) => s.pending > 0)
    .sort((a, b) => b.pending - a.pending)[0];

  const insightMessage =
    totalCount === 0
      ? 'Add a few tasks to start seeing personal study insights here!'
      : completionRate === 100
        ? `Amazing consistency! You completed every task in this ${range === 'week' ? 'week' : 'list'}!`
        : subjectNeedingAttention
          ? `Nice ${profile.studyStreakDays}-day streak! Completing 1 pending ${subjectNeedingAttention.name} task next will boost your rate cleanly.`
          : `You're at ${completionRate}% completion — keep taking one small task at a time!`;

  return (
    <div className="space-y-6">
      {/* Header summary + timeframe toggle */}
      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between md:p-6">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Analytics
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Clear progress insights built straight from your live tasks, notes, and subjects.
          </p>
        </div>

        <div
          role="group"
          aria-label="Analytics timeframe"
          className="inline-flex self-start rounded-lg border border-slate-200 bg-slate-50 p-1 sm:self-center"
        >
          {[
            { id: 'week', label: 'Last 7 Days' },
            { id: 'all', label: 'All Time' },
          ].map((option) => {
            const active = range === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setRange(option.id)}
                aria-pressed={active}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  active
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 4 Key KPI StatCards */}
      <section
        aria-label="Analytics key metrics"
        className="grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        <StatCard
          label="Completion Rate"
          value={`${completionRate}%`}
          hint={range === 'week' ? 'Last 7 days' : 'Across all tasks'}
          icon={Target}
          tone="indigo"
        />
        <StatCard
          label="Completed"
          value={`${completedCount} / ${totalCount}`}
          hint="Tasks checked off"
          icon={CheckCircle2}
          tone="green"
        />
        <StatCard
          label="Top Subject"
          value={bestSubject ? bestSubject.name : '—'}
          hint={
            bestSubject
              ? `${bestSubject.done} task${bestSubject.done === 1 ? '' : 's'} done`
              : 'Complete a task yet'
          }
          icon={Award}
          tone="amber"
        />
        <StatCard
          label="Study Streak"
          value={`${profile.studyStreakDays} days`}
          hint="Daily consistency"
          icon={Flame}
          tone="teal"
        />
      </section>

      {/* Charts grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Pure Tailwind CSS Bar Chart — zero extra dependency! */}
        <Card
          title="Tasks Completed (Last 7 Days)"
          subtitle="Daily completions — Indigo highlights today"
        >
          <div
            role="img"
            aria-label={`Bar chart of tasks completed in the last 7 days: ${dailyData.map((d) => `${d.label} ${d.count}`).join(', ')}`}
            className="flex h-52 items-end justify-between gap-2 pt-6 sm:gap-3"
          >
            {dailyData.map((day) => {
              const barPercent =
                day.count === 0 ? 4 : Math.max(14, Math.round((day.count / maxDailyCount) * 100));

              return (
                <div
                  key={day.iso}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <span className="text-xs font-semibold text-slate-700">
                    {day.count}
                  </span>
                  <div className="flex min-h-0 w-full max-w-10 flex-1 items-end">
                    <div
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        day.count === 0
                          ? 'bg-slate-200'
                          : day.isToday
                            ? 'bg-indigo-600'
                            : 'bg-teal-500'
                      }`}
                      style={{ height: `${barPercent}%` }}
                    />
                  </div>
                  <span
                    className={`text-xs font-medium ${
                      day.isToday ? 'text-indigo-700' : 'text-slate-500'
                    }`}
                  >
                    {day.isToday ? 'Today' : day.label}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Subject Breakdown reusing ProgressBar */}
        <Card
          title="Subject Breakdown"
          subtitle="Completed tasks & notes across each subject"
        >
          <div className="space-y-4">
            {subjectStats.map((subject, index) => (
              <div key={subject.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-medium text-slate-800">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: subject.colorHex }}
                      aria-hidden="true"
                    />
                    {subject.name}
                  </span>
                  <Badge color="slate">
                    {subject.notesCount} {subject.notesCount === 1 ? 'note' : 'notes'}
                  </Badge>
                </div>
                {subject.total === 0 ? (
                  <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500">
                    No tasks in this timeframe
                  </p>
                ) : (
                  <ProgressBar
                    value={subject.done}
                    max={subject.total}
                    label="Tasks completed"
                    tone={index % 2 === 0 ? 'indigo' : 'teal'}
                  />
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Friendly Study Insight Tip */}
      <section className="flex items-start gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 md:p-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm ring-1 ring-indigo-100">
          <Lightbulb className="h-4.5 w-4.5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
            Study Insight
          </p>
          <p className="mt-0.5 text-sm leading-relaxed text-slate-800">
            {insightMessage}
          </p>
        </div>
      </section>
    </div>
  );
}

export default AnalyticsPage;
