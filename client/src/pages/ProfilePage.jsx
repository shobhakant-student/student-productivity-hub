import { useEffect, useState } from 'react';
import {
  Download,
  FolderPlus,
  KeyRound,
  LogOut,
  Trash2,
} from 'lucide-react';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import ConfirmModal from '../components/ui/ConfirmModal.jsx';
import SubjectFormModal from '../components/notes/SubjectFormModal.jsx';
import { getInitials, TODAY_ISO } from '../data/sampleData.js';

function ProfilePage({
  profile,
  subjects,
  tasks,
  notes,
  events,
  onUpdateProfile,
  onCreateSubject,
  onDeleteSubject,
  onBackToLanding,
}) {
  const [form, setForm] = useState({
    fullName: profile.fullName,
    courseOrClass: profile.courseOrClass,
    dailyTaskGoal: String(profile.dailyTaskGoal),
  });
  const [errors, setErrors] = useState({});
  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);
  const [subjectToDelete, setSubjectToDelete] = useState(null);
  const [exportMessage, setExportMessage] = useState('');

  useEffect(() => {
    setForm({
      fullName: profile.fullName,
      courseOrClass: profile.courseOrClass,
      dailyTaskGoal: String(profile.dailyTaskGoal),
    });
  }, [profile]);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    const trimmedName = form.fullName.trim();
    const parsedGoal = Number(form.dailyTaskGoal);

    if (!trimmedName) {
      nextErrors.fullName = 'Please enter your name.';
    } else if (trimmedName.length > 60) {
      nextErrors.fullName = 'Please keep your name under 60 characters.';
    }

    if (!Number.isInteger(parsedGoal) || parsedGoal < 1 || parsedGoal > 25) {
      nextErrors.dailyTaskGoal = 'Daily goal must be a whole number between 1 and 25.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onUpdateProfile({
      fullName: trimmedName,
      courseOrClass: form.courseOrClass.trim(),
      dailyTaskGoal: parsedGoal,
    });
  }

  function handleExportData() {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'Student Productivity Hub',
      profile,
      subjects,
      tasks,
      notes,
      events,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `student-hub-backup-${TODAY_ISO}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setExportMessage(`Backup downloaded: student-hub-backup-${TODAY_ISO}.json`);
  }

  function handleConfirmDeleteSubject() {
    if (!subjectToDelete) return;
    onDeleteSubject(subjectToDelete.id);
    setSubjectToDelete(null);
  }

  return (
    <div className="space-y-6">
      {/* Avatar Summary Header */}
      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between md:p-6">
        <div className="flex items-center gap-4">
          <div
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-lg font-bold text-indigo-700 ring-2 ring-indigo-100"
          >
            {getInitials(profile.fullName)}
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              {profile.fullName}
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">
              {profile.courseOrClass || 'Student Workspace'} • {profile.email}
            </p>
          </div>
        </div>
        <Badge color="teal" className="self-start sm:self-center">
          {profile.studyStreakDays}-day streak
        </Badge>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Personal Info & Study Goal Form */}
        <Card
          title="Personal Info & Daily Goal"
          subtitle="Updates your TopBar initials, greeting, and Dashboard goal bar live"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="profile-name"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                Full Name <span className="text-rose-600">*</span>
              </label>
              <input
                id="profile-name"
                type="text"
                value={form.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.fullName
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-100'
                }`}
              />
              {errors.fullName && (
                <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="profile-course"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                Course / Class <span className="text-slate-400">(optional)</span>
              </label>
              <input
                id="profile-course"
                type="text"
                value={form.courseOrClass}
                onChange={(e) => handleChange('courseOrClass', e.target.value)}
                placeholder="e.g., B.Tech Year 1 or Class 12"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="profile-goal"
                  className="mb-1 block text-xs font-medium text-slate-700"
                >
                  Daily Task Goal (1–25)
                </label>
                <input
                  id="profile-goal"
                  type="number"
                  min={1}
                  max={25}
                  value={form.dailyTaskGoal}
                  onChange={(e) => handleChange('dailyTaskGoal', e.target.value)}
                  className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                    errors.dailyTaskGoal
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                      : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-100'
                  }`}
                />
                {errors.dailyTaskGoal && (
                  <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                    {errors.dailyTaskGoal}
                  </p>
                )}
              </div>

              <div>
                <span className="mb-1 block text-xs font-medium text-slate-700">
                  Theme
                </span>
                <div className="flex h-[38px] items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700">
                  <span>Light</span>
                  <Badge color="slate">Dark soon</Badge>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Button type="submit" size="sm">
                Save Changes
              </Button>
            </div>
          </form>
        </Card>

        {/* Manage Subjects */}
        <Card
          title="Manage Subjects"
          subtitle="Deleting a subject never deletes your tasks, notes, or events"
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsSubjectModalOpen(true)}
            >
              <FolderPlus className="h-4 w-4" aria-hidden="true" />
              Add
            </Button>
          }
        >
          {subjects.length === 0 ? (
            <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
              No subjects added yet. Click Add to create your first subject!
            </p>
          ) : (
            <ul className="space-y-2.5">
              {subjects.map((subject) => {
                const taskCount = tasks.filter((t) => t.subjectId === subject.id).length;
                const noteCount = notes.filter((n) => n.subjectId === subject.id).length;
                const eventCount = events.filter((e) => e.subjectId === subject.id).length;

                return (
                  <li
                    key={subject.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: subject.colorHex }}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {subject.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {taskCount} tasks • {noteCount} notes • {eventCount} events
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSubjectToDelete(subject)}
                      aria-label={`Delete subject "${subject.name}"`}
                      title="Delete subject"
                      className="cursor-pointer rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>

      {/* Account & Data Backup */}
      <Card
        title="Account & Data"
        subtitle="Download a free JSON backup copy anytime — real accounts arrive in Phase 5!"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={handleExportData}>
              <Download className="h-4 w-4" aria-hidden="true" />
              Export My Data (JSON)
            </Button>

            <Button variant="ghost" size="sm" disabled title="Available in Phase 5">
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              Change Password (Phase 5)
            </Button>
          </div>

          <Button variant="secondary" size="sm" onClick={onBackToLanding}>
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Exit to Landing
          </Button>
        </div>

        {exportMessage && (
          <p
            role="status"
            className="mt-3 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-xs font-medium text-green-800"
          >
            {exportMessage}
          </p>
        )}
      </Card>

      {/* Add Subject Modal */}
      <SubjectFormModal
        isOpen={isSubjectModalOpen}
        existingSubjects={subjects}
        onClose={() => setIsSubjectModalOpen(false)}
        onSave={(subjectData) => {
          onCreateSubject(subjectData);
          setIsSubjectModalOpen(false);
        }}
      />

      {/* Safe Delete Subject Confirmation */}
      <ConfirmModal
        isOpen={Boolean(subjectToDelete)}
        title="Delete this subject?"
        message={
          subjectToDelete
            ? `"${subjectToDelete.name}" will be removed from your subject list. Existing tasks, notes, and events will stay completely safe under No Subject!`
            : ''
        }
        confirmLabel="Delete Subject"
        onConfirm={handleConfirmDeleteSubject}
        onCancel={() => setSubjectToDelete(null)}
      />
    </div>
  );
}

export default ProfilePage;
