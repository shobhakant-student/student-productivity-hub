import { Pencil, Pin, Trash2 } from 'lucide-react';
import Badge from '../ui/Badge.jsx';
import { formatDueDate } from '../../data/sampleData.js';

// Reusable preview card for a single study note (supports Pin, Open, Edit, Delete).
function NoteCard({ note, subjectName, onOpen, onTogglePin, onEdit, onDelete }) {
  return (
    <article
      className={`flex h-full flex-col rounded-xl border p-4 shadow-sm transition-colors ${
        note.isPinned
          ? 'border-indigo-200 bg-indigo-50/40 hover:border-indigo-300'
          : 'border-slate-200 bg-white hover:border-slate-300'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => onOpen(note)}
          className="min-w-0 flex-1 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
        >
          <h3 className="text-base font-semibold leading-snug text-slate-900 hover:text-indigo-700">
            {note.title}
          </h3>
        </button>

        <button
          type="button"
          onClick={() => onTogglePin(note.id)}
          aria-pressed={note.isPinned}
          aria-label={note.isPinned ? `Unpin "${note.title}"` : `Pin "${note.title}"`}
          title={note.isPinned ? 'Unpin note' : 'Pin note to top'}
          className={`shrink-0 cursor-pointer rounded-lg p-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
            note.isPinned
              ? 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
              : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
          }`}
        >
          <Pin className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => onOpen(note)}
        className="mt-2 flex-1 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
      >
        <p className="line-clamp-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">
          {note.content}
        </p>
      </button>

      <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {subjectName && <Badge color="slate">{subjectName}</Badge>}
          {note.chapter && <Badge color="teal">{note.chapter}</Badge>}
          <span className="text-xs text-slate-500">
            {formatDueDate(note.updatedAt)}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(note)}
            aria-label={`Edit "${note.title}"`}
            title="Edit note"
            className="cursor-pointer rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <Pencil className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(note)}
            aria-label={`Delete "${note.title}"`}
            title="Delete note"
            className="cursor-pointer rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </article>
  );
}

export default NoteCard;
