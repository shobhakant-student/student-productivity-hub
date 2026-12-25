import { CheckCircle2, Circle } from 'lucide-react';
import Badge from '../ui/Badge.jsx';
import { formatDueDate } from '../../data/sampleData.js';

// Priority badge lookup table keeps JSX clean and consistent everywhere.
const PRIORITY_META = {
  high: { label: 'High', color: 'rose' },
  medium: { label: 'Medium', color: 'amber' },
  low: { label: 'Low', color: 'green' },
};

// Reusable task row used on Dashboard now — and reused in Task Manager (M4.5)!
function TaskItem({ task, subjectName, onToggle, actions }) {
  const isDone = task.status === 'completed';
  const priority = PRIORITY_META[task.priority] || PRIORITY_META.medium;

  return (
    <li className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3 transition-colors hover:border-slate-300 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          aria-pressed={isDone}
          aria-label={isDone ? `Mark "${task.title}" as pending` : `Mark "${task.title}" as completed`}
          className="mt-0.5 shrink-0 cursor-pointer rounded-full text-slate-400 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          {isDone ? (
            <CheckCircle2 className="h-5 w-5 text-green-600" aria-hidden="true" />
          ) : (
            <Circle className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        <div className="min-w-0">
          <p
            className={`text-sm font-medium leading-snug ${
              isDone ? 'text-slate-500 line-through' : 'text-slate-900'
            }`}
          >
            {task.title}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Due: {formatDueDate(task.dueDate)}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 pl-8 sm:pl-0">
        {subjectName && <Badge color="slate">{subjectName}</Badge>}
        <Badge color={priority.color}>{priority.label}</Badge>
        {actions}
      </div>
    </li>
  );
}

export default TaskItem;
