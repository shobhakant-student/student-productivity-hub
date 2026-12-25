import { useState } from 'react';
import { BookOpen, Pin, Plus, Search } from 'lucide-react';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import ConfirmModal from '../components/ui/ConfirmModal.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import NoteCard from '../components/notes/NoteCard.jsx';
import NoteFormModal from '../components/notes/NoteFormModal.jsx';
import NoteViewModal from '../components/notes/NoteViewModal.jsx';

function NotesPage({
  notes,
  subjects,
  onCreateNote,
  onUpdateNote,
  onTogglePinNote,
  onDeleteNote,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [noteToEdit, setNoteToEdit] = useState(null);
  const [noteToViewId, setNoteToViewId] = useState(null);
  const [noteToDelete, setNoteToDelete] = useState(null);

  const subjectById = Object.fromEntries(subjects.map((s) => [s.id, s.name]));
  const noteToView = notes.find((note) => note.id === noteToViewId) || null;

  const pinnedTotal = notes.filter((n) => n.isPinned).length;
  const hasActiveFilters = searchQuery.trim() !== '' || subjectFilter !== 'all';

  function clearFilters() {
    setSearchQuery('');
    setSubjectFilter('all');
  }

  const visibleNotes = notes.filter((note) => {
    if (subjectFilter !== 'all' && (note.subjectId || 'none') !== subjectFilter) {
      return false;
    }
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query)
    );
  });

  const pinnedNotes = visibleNotes.filter((n) => n.isPinned);
  const regularNotes = visibleNotes.filter((n) => !n.isPinned);

  function handleSaveNote(noteData) {
    if (noteToEdit) {
      onUpdateNote(noteToEdit.id, noteData);
      setNoteToEdit(null);
    } else {
      onCreateNote(noteData);
      setIsCreateOpen(false);
    }
  }

  function handleCloseForm() {
    setIsCreateOpen(false);
    setNoteToEdit(null);
  }

  function handleConfirmDelete() {
    if (!noteToDelete) return;
    if (noteToViewId === noteToDelete.id) {
      setNoteToViewId(null);
    }
    onDeleteNote(noteToDelete.id);
    setNoteToDelete(null);
  }

  return (
    <div className="space-y-6">
      {/* Header summary card */}
      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between md:p-6">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Notes Manager
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Save formulas, summaries, and revision notes by subject — pin important ones to keep them on top.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge color="indigo">{notes.length} Total Notes</Badge>
            <Badge color="teal">{pinnedTotal} Pinned</Badge>
            <Badge color="slate">Showing {visibleNotes.length}</Badge>
          </div>
        </div>

        <Button
          size="sm"
          onClick={() => setIsCreateOpen(true)}
          className="self-start sm:self-center"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          New Note
        </Button>
      </section>

      {/* Search + Subject filter pills */}
      <Card>
        <div className="space-y-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search notes"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes by title or content..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div
            role="group"
            aria-label="Filter notes by subject"
            className="flex flex-wrap gap-2"
          >
            {[
              { id: 'all', label: 'All Subjects' },
              ...subjects.map((s) => ({ id: s.id, label: s.name })),
              { id: 'none', label: 'No Subject' },
            ].map((option) => {
              const isSelected = subjectFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSubjectFilter(option.id)}
                  aria-pressed={isSelected}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isSelected
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 space-y-6">
          {notes.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="No notes yet"
              description="Start your digital study notebook with your first formula sheet or chapter summary."
              actionLabel="Create Your First Note"
              onAction={() => setIsCreateOpen(true)}
            />
          ) : visibleNotes.length === 0 ? (
            <EmptyState
              icon={Search}
              title="No matching notes"
              description="Try a different keyword or switch back to All Subjects."
              actionLabel="Clear Filters"
              onAction={clearFilters}
            />
          ) : (
            <>
              {pinnedNotes.length > 0 && (
                <div>
                  <h3 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-700">
                    <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                    Pinned Notes
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {pinnedNotes.map((note) => (
                      <NoteCard
                        key={note.id}
                        note={note}
                        subjectName={subjectById[note.subjectId]}
                        onOpen={(item) => setNoteToViewId(item.id)}
                        onTogglePin={onTogglePinNote}
                        onEdit={setNoteToEdit}
                        onDelete={setNoteToDelete}
                      />
                    ))}
                  </div>
                </div>
              )}

              {regularNotes.length > 0 && (
                <div>
                  {pinnedNotes.length > 0 && (
                    <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      All Notes
                    </h3>
                  )}
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {regularNotes.map((note) => (
                      <NoteCard
                        key={note.id}
                        note={note}
                        subjectName={subjectById[note.subjectId]}
                        onOpen={(item) => setNoteToViewId(item.id)}
                        onTogglePin={onTogglePinNote}
                        onEdit={setNoteToEdit}
                        onDelete={setNoteToDelete}
                      />
                    ))}
                  </div>
                </div>
              )}

              {hasActiveFilters && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="cursor-pointer text-xs font-medium text-indigo-600 hover:underline"
                  >
                    Clear search &amp; subject filter
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </Card>

      {/* Create / Edit Modal */}
      <NoteFormModal
        isOpen={isCreateOpen || Boolean(noteToEdit)}
        noteToEdit={noteToEdit}
        subjects={subjects}
        onClose={handleCloseForm}
        onSave={handleSaveNote}
      />

      {/* Reader Modal */}
      <NoteViewModal
        note={noteToView}
        subjectName={noteToView ? subjectById[noteToView.subjectId] : undefined}
        onClose={() => setNoteToViewId(null)}
        onEdit={setNoteToEdit}
        onTogglePin={onTogglePinNote}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(noteToDelete)}
        title="Delete this note?"
        message={
          noteToDelete
            ? `"${noteToDelete.title}" will be permanently removed from your notebook.`
            : ''
        }
        confirmLabel="Delete Note"
        onConfirm={handleConfirmDelete}
        onCancel={() => setNoteToDelete(null)}
      />
    </div>
  );
}

export default NotesPage;
