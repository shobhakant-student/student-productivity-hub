import { useEffect, useState } from 'react';
import Button from '../ui/Button.jsx';
import Modal from '../ui/Modal.jsx';

const COLOR_OPTIONS = [
  { hex: '#4F46E5', label: 'Indigo' },
  { hex: '#0D9488', label: 'Teal' },
  { hex: '#2563EB', label: 'Blue' },
  { hex: '#D97706', label: 'Amber' },
  { hex: '#DC2626', label: 'Rose' },
  { hex: '#16A34A', label: 'Green' },
];

// Clean popup to create a new Subject folder tile (e.g., DSA, Physics, History).
function SubjectFormModal({ isOpen, existingSubjects, onClose, onSave }) {
  const [name, setName] = useState('');
  const [colorHex, setColorHex] = useState(COLOR_OPTIONS[0].hex);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setName('');
    setColorHex(COLOR_OPTIONS[existingSubjects.length % COLOR_OPTIONS.length].hex);
    setError('');
  }, [isOpen, existingSubjects.length]);

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = name.trim();

    if (!trimmed) {
      setError('Please enter a subject name.');
      return;
    }

    if (trimmed.length > 40) {
      setError('Please keep the subject name under 40 characters.');
      return;
    }

    const alreadyExists = existingSubjects.some(
      (s) => s.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (alreadyExists) {
      setError(`"${trimmed}" already exists as a subject tile.`);
      return;
    }

    onSave({ name: trimmed, colorHex });
  }

  return (
    <Modal
      isOpen={isOpen}
      title="Add Subject Folder"
      description="Create a separate tile to keep all notes for this subject organized together."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="subject-name"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Subject Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="subject-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder="e.g., DSA, Physics, History"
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
          <span className="mb-2 block text-xs font-medium text-slate-700">
            Folder Color
          </span>
          <div className="flex flex-wrap gap-2.5">
            {COLOR_OPTIONS.map((option) => {
              const selected = colorHex === option.hex;
              return (
                <button
                  key={option.hex}
                  type="button"
                  onClick={() => setColorHex(option.hex)}
                  aria-label={`Choose ${option.label} color`}
                  aria-pressed={selected}
                  className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 transition-transform ${
                    selected ? 'scale-110 border-slate-900' : 'border-transparent hover:scale-105'
                  }`}
                  style={{ backgroundColor: option.hex }}
                >
                  {selected && (
                    <span className="h-2.5 w-2.5 rounded-full bg-white" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm">
            Create Subject Tile
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default SubjectFormModal;
