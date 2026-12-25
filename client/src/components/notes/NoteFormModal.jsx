import { useEffect, useState } from 'react';
import { FolderPlus } from 'lucide-react';
import Button from '../ui/Button.jsx';
import Modal from '../ui/Modal.jsx';

const EMPTY_FORM = {
  title: '',
  subjectId: '',
  chapter: '',
  content: '',
  isPinned: false,
};

// Shared modal form for creating AND editing a note, asking for Subject + Chapter/Topic for clean separation!
function NoteFormModal({
  isOpen,
  noteToEdit,
  defaultSubjectId = '',
  forcedSubjectId = '',
  subjects,
  onClose,
  onSave,
  onRequestAddSubject,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const isEditing = Boolean(noteToEdit);

  useEffect(() => {
    if (!isOpen) return;
    if (noteToEdit) {
      setForm({
        title: noteToEdit.title || '',
        subjectId: noteToEdit.subjectId || '',
        chapter: noteToEdit.chapter || '',
        content: noteToEdit.content || '',
        isPinned: Boolean(noteToEdit.isPinned),
      });
    } else {
      setForm({
        ...EMPTY_FORM,
        subjectId: defaultSubjectId || '',
      });
    }
    setErrors({});
  }, [isOpen, noteToEdit, defaultSubjectId]);

  // Auto-select a brand-new subject without erasing what the student already typed!
  useEffect(() => {
    if (isOpen && forcedSubjectId) {
      setForm((prev) => ({ ...prev, subjectId: forcedSubjectId }));
      setErrors((prev) => (prev.subjectId ? { ...prev, subjectId: '' } : prev));
    }
  }, [isOpen, forcedSubjectId]);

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

    if (!form.subjectId) {
      nextErrors.subjectId = 'Please choose a subject tile so this note stays organized.';
    }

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
      subjectId: form.subjectId,
      chapter: form.chapter.trim(),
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
          ? 'Update your subject folder, chapter/topic, or note text.'
          : 'Pick a subject folder and optional chapter/topic so your notes stay cleanly separated.'
      }
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <label
                htmlFor="note-subject"
                className="text-xs font-medium text-slate-700"
              >
                Subject Folder <span className="text-rose-600">*</span>
              </label>
              {onRequestAddSubject && (
                <button
                  type="button"
                  onClick={onRequestAddSubject}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 hover:underline"
                >
                  <FolderPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  New subject
                </button>
              )}
            </div>
            <select
              id="note-subject"
              value={form.subjectId}
              onChange={(e) => handleChange('subjectId', e.target.value)}
              className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                errors.subjectId
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                  : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-100'
              }`}
            >
              <option value="">-- Select a subject --</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
            {errors.subjectId && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                {errors.subjectId}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="note-chapter"
              className="mb-1 block text-xs font-medium text-slate-700"
            >
              Chapter / Topic <span className="text-slate-400">(optional)</span>
            </label>
            <input
              id="note-chapter"
              type="text"
              value={form.chapter}
              onChange={(e) => handleChange('chapter', e.target.value)}
              placeholder="e.g., Ch 2: Arrays"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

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

        <div>
          <label
            htmlFor="note-content"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Content <span className="text-rose-600">*</span>
          </label>
          <textarea
            id="note-content"
            rows={5}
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

        <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100">
          <input
            type="checkbox"
            checked={form.isPinned}
            onChange={(e) => handleChange('isPinned', e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          <span>Pin this note to the top inside its subject</span>
        </label>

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
