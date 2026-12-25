import { useEffect, useState } from 'react';
import Button from '../ui/Button.jsx';
import Modal from '../ui/Modal.jsx';

const EMPTY_FORM = {
  title: '',
  subjectId: '',
  content: '',
  isPinned: false,
};

// Shared modal form for BOTH creating a new note AND editing an existing note!
function NoteFormModal({ isOpen, noteToEdit, subjects, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const isEditing = Boolean(noteToEdit);

  useEffect(() => {
    if (!isOpen) return;
    if (noteToEdit) {
      setForm({
        title: noteToEdit.title || '',
        subjectId: noteToEdit.subjectId || '',
        content: noteToEdit.content || '',
        isPinned: Boolean(noteToEdit.isPinned),
      });
    } else {
      setForm({
        ...EMPTY_FORM,
        subjectId: subjects[0]?.id || '',
      });
    }
    setErrors({});
  }, [isOpen, noteToEdit, subjects]);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    const trimmedTitle = form.title.trim();
    const trimmedContent = form.content.trim();

    if (!trimmedTitle) {
      nextErrors.title = 'Please enter a note title.';
    } else if (trimmedTitle.length > 120) {
      nextErrors.title = 'Please keep the title under 120 characters.';
    }

    if (!trimmedContent) {
      nextErrors.content = 'Please write some note content.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSave({
      title: trimmedTitle,
      subjectId: form.subjectId || null,
      content: trimmedContent,
      isPinned: form.isPinned,
    });
  }

  return (
    <Modal
      isOpen={isOpen}
      title={isEditing ? 'Edit Note' : 'Create New Note'}
      description={
        isEditing
          ? 'Update your study note and save your changes.'
          : 'Capture formulas, key definitions, or class summaries.'
      }
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="note-title"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Note Title <span className="text-rose-600">*</span>
          </label>
          <input
            id="note-title"
            type="text"
            value={form.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g., DSA Array & Stack Notes"
            autoFocus
            className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.title
                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-100'
            }`}
          />
          {errors.title && (
            <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
              {errors.title}
            </p>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:items-end">
          <div>
            <label
              htmlFor="note-subject"
              className="mb-1 block text-xs font-medium text-slate-700"
            >
              Subject
            </label>
            <select
              id="note-subject"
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

          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100">
            <input
              type="checkbox"
              checked={form.isPinned}
              onChange={(e) => handleChange('isPinned', e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span>Pin to top of Notes</span>
          </label>
        </div>

        <div>
          <label
            htmlFor="note-content"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Content <span className="text-rose-600">*</span>
          </label>
          <textarea
            id="note-content"
            rows={6}
            value={form.content}
            onChange={(e) => handleChange('content', e.target.value)}
            placeholder="Write your notes, formulas, or revision bullets here..."
            className={`w-full resize-y rounded-lg border px-3 py-2 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.content
                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-100'
            }`}
          />
          {errors.content && (
            <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
              {errors.content}
            </p>
          )}
        </div>

        <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm">
            {isEditing ? 'Save Changes' : 'Save Note'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default NoteFormModal;
