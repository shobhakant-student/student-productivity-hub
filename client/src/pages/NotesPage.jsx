import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  Folder,
  FolderPlus,
  Pin,
  Plus,
  Search,
} from 'lucide-react';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import ConfirmModal from '../components/ui/ConfirmModal.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import NoteCard from '../components/notes/NoteCard.jsx';
import NoteFormModal from '../components/notes/NoteFormModal.jsx';
import NoteViewModal from '../components/notes/NoteViewModal.jsx';
import SubjectFormModal from '../components/notes/SubjectFormModal.jsx';
import { formatDueDate } from '../data/sampleData.js';

function NotesPage({
  notes,
  subjects,
  onCreateSubject,
  onCreateNote,
  onUpdateNote,
  onTogglePinNote,
  onDeleteNote,
}) {
  // null = show Subject Folder Tiles grid; subjectId = show notes ONLY for that subject!
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState('all');

  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);
  const [newlyCreatedSubjectId, setNewlyCreatedSubjectId] = useState('');
  const [isNoteCreateOpen, setIsNoteCreateOpen] = useState(false);
  const [noteToEdit, setNoteToEdit] = useState(null);
  const [noteToViewId, setNoteToViewId] = useState(null);
  const [noteToDelete, setNoteToDelete] = useState(null);

  const subjectById = Object.fromEntries(subjects.map((s) => [s.id, s]));
  const selectedSubject =
    selectedSubjectId === 'uncategorized'
      ? { id: 'uncategorized', name: 'Uncategorized', colorHex: '#64748B' }
      : subjectById[selectedSubjectId] || null;

  const noteToView = notes.find((n) => n.id === noteToViewId) || null;
  const pinnedTotal = notes.filter((n) => n.isPinned).length;

  // Build quick stats per subject tile.
  const notesBySubject = {};
  for (const note of notes) {
    const key = note.subjectId || 'uncategorized';
    if (!notesBySubject[key]) notesBySubject[key] = [];
    notesBySubject[key].push(note);
  }
  const hasUncategorized = Boolean(notesBySubject.uncategorized?.length);

  function openSubject(subjectId) {
    setSelectedSubjectId(subjectId);
    setSearchQuery('');
    setChapterFilter('all');
  }

  function backToSubjects() {
    setSelectedSubjectId(null);
    setSearchQuery('');
    setChapterFilter('all');
  }

  function handleSaveSubject(subjectData) {
    const created = onCreateSubject(subjectData);
    setIsSubjectModalOpen(false);
    if (!created) return;
    if (isNoteCreateOpen || noteToEdit) {
      // Auto-select inside the open Note form without losing typed text!
      setNewlyCreatedSubjectId(created.id);
    } else {
      openSubject(created.id);
    }
  }

  function handleSaveNote(noteData) {
    if (noteToEdit) {
      onUpdateNote(noteToEdit.id, noteData);
      setNoteToEdit(null);
      setNewlyCreatedSubjectId('');
    } else {
      onCreateNote(noteData);
      setIsNoteCreateOpen(false);
      setNewlyCreatedSubjectId('');
      // Automatically show the subject tile where the note was saved so nothing feels "lost"!
      if (noteData.subjectId) {
        setSelectedSubjectId(noteData.subjectId);
        setSearchQuery('');
        setChapterFilter('all');
      }
    }
  }

  function handleCloseNoteForm() {
    setIsNoteCreateOpen(false);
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

  const trimmedQuery = searchQuery.trim().toLowerCase();

  // Notes shown inside the currently open subject (or global search results on Level 1).
  const subjectNotes = selectedSubject
    ? notesBySubject[selectedSubject.id] || []
    : [];

  const chaptersInSubject = Array.from(
    new Set(subjectNotes.map((n) => n.chapter).filter(Boolean))
  );

  const filteredSubjectNotes = subjectNotes.filter((note) => {
    if (chapterFilter !== 'all' && (note.chapter || '') !== chapterFilter) {
      return false;
    }
    if (!trimmedQuery) return true;
    return (
      note.title.toLowerCase().includes(trimmedQuery) ||
      note.content.toLowerCase().includes(trimmedQuery) ||
      (note.chapter || '').toLowerCase().includes(trimmedQuery)
    );
  });

  const pinnedNotes = filteredSubjectNotes.filter((n) => n.isPinned);
  const regularNotes = filteredSubjectNotes.filter((n) => !n.isPinned);

  const globalSearchResults =
    !selectedSubject && trimmedQuery
      ? notes.filter((note) => {
          const subjectName = subjectById[note.subjectId]?.name || '';
          return (
            note.title.toLowerCase().includes(trimmedQuery) ||
            note.content.toLowerCase().includes(trimmedQuery) ||
            (note.chapter || '').toLowerCase().includes(trimmedQuery) ||
            subjectName.toLowerCase().includes(trimmedQuery)
          );
        })
      : [];

  return (
    <div className="space-y-6">
      {/* Header summary card */}
      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between md:p-6">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            {selectedSubject ? selectedSubject.name : 'Notes Manager'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {selectedSubject
              ? `All study notes inside your ${selectedSubject.name} folder, separated by chapter/topic.`
              : 'Pick a subject tile to view its notes — or add a new subject folder to keep everything tidy.'}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedSubject ? (
              <>
                <Badge color="indigo">
                  {subjectNotes.length} {subjectNotes.length === 1 ? 'Note' : 'Notes'}
                </Badge>
                <Badge color="teal">
                  {subjectNotes.filter((n) => n.isPinned).length} Pinned
                </Badge>
              </>
            ) : (
              <>
                <Badge color="indigo">{subjects.length} Subjects</Badge>
                <Badge color="slate">{notes.length} Total Notes</Badge>
                <Badge color="teal">{pinnedTotal} Pinned</Badge>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 self-start sm:self-center">
          {!selectedSubject && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsSubjectModalOpen(true)}
            >
              <FolderPlus className="h-4 w-4" aria-hidden="true" />
              New Subject
            </Button>
          )}
          <Button size="sm" onClick={() => setIsNoteCreateOpen(true)}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            {selectedSubject && selectedSubject.id !== 'uncategorized'
              ? `New ${selectedSubject.name} Note`
              : 'New Note'}
          </Button>
        </div>
      </section>

      {/* LEVEL 1: Subject Folder Tiles Grid */}
      {!selectedSubject ? (
        <Card>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search all notes"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Quick search across all subjects & chapters..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {trimmedQuery ? (
            <div className="mt-6">
              {globalSearchResults.length === 0 ? (
                <EmptyState
                  icon={Search}
                  title="No matching notes"
                  description="No note matched your search across any subject."
                  actionLabel="Clear Search"
                  onAction={() => setSearchQuery('')}
                />
              ) : (
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Found {globalSearchResults.length}{' '}
                    {globalSearchResults.length === 1 ? 'note' : 'notes'} across subjects
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {globalSearchResults.map((note) => (
                      <NoteCard
                        key={note.id}
                        note={note}
                        subjectName={subjectById[note.subjectId]?.name}
                        onOpen={(item) => setNoteToViewId(item.id)}
                        onTogglePin={onTogglePinNote}
                        onEdit={setNoteToEdit}
                        onDelete={setNoteToDelete}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {subjects.map((subject) => {
                const list = notesBySubject[subject.id] || [];
                const pinnedCount = list.filter((n) => n.isPinned).length;
                const latestDate = list
                  .map((n) => n.updatedAt)
                  .sort()
                  .at(-1);

                return (
                  <button
                    key={subject.id}
                    type="button"
                    onClick={() => openSubject(subject.id)}
                    className="group flex cursor-pointer flex-col rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:border-indigo-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                        style={{ backgroundColor: subject.colorHex }}
                      >
                        <Folder className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <ChevronRight
                        className="h-4.5 w-4.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-4 text-base font-semibold text-slate-900 group-hover:text-indigo-700">
                      {subject.name}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      {list.length === 0
                        ? 'Empty folder — click to add first note'
                        : latestDate
                          ? `Last updated ${formatDueDate(latestDate)}`
                          : 'Click to open notes'}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                      <Badge color="slate">
                        {list.length} {list.length === 1 ? 'note' : 'notes'}
                      </Badge>
                      {pinnedCount > 0 && (
                        <Badge color="indigo">{pinnedCount} pinned</Badge>
                      )}
                    </div>
                  </button>
                );
              })}

              {hasUncategorized && (
                <button
                  type="button"
                  onClick={() => openSubject('uncategorized')}
                  className="group flex cursor-pointer flex-col rounded-xl border border-slate-200 bg-slate-50 p-5 text-left shadow-sm transition-all hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-500 text-white">
                      <BookOpen className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <ChevronRight
                      className="h-4.5 w-4.5 text-slate-400"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">
                    Uncategorized
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Notes without a subject assigned yet
                  </p>
                  <div className="mt-4 border-t border-slate-200/70 pt-3">
                    <Badge color="slate">
                      {notesBySubject.uncategorized.length} notes
                    </Badge>
                  </div>
                </button>
              )}

              {/* Friendly Add Subject tile */}
              <button
                type="button"
                onClick={() => setIsSubjectModalOpen(true)}
                className="flex min-h-[172px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-5 text-center transition-colors hover:border-indigo-400 hover:bg-indigo-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200">
                  <FolderPlus className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="mt-3 text-sm font-semibold text-slate-800">
                  Add Subject Tile
                </span>
                <span className="mt-1 text-xs text-slate-500">
                  e.g., DSA, Physics, History
                </span>
              </button>
            </div>
          )}
        </Card>
      ) : (
        /* LEVEL 2: Notes Inside the Selected Subject Tile */
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <button
              type="button"
              onClick={backToSubjects}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-sm font-medium text-indigo-700 transition-colors hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All Subjects
            </button>

            <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: selectedSubject.colorHex }}
                aria-hidden="true"
              />
              <span>{selectedSubject.name}</span>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label={`Search ${selectedSubject.name} notes`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${selectedSubject.name} notes...`}
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {chaptersInSubject.length > 0 && (
              <div
                role="group"
                aria-label="Filter by chapter or topic"
                className="flex flex-wrap gap-2"
              >
                {['all', ...chaptersInSubject].map((chapter) => {
                  const selected = chapterFilter === chapter;
                  return (
                    <button
                      key={chapter}
                      type="button"
                      onClick={() => setChapterFilter(chapter)}
                      aria-pressed={selected}
                      className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                        selected
                          ? 'bg-teal-600 text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {chapter === 'all' ? 'All Chapters' : chapter}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="mt-6 space-y-6">
            {subjectNotes.length === 0 ? (
              <EmptyState
                icon={BookOpen}
                title={`No notes in ${selectedSubject.name} yet`}
                description="Save your first formula sheet, summary, or lecture note inside this folder."
                actionLabel={`Add ${selectedSubject.name} Note`}
                onAction={() => setIsNoteCreateOpen(true)}
              />
            ) : filteredSubjectNotes.length === 0 ? (
              <EmptyState
                icon={Search}
                title="No matching notes"
                description={`No note in ${selectedSubject.name} matched your filter.`}
                actionLabel="Clear Filters"
                onAction={() => {
                  setSearchQuery('');
                  setChapterFilter('all');
                }}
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
                        All {selectedSubject.name} Notes
                      </h3>
                    )}
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {regularNotes.map((note) => (
                        <NoteCard
                          key={note.id}
                          note={note}
                          onOpen={(item) => setNoteToViewId(item.id)}
                          onTogglePin={onTogglePinNote}
                          onEdit={setNoteToEdit}
                          onDelete={setNoteToDelete}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </Card>
      )}

      {/* Create / Edit Note Modal */}
      <NoteFormModal
        isOpen={isNoteCreateOpen || Boolean(noteToEdit)}
        noteToEdit={noteToEdit}
        defaultSubjectId={
          selectedSubject && selectedSubject.id !== 'uncategorized'
            ? selectedSubject.id
            : ''
        }
        forcedSubjectId={newlyCreatedSubjectId}
        subjects={subjects}
        onClose={handleCloseNoteForm}
        onSave={handleSaveNote}
        onRequestAddSubject={() => setIsSubjectModalOpen(true)}
      />

      {/* New Subject Folder Modal sits AFTER NoteFormModal so it stacks cleanly on top! */}
      <SubjectFormModal
        isOpen={isSubjectModalOpen}
        existingSubjects={subjects}
        onClose={() => setIsSubjectModalOpen(false)}
        onSave={handleSaveSubject}
      />

      {/* Reader Modal */}
      <NoteViewModal
        note={noteToView}
        subjectName={noteToView ? subjectById[noteToView.subjectId]?.name : undefined}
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
