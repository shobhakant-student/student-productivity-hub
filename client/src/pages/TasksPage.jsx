import { useState } from 'react';
import {
  CheckSquare,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import ConfirmModal from '../components/ui/ConfirmModal.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import TaskFormModal from '../components/tasks/TaskFormModal.jsx';
import TaskItem from '../components/tasks/TaskItem.jsx';
import SubjectFormModal from '../components/notes/SubjectFormModal.jsx';

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };

function TasksPage({
  tasks,
  subjects,
  isCreateModalOpen,
  onOpenCreateModal,
  onCloseCreateModal,
  onCreateSubject,
  onCreateTask,
  onUpdateTask,
  onToggleTask,
  onDeleteTask,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');

  const [taskToEdit, setTaskToEdit] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);
  const [newlyCreatedSubjectId, setNewlyCreatedSubjectId] = useState('');

  const subjectById = Object.fromEntries(subjects.map((s) => [s.id, s.name]));

  const pendingCount = tasks.filter((t) => t.status !== 'completed').length;
  const completedCount = tasks.length - pendingCount;

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    statusFilter !== 'all' ||
    priorityFilter !== 'all' ||
    subjectFilter !== 'all';

  function clearFilters() {
    setSearchQuery('');
    setStatusFilter('all');
    setPriorityFilter('all');
    setSubjectFilter('all');
  }

  // Filter first, then sort a clean copy (never mutates original `tasks` state!).
  const visibleTasks = tasks
    .filter((task) => {
      if (statusFilter !== 'all' && task.status !== statusFilter) return false;
      if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;
      if (subjectFilter !== 'all' && (task.subjectId || 'none') !== subjectFilter) {
        return false;
      }
      const query = searchQuery.trim().toLowerCase();
      if (!query) return true;
      return (
        task.title.toLowerCase().includes(query) ||
        (task.description || '').toLowerCase().includes(query)
      );
    })
    .sort((a, b) => {
      if (sortBy === 'priority') {
        return (PRIORITY_RANK[a.priority] ?? 1) - (PRIORITY_RANK[b.priority] ?? 1);
      }
      if (sortBy === 'status') {
        const aDone = a.status === 'completed' ? 1 : 0;
        const bDone = b.status === 'completed' ? 1 : 0;
        if (aDone !== bDone) return aDone - bDone;
      }
      // Default: soonest due date first (tasks without due dates go last).
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return a.dueDate.localeCompare(b.dueDate);
    });

  function handleSaveTask(taskData) {
    if (taskToEdit) {
      onUpdateTask(taskToEdit.id, taskData);
      setTaskToEdit(null);
    } else {
      onCreateTask(taskData);
      onCloseCreateModal();
    }
    setNewlyCreatedSubjectId('');
  }

  function handleCloseFormModal() {
    setTaskToEdit(null);
    setNewlyCreatedSubjectId('');
    onCloseCreateModal();
  }

  async function handleSaveSubject(subjectData) {
    const created = await onCreateSubject(subjectData);
    setIsSubjectModalOpen(false);
    if (created) {
      setNewlyCreatedSubjectId(created.id);
    }
  }

  function handleConfirmDelete() {
    if (!taskToDelete) return;
    onDeleteTask(taskToDelete.id);
    setTaskToDelete(null);
  }

  return (
    <div className="space-y-6">
      {/* Header summary card */}
      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between md:p-6">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Task Manager
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Add, edit, filter, and check off your assignments — changes sync live with your Dashboard.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge color="indigo">{pendingCount} Pending</Badge>
            <Badge color="green">{completedCount} Completed</Badge>
            <Badge color="slate">Showing {visibleTasks.length}</Badge>
          </div>
        </div>

        <Button size="sm" onClick={onOpenCreateModal} className="self-start sm:self-center">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Task
        </Button>
      </section>

      {/* Search, filter & sort toolbar */}
      <Card>
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-12">
          <div className="relative col-span-2 lg:col-span-4">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search tasks"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 lg:col-span-2"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>

          <select
            aria-label="Filter by priority"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 lg:col-span-2"
          >
            <option value="all">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <select
            aria-label="Filter by subject"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 lg:col-span-2"
          >
            <option value="all">All Subjects</option>
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
            <option value="none">No Subject</option>
          </select>

          <select
            aria-label="Sort tasks"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 lg:col-span-2"
          >
            <option value="dueDate">Sort: Due Date</option>
            <option value="priority">Sort: Priority</option>
            <option value="status">Sort: Pending First</option>
          </select>
        </div>

        {hasActiveFilters && (
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={clearFilters}
              className="cursor-pointer text-xs font-medium text-indigo-600 hover:text-indigo-800 hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Task list or friendly EmptyState */}
        <div className="mt-5">
          {tasks.length === 0 ? (
            <EmptyState
              icon={CheckSquare}
              title="No tasks yet"
              description="Start small — add one homework item or study goal for today."
              actionLabel="Add Your First Task"
              onAction={onOpenCreateModal}
            />
          ) : visibleTasks.length === 0 ? (
            <EmptyState
              icon={Search}
              title="No matching tasks"
              description="Try clearing your search text or changing the filters above."
              actionLabel="Clear Filters"
              onAction={clearFilters}
            />
          ) : (
            <ul className="space-y-2.5">
              {visibleTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  subjectName={subjectById[task.subjectId]}
                  onToggle={onToggleTask}
                  actions={
                    <div className="ml-1 flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setTaskToEdit(task)}
                        aria-label={`Edit "${task.title}"`}
                        title="Edit task"
                        className="cursor-pointer rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setTaskToDelete(task)}
                        aria-label={`Delete "${task.title}"`}
                        title="Delete task"
                        className="cursor-pointer rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  }
                />
              ))}
            </ul>
          )}
        </div>
      </Card>

      {/* Shared Create / Edit Modal */}
      <TaskFormModal
        isOpen={isCreateModalOpen || Boolean(taskToEdit)}
        taskToEdit={taskToEdit}
        defaultSubjectId={subjects[0]?.id || ''}
        forcedSubjectId={newlyCreatedSubjectId}
        subjects={subjects}
        onClose={handleCloseFormModal}
        onSave={handleSaveTask}
        onRequestAddSubject={() => setIsSubjectModalOpen(true)}
      />

      {/* Inline New Subject Modal sits AFTER TaskFormModal so it stacks cleanly on top! */}
      <SubjectFormModal
        isOpen={isSubjectModalOpen}
        existingSubjects={subjects}
        onClose={() => setIsSubjectModalOpen(false)}
        onSave={handleSaveSubject}
      />

      {/* Safe Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(taskToDelete)}
        title="Delete this task?"
        message={
          taskToDelete
            ? `"${taskToDelete.title}" will be permanently removed from your list.`
            : ''
        }
        confirmLabel="Delete Task"
        onConfirm={handleConfirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />
    </div>
  );
}

export default TasksPage;
