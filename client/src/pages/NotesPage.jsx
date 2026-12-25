import { useState } from 'react';
import { BookOpen, FolderPlus, Pin, Plus, Search } from 'lucide-react';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import ConfirmModal from '../components/ui/ConfirmModal.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import NoteCard from '../components/notes/NoteCard.jsx';
import NoteFormModal from '../components/notes/NoteFormModal.jsx';
import NoteViewModal from '../components/notes/NoteViewModal.jsx';
import SubjectFormModal from '../components/notes/SubjectFormModal.jsx';

// Group notes by optional chapter name: named chapters first, then unchaptered notes at the end!
function groupNotesByChapter(list) {
  const chapterMap = new Map();
  const generalNotes = [];

  for (const note of list) {
    const chapterName = (note.chapter || '').trim();
    if (!chapterName) {
      generalNotes.push(note);
      continue;
    }
    if (!chapterMap.has(chapterName)) {
      chapterMap.set(chapterName, []);
    }
    chapterMap.get(chapterName).push(note);
  }

  const chapterGroups = Array.from(chapterMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([chapter, items]) => ({ chapter, items }));

  return { chapterGroups, generalNotes };
}

function NotesPage({
  notes,
  subjects,
  onCreateSubject,
  onCreateNote,
  onUpdateNote,
  onTogglePinNote,
  onDeleteNote,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');

  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);
  const [newlyCreatedSubjectId, setNewlyCreatedSubjectId] = useState('');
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
      note.content.toLowerCase().includes(query) ||
      (note.chapter || '').toLowerCase().includes(query)
    );
  });

  const pinnedNotes = visibleNotes.filter((n) => n.isPinned);
  const regularNotes = visibleNotes.filter((n) => !n.isPinned);

  // Inside a specific subject, organize non-pinned notes chapter-by-chapter, with general "Notes" LAST!
  const isSubjectSelected = subjectFilter !== 'all';
  const { chapterGroups, generalNotes } = groupNotesByChapter(regularNotes);

  async function handleSaveSubject(subjectData) {
    const created = await onCreateSubject(subjectData);
    setIsSubjectModalOpen(false);
    if (!created) return;
    if (isCreateOpen || noteToEdit) {
      setNewlyCreatedSubjectId(created.id);
    } else {
      setSubjectFilter(created.id);
    }
  }

  function handleSaveNote(noteData) {
    if (noteToEdit) {
      onUpdateNote(noteToEdit.id, noteData);
      setNoteToEdit(null);
      setNewlyCreatedSubjectId('');
    } else {
      onCreateNote(noteData);
      setIsCreateOpen(false);
      setNewlyCreatedSubjectId('');
    }
  }

  function handleCloseForm() {
    setIsCreateOpen(false);
    setNoteToEdit(null);
    setNewlyCreatedSubjectId('');
  }

  function handleConfirmDelete() {
    if (!noteToDelete) return;
    if (noteToViewId === noteToDelete.id) {
      setNoteToViewId(null);
    }
    onDeleteNote(noteToDelete.id);
    setNoteToDelete(null);
  }

  function renderNoteGrid(list, showSubjectBadge = true) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            subjectName={showSubjectBadge ? subjectById[note.subjectId] : undefined}
            onOpen={(item) => setNoteToViewId(item.id)}
            onTogglePin={onTogglePinNote}
            onEdit={setNoteToEdit}
            onDelete={setNoteToDelete}
          />
        ))}
      </div>
    );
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
            Filter by subject to see chapterwise notes — any note without a chapter stays neatly in the Notes section at the end.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge color="indigo">{notes.length} Total Notes</Badge>
            <Badge color="teal">{pinnedTotal} Pinned</Badge>
            <Badge color="slate">Showing {visibleNotes.length}</Badge>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 self-start sm:self-center">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsSubjectModalOpen(true)}
          >
            <FolderPlus className="h-4 w-4" aria-hidden="true" />
            New Subject
          </Button>
          <Button size="sm" onClick={() => setIsCreateOpen(true)}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            New Note
          </Button>
        </div>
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
              placeholder="Search notes by title, chapter, or content..."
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
              description="Try a different keyword, or add a new note for this subject."
              actionLabel={subjectFilter !== 'all' ? 'Clear Filters' : 'Clear Search'}
              onAction={clearFilters}
            />
          ) : (
            <>
              {/* Pinned section always on top */}
              {pinnedNotes.length > 0 && (
                <div>
                  <h3 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-700">
                    <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                    Pinned Notes
                  </h3>
                  {renderNoteGrid(pinnedNotes, !isSubjectSelected)}
                </div>
              )}

              {/* Specific subject view: named Chapters first, then general "Notes" section LAST! */}
              {isSubjectSelected ? (
                <>
                  {chapterGroups.map(({ chapter, items }) => (
                    <section key={chapter}>
                      <div className="mb-3 flex items-center gap-2">
                        <h3 className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                          {chapter}
                        </h3>
                        <Badge color="teal">{items.length}</Badge>
                      </div>
                      {renderNoteGrid(items, false)}
                    </section>
                  ))}

                  {generalNotes.length > 0 && (
                    <section>
                      <div className="mb-3 flex items-center gap-2 border-t border-slate-100 pt-4">
                        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                          Notes
                        </h3>
                        <Badge color="slate">{generalNotes.length}</Badge>
                      </div>
                      {renderNoteGrid(generalNotes, false)}
                    </section>
                  )}
                </>
              ) : (
                regularNotes.length > 0 && (
                  <section>
                    {pinnedNotes.length > 0 && (
                      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        All Notes
                      </h3>
                    )}
                    {renderNoteGrid(regularNotes, true)}
                  </section>
                )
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

      {/* Create / Edit Note Modal */}
      <NoteFormModal
        isOpen={isCreateOpen || Boolean(noteToEdit)}
        noteToEdit={noteToEdit}
        defaultSubjectId={
          subjectFilter !== 'all' && subjectFilter !== 'none'
            ? subjectFilter
            : subjects[0]?.id || ''
        }
        forcedSubjectId={newlyCreatedSubjectId}
        subjects={subjects}
        onClose={handleCloseForm}
        onSave={handleSaveNote}
        onRequestAddSubject={() => setIsSubjectModalOpen(true)}
      />

      {/* New Subject Modal sits AFTER NoteFormModal so it stacks cleanly on top */}
      <SubjectFormModal
        isOpen={isSubjectModalOpen}
        existingSubjects={subjects}
        onClose={() => setIsSubjectModalOpen(false)}
        onSave={handleSaveSubject}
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
