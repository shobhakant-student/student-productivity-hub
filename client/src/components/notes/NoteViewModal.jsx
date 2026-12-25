import { Pencil, Pin } from 'lucide-react';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';
import Modal from '../ui/Modal.jsx';
import { formatDueDate } from '../../data/sampleData.js';

// Spacious Reader modal when clicking a note card.
function NoteViewModal({ note, subjectName, onClose, onEdit, onTogglePin }) {
  if (!note) return null;

  return (
    <Modal
      isOpen={Boolean(note)}
      title={note.title}
      description={`Updated: ${formatDueDate(note.updatedAt)}`}
      onClose={onClose}
    >
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {subjectName && <Badge color="slate">{subjectName}</Badge>}
        {note.chapter && <Badge color="teal">{note.chapter}</Badge>}
        {note.isPinned && (
          <Badge color="indigo">
            <Pin className="h-3 w-3" aria-hidden="true" />
            Pinned
          </Badge>
        )}
      </div>

      <div className="max-h-80 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed whitespace-pre-line text-slate-800">
        {note.content}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
        <Button variant="secondary" size="sm" onClick={() => onTogglePin(note.id)}>
          <Pin className="h-3.5 w-3.5" aria-hidden="true" />
          {note.isPinned ? 'Unpin' : 'Pin Note'}
        </Button>

        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button
            size="sm"
            onClick={() => {
              onClose();
              onEdit(note);
            }}
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            Edit Note
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default NoteViewModal;
