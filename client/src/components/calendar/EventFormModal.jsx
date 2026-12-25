import { useEffect, useState } from 'react';
import Button from '../ui/Button.jsx';
import Modal from '../ui/Modal.jsx';
import { TODAY_ISO } from '../../data/sampleData.js';

const EMPTY_FORM = {
  title: '',
  eventType: 'exam',
  subjectId: '',
  date: TODAY_ISO,
  timeLabel: 'All day',
  description: '',
};

// Shared popup form for creating AND editing Calendar events.
function EventFormModal({
  isOpen,
  eventToEdit,
  defaultDate = TODAY_ISO,
  subjects,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const isEditing = Boolean(eventToEdit);

  useEffect(() => {
    if (!isOpen) return;
    if (eventToEdit) {
      setForm({
        title: eventToEdit.title || '',
        eventType: eventToEdit.eventType || 'exam',
        subjectId: eventToEdit.subjectId || '',
        date: eventToEdit.date || defaultDate,
        timeLabel: eventToEdit.timeLabel || 'All day',
        description: eventToEdit.description || '',
      });
    } else {
      setForm({
        ...EMPTY_FORM,
        date: defaultDate || TODAY_ISO,
      });
    }
    setErrors({});
  }, [isOpen, eventToEdit, defaultDate]);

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

    if (!trimmedTitle) {
      nextErrors.title = 'Please enter an event title.';
    } else if (trimmedTitle.length > 100) {
      nextErrors.title = 'Please keep the title under 100 characters.';
    }

    if (!form.date) {
      nextErrors.date = 'Please pick a date.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSave({
      title: trimmedTitle,
      eventType: form.eventType,
      subjectId: form.subjectId || null,
      date: form.date,
      timeLabel: form.timeLabel.trim() || 'All day',
      description: form.description.trim(),
    });
  }

  return (
    <Modal
      isOpen={isOpen}
      title={isEditing ? 'Edit Calendar Event' : 'Add Calendar Event'}
      description={
        isEditing
          ? 'Update the event details and save your changes.'
          : 'Plan exams, assignments, classes, or focused study blocks.'
      }
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="event-title"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Event Title <span className="text-rose-600">*</span>
          </label>
          <input
            id="event-title"
            type="text"
            value={form.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g., Physics Mid-Term Exam"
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

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="event-type"
              className="mb-1 block text-xs font-medium text-slate-700"
            >
              Event Type
            </label>
            <select
              id="event-type"
              value={form.eventType}
              onChange={(e) => handleChange('eventType', e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            >
              <option value="exam">Exam</option>
              <option value="assignment">Assignment</option>
              <option value="study">Study Session</option>
              <option value="class">Class</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="event-subject"
              className="mb-1 block text-xs font-medium text-slate-700"
            >
              Subject <span className="text-slate-400">(optional)</span>
            </label>
            <select
              id="event-subject"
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
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="event-date"
              className="mb-1 block text-xs font-medium text-slate-700"
            >
              Date <span className="text-rose-600">*</span>
            </label>
            <input
              id="event-date"
              type="date"
              value={form.date}
              onChange={(e) => handleChange('date', e.target.value)}
              className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                errors.date
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                  : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-100'
              }`}
            />
            {errors.date && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                {errors.date}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="event-time"
              className="mb-1 block text-xs font-medium text-slate-700"
            >
              Time <span className="text-slate-400">(optional)</span>
            </label>
            <input
              id="event-time"
              type="text"
              value={form.timeLabel}
              onChange={(e) => handleChange('timeLabel', e.target.value)}
              placeholder="e.g., 9:00 AM or All day"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="event-description"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Notes / Syllabus <span className="text-slate-400">(optional)</span>
          </label>
          <textarea
            id="event-description"
            rows={2}
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Chapters covered, room number, or reminder..."
            className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm">
            {isEditing ? 'Save Changes' : 'Add Event'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default EventFormModal;
