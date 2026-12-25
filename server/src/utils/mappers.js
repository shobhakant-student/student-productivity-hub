// Maps PostgreSQL snake_case rows into clean camelCase objects for our React frontend.

export function calculateStreakDays(completedDates) {
  const unique = new Set(completedDates.filter(Boolean));
  if (unique.size === 0) return 0;

  const cursor = new Date();
  const toIso = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  // Allow streak to stay alive if the student hasn't completed today's first task yet.
  if (!unique.has(toIso(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (unique.has(toIso(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function mapUser(row, studyStreakDays = 0) {
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    courseOrClass: row.course_or_class || '',
    dailyTaskGoal: row.daily_task_goal,
    themePreference: row.theme_preference,
    studyStreakDays,
  };
}

export function mapSubject(row) {
  return {
    id: row.id,
    name: row.name,
    colorHex: row.color_hex,
  };
}

export function mapTask(row) {
  return {
    id: row.id,
    subjectId: row.subject_id,
    title: row.title,
    description: row.description || '',
    priority: row.priority,
    status: row.status,
    dueDate: row.due_date || null,
    completedAt: row.completed_date || null,
  };
}

export function mapNote(row) {
  return {
    id: row.id,
    subjectId: row.subject_id,
    chapter: row.chapter || '',
    title: row.title,
    content: row.content,
    isPinned: Boolean(row.is_pinned),
    updatedAt: row.updated_date,
  };
}

export function mapEvent(row) {
  return {
    id: row.id,
    subjectId: row.subject_id,
    title: row.title,
    description: row.description || '',
    eventType: row.event_type,
    date: row.event_date,
    timeLabel: row.time_label || 'All day',
  };
}
