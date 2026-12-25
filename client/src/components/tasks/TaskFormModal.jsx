import { useEffect, useState } from 'react';
import { FolderPlus } from 'lucide-react';
import Button from '../ui/Button.jsx';
import Modal from '../ui/Modal.jsx';
import { TODAY_ISO } from '../../data/sampleData.js';

const EMPTY_FORM = {
  title: '',
  description: '',
  subjectId: '',
  priority: 'medium',
  dueDate: TODAY_ISO,
};

// Same clean form handles BOTH creating a new task AND editing an existing task!
function TaskFormModal({
  isOpen,
  taskToEdit,
  defaultSubjectId = '',
  forcedSubjectId = '',
  subjects,
  onClose,
  onSave,
  onRequestAddSubject,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  const isEditing = Boolean(taskToEdit);

  useEffect(() => {
    if (!isOpen) return;
    if (taskToEdit) {
      setForm({
        title: taskToEdit.title || '',
        description: taskToEdit.description || '',
        subjectId: taskToEdit.subjectId || '',
        priority: taskToEdit.priority || 'medium',
        dueDate: taskToEdit.dueDate || '',
      });
    } else {
      setForm({
        ...EMPTY_FORM,
        subjectId: defaultSubjectId,
      });
    }
    setError('');
  }, [isOpen, taskToEdit, defaultSubjectId]);

  // Auto-select a brand-new subject created inline without wiping typed task text!
  useEffect(() => {
    if (isOpen && forcedSubjectId) {
      setForm((prev) => ({ ...prev, subjectId: forcedSubjectId }));
    }
  }, [isOpen, forcedSubjectId]);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'title' && error) {
      setError('');
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedTitle = form.title.trim();

    if (!trimmedTitle) {
      setError('Please enter a task title.');
      return;
    }

    if (trimmedTitle.length > 120) {
      setError('Please keep the title under 120 characters.');
      return;
    }

    onSave({
      title: trimmedTitle,
      description: form.description.trim(),
      subjectId: form.subjectId || null,
      priority: form.priority,
      dueDate: form.dueDate || null,
    });
  }

  return (
    <Modal
      isOpen={isOpen}
      title={isEditing ? 'Edit Task' : 'Add New Task'}
      description={
        isEditing
          ? 'Update the details below and save your changes.'
          : 'Break your study work into one clear, doable task.'
      }
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="task-title"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Task Title <span className="text-rose-600">*</span>
          </label>
          <input
            id="task-title"
            type="text"
            value={form.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g., Practice Trigonometry questions"
            autoFocus
            className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              error
                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-100'
            }`}
          />
          {error && (
            <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
              {error}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="task-description"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Notes / Details <span className="text-slate-400">(optional)</span>
          </label>
          <textarea
            id="task-description"
            rows={3}
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Chapter, page numbers, or quick reminder..."
            className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <label
                htmlFor="task-subject"
                className="text-xs font-medium text-slate-700"
              >
                Subject
              </label>
              {onRequestAddSubject && (
                <button
                  type="button"
                  onClick={onRequestAddSubject}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 hover:underline"
                >
                  <FolderPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  New
                </button>
              )}
            </div>
            <select
              id="task-subject"
              value={form.subjectId}
              onChange={(e) => handleChange('subjectId', e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            >
              <option value="">No subject</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="task-priority"
              className="mb-1 block text-xs font-medium text-slate-700"
            >
              Priority
            </label>
            <select
              id="task-priority"
              value={form.priority}
              onChange={(e) => handleChange('priority', e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="task-due-date"
              className="mb-1 block text-xs font-medium text-slate-700"
            >
              Due Date
            </label>
            <input
              id="task-due-date"
              type="date"
              value={form.dueDate}
              onChange={(e) => handleChange('dueDate', e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm">
            {isEditing ? 'Save Changes' : 'Create Task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default TaskFormModal;
