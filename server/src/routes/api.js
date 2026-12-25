import express from 'express';
import { pool } from '../config/db.js';
import { requireAuth } from '../middleware/auth.js';
import {
  calculateStreakDays,
  mapEvent,
  mapNote,
  mapSubject,
  mapTask,
  mapUser,
} from '../utils/mappers.js';

const router = express.Router();

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const HEX_COLOR_REGEX = /^#[0-9a-f]{6}$/i;
const VALID_PRIORITIES = new Set(['low', 'medium', 'high']);
const VALID_STATUSES = new Set(['pending', 'completed']);
const VALID_EVENT_TYPES = new Set(['exam', 'assignment', 'study', 'class', 'other']);

function isUuid(value) {
  return typeof value === 'string' && UUID_REGEX.test(value);
}

function badRequest(res, message) {
  return res.status(400).json({ error: message });
}

function asyncRoute(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

// Verify optional subjectId actually belongs to this student (prevents cross-user links!).
async function validateSubjectOwnership(userId, subjectId) {
  if (!subjectId) return { ok: true, value: null };
  if (!isUuid(subjectId)) return { ok: false, error: 'Invalid subject ID.' };
  const result = await pool.query(
    'SELECT id FROM subjects WHERE id = $1 AND user_id = $2',
    [subjectId, userId]
  );
  if (result.rows.length === 0) {
    return { ok: false, error: 'Selected subject was not found.' };
  }
  return { ok: true, value: subjectId };
}

// Protect every workspace route — only the logged-in student can access their own data!
router.use(requireAuth);

const TASK_SELECT = `
  SELECT id, subject_id, title, description, priority, status,
         to_char(due_date, 'YYYY-MM-DD') AS due_date,
         to_char(completed_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS completed_date
  FROM tasks
`;

const NOTE_SELECT = `
  SELECT id, subject_id, chapter, title, content, is_pinned,
         to_char(updated_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS updated_date
  FROM notes
`;

const EVENT_SELECT = `
  SELECT id, subject_id, title, description, event_type, time_label,
         to_char(start_time AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS event_date
  FROM calendar_events
`;

// GET /api/bootstrap — loads the whole workspace cleanly in one fast round-trip!
router.get(
  '/bootstrap',
  asyncRoute(async (req, res) => {
    const [userRes, subjectsRes, tasksRes, notesRes, eventsRes] = await Promise.all([
      pool.query(
        `SELECT id, full_name, email, course_or_class, daily_task_goal, theme_preference
         FROM users WHERE id = $1`,
        [req.userId]
      ),
      pool.query(
        'SELECT id, name, color_hex FROM subjects WHERE user_id = $1 ORDER BY created_at ASC',
        [req.userId]
      ),
      pool.query(`${TASK_SELECT} WHERE user_id = $1 ORDER BY created_at DESC`, [req.userId]),
      pool.query(`${NOTE_SELECT} WHERE user_id = $1 ORDER BY updated_at DESC`, [req.userId]),
      pool.query(`${EVENT_SELECT} WHERE user_id = $1 ORDER BY start_time ASC`, [req.userId]),
    ]);

    const tasks = tasksRes.rows.map(mapTask);
    const completedDates = tasks
      .filter((t) => t.status === 'completed' && t.completedAt)
      .map((t) => t.completedAt);

    res.json({
      profile: mapUser(userRes.rows[0], calculateStreakDays(completedDates)),
      subjects: subjectsRes.rows.map(mapSubject),
      tasks,
      notes: notesRes.rows.map(mapNote),
      events: eventsRes.rows.map(mapEvent),
    });
  })
);

// PATCH /api/profile
router.patch(
  '/profile',
  asyncRoute(async (req, res) => {
    const fullName = String(req.body.fullName ?? '').trim();
    const courseOrClass = String(req.body.courseOrClass ?? '').trim();
    const dailyTaskGoal = Number(req.body.dailyTaskGoal);

    if (!fullName || fullName.length > 60) {
      return badRequest(res, 'Full name is required (max 60 characters).');
    }
    if (!Number.isInteger(dailyTaskGoal) || dailyTaskGoal < 1 || dailyTaskGoal > 25) {
      return badRequest(res, 'Daily task goal must be a whole number between 1 and 25.');
    }

    const updated = await pool.query(
      `UPDATE users
       SET full_name = $1, course_or_class = $2, daily_task_goal = $3
       WHERE id = $4
       RETURNING id, full_name, email, course_or_class, daily_task_goal, theme_preference`,
      [fullName, courseOrClass.slice(0, 100), dailyTaskGoal, req.userId]
    );

    const streakRes = await pool.query(
      `SELECT to_char(completed_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS completed_date
       FROM tasks WHERE user_id = $1 AND status = 'completed' AND completed_at IS NOT NULL`,
      [req.userId]
    );
    const streak = calculateStreakDays(streakRes.rows.map((r) => r.completed_date));

    res.json(mapUser(updated.rows[0], streak));
  })
);

// Subjects CRUD
router.post(
  '/subjects',
  asyncRoute(async (req, res) => {
    const name = String(req.body.name ?? '').trim();
    const colorHex = String(req.body.colorHex ?? '#4F46E5').trim();

    if (!name || name.length > 40) {
      return badRequest(res, 'Subject name is required (max 40 characters).');
    }
    if (!HEX_COLOR_REGEX.test(colorHex)) {
      return badRequest(res, 'Color must be a valid hex value like #4F46E5.');
    }

    const duplicate = await pool.query(
      'SELECT id FROM subjects WHERE user_id = $1 AND LOWER(name) = LOWER($2)',
      [req.userId, name]
    );
    if (duplicate.rows.length > 0) {
      return res.status(409).json({ error: `"${name}" already exists.` });
    }

    const result = await pool.query(
      `INSERT INTO subjects (user_id, name, color_hex)
       VALUES ($1, $2, $3)
       RETURNING id, name, color_hex`,
      [req.userId, name, colorHex]
    );
    res.status(201).json(mapSubject(result.rows[0]));
  })
);

router.delete(
  '/subjects/:id',
  asyncRoute(async (req, res) => {
    if (!isUuid(req.params.id)) return badRequest(res, 'Invalid subject ID.');
    const result = await pool.query(
      'DELETE FROM subjects WHERE id = $1 AND user_id = $2 RETURNING id',
      [req.params.id, req.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Subject not found.' });
    }
    res.json({ deletedId: result.rows[0].id });
  })
);

// Tasks CRUD
router.post(
  '/tasks',
  asyncRoute(async (req, res) => {
    const title = String(req.body.title ?? '').trim();
    const description = String(req.body.description ?? '').trim();
    const priority = req.body.priority || 'medium';
    const dueDate = req.body.dueDate || null;

    if (!title || title.length > 120) {
      return badRequest(res, 'Task title is required (max 120 characters).');
    }
    if (!VALID_PRIORITIES.has(priority)) {
      return badRequest(res, 'Priority must be low, medium, or high.');
    }
    if (dueDate && !DATE_REGEX.test(dueDate)) {
      return badRequest(res, 'Due date must use YYYY-MM-DD format.');
    }

    const subj = await validateSubjectOwnership(req.userId, req.body.subjectId);
    if (!subj.ok) return badRequest(res, subj.error);

    const inserted = await pool.query(
      `INSERT INTO tasks (user_id, subject_id, title, description, priority, status, due_date)
       VALUES ($1, $2, $3, $4, $5, 'pending', $6)
       RETURNING id, subject_id, title, description, priority, status,
                 to_char(due_date, 'YYYY-MM-DD') AS due_date,
                 to_char(completed_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS completed_date`,
      [req.userId, subj.value, title, description, priority, dueDate]
    );
    res.status(201).json(mapTask(inserted.rows[0]));
  })
);

router.patch(
  '/tasks/:id',
  asyncRoute(async (req, res) => {
    if (!isUuid(req.params.id)) return badRequest(res, 'Invalid task ID.');

    const existing = await pool.query(
      `${TASK_SELECT} WHERE id = $1 AND user_id = $2`,
      [req.params.id, req.userId]
    );
    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found.' });
    }
    const current = existing.rows[0];

    const title = req.body.title !== undefined ? String(req.body.title).trim() : current.title;
    const description =
      req.body.description !== undefined ? String(req.body.description).trim() : current.description;
    const priority = req.body.priority !== undefined ? req.body.priority : current.priority;
    const status = req.body.status !== undefined ? req.body.status : current.status;
    const dueDate = req.body.dueDate !== undefined ? req.body.dueDate || null : current.due_date;

    if (!title || title.length > 120) {
      return badRequest(res, 'Task title is required (max 120 characters).');
    }
    if (!VALID_PRIORITIES.has(priority)) {
      return badRequest(res, 'Priority must be low, medium, or high.');
    }
    if (!VALID_STATUSES.has(status)) {
      return badRequest(res, 'Status must be pending or completed.');
    }
    if (dueDate && !DATE_REGEX.test(dueDate)) {
      return badRequest(res, 'Due date must use YYYY-MM-DD format.');
    }

    const subjInput = req.body.subjectId !== undefined ? req.body.subjectId : current.subject_id;
    const subj = await validateSubjectOwnership(req.userId, subjInput);
    if (!subj.ok) return badRequest(res, subj.error);

    let completedAtIso = null;
    if (status === 'completed') {
      if (current.status === 'completed' && current.completed_date) {
        completedAtIso = `${current.completed_date}T12:00:00Z`;
      } else {
        const now = new Date();
        const todayUtc = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
        completedAtIso = req.body.completedAt && DATE_REGEX.test(req.body.completedAt)
          ? `${req.body.completedAt}T12:00:00Z`
          : `${todayUtc}T12:00:00Z`;
      }
    }

    const updated = await pool.query(
      `UPDATE tasks
       SET subject_id = $1, title = $2, description = $3, priority = $4,
           status = $5, due_date = $6, completed_at = $7, updated_at = NOW()
       WHERE id = $8 AND user_id = $9
       RETURNING id, subject_id, title, description, priority, status,
                 to_char(due_date, 'YYYY-MM-DD') AS due_date,
                 to_char(completed_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS completed_date`,
      [subj.value, title, description, priority, status, dueDate, completedAtIso, req.params.id, req.userId]
    );
    res.json(mapTask(updated.rows[0]));
  })
);

router.delete(
  '/tasks/:id',
  asyncRoute(async (req, res) => {
    if (!isUuid(req.params.id)) return badRequest(res, 'Invalid task ID.');
    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING id',
      [req.params.id, req.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found.' });
    }
    res.json({ deletedId: result.rows[0].id });
  })
);

// Notes CRUD
router.post(
  '/notes',
  asyncRoute(async (req, res) => {
    const title = String(req.body.title ?? '').trim();
    const content = String(req.body.content ?? '').trim();
    const chapter = String(req.body.chapter ?? '').trim().slice(0, 80);
    const isPinned = Boolean(req.body.isPinned);

    if (!title || title.length > 120) {
      return badRequest(res, 'Note title is required (max 120 characters).');
    }
    if (!content) {
      return badRequest(res, 'Note content is required.');
    }

    const subj = await validateSubjectOwnership(req.userId, req.body.subjectId);
    if (!subj.ok) return badRequest(res, subj.error);

    const inserted = await pool.query(
      `INSERT INTO notes (user_id, subject_id, chapter, title, content, is_pinned)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, subject_id, chapter, title, content, is_pinned,
                 to_char(updated_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS updated_date`,
      [req.userId, subj.value, chapter, title, content, isPinned]
    );
    res.status(201).json(mapNote(inserted.rows[0]));
  })
);

router.patch(
  '/notes/:id',
  asyncRoute(async (req, res) => {
    if (!isUuid(req.params.id)) return badRequest(res, 'Invalid note ID.');

    const existing = await pool.query(
      `${NOTE_SELECT} WHERE id = $1 AND user_id = $2`,
      [req.params.id, req.userId]
    );
    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Note not found.' });
    }
    const current = existing.rows[0];

    const title = req.body.title !== undefined ? String(req.body.title).trim() : current.title;
    const content = req.body.content !== undefined ? String(req.body.content).trim() : current.content;
    const chapter =
      req.body.chapter !== undefined ? String(req.body.chapter).trim().slice(0, 80) : current.chapter;
    const isPinned = req.body.isPinned !== undefined ? Boolean(req.body.isPinned) : current.is_pinned;

    if (!title || title.length > 120) {
      return badRequest(res, 'Note title is required (max 120 characters).');
    }
    if (!content) {
      return badRequest(res, 'Note content is required.');
    }

    const subjInput = req.body.subjectId !== undefined ? req.body.subjectId : current.subject_id;
    const subj = await validateSubjectOwnership(req.userId, subjInput);
    if (!subj.ok) return badRequest(res, subj.error);

    const updated = await pool.query(
      `UPDATE notes
       SET subject_id = $1, chapter = $2, title = $3, content = $4,
           is_pinned = $5, updated_at = NOW()
       WHERE id = $6 AND user_id = $7
       RETURNING id, subject_id, chapter, title, content, is_pinned,
                 to_char(updated_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS updated_date`,
      [subj.value, chapter, title, content, isPinned, req.params.id, req.userId]
    );
    res.json(mapNote(updated.rows[0]));
  })
);

router.delete(
  '/notes/:id',
  asyncRoute(async (req, res) => {
    if (!isUuid(req.params.id)) return badRequest(res, 'Invalid note ID.');
    const result = await pool.query(
      'DELETE FROM notes WHERE id = $1 AND user_id = $2 RETURNING id',
      [req.params.id, req.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Note not found.' });
    }
    res.json({ deletedId: result.rows[0].id });
  })
);

// Calendar Events CRUD
router.post(
  '/events',
  asyncRoute(async (req, res) => {
    const title = String(req.body.title ?? '').trim();
    const description = String(req.body.description ?? '').trim();
    const eventType = req.body.eventType || 'study';
    const date = req.body.date;
    const timeLabel = String(req.body.timeLabel ?? 'All day').trim() || 'All day';

    if (!title || title.length > 100) {
      return badRequest(res, 'Event title is required (max 100 characters).');
    }
    if (!VALID_EVENT_TYPES.has(eventType)) {
      return badRequest(res, 'Invalid event type.');
    }
    if (!date || !DATE_REGEX.test(date)) {
      return badRequest(res, 'Event date must use YYYY-MM-DD format.');
    }

    const subj = await validateSubjectOwnership(req.userId, req.body.subjectId);
    if (!subj.ok) return badRequest(res, subj.error);

    const inserted = await pool.query(
      `INSERT INTO calendar_events (user_id, subject_id, title, description, event_type, start_time, time_label)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, subject_id, title, description, event_type, time_label,
                 to_char(start_time AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS event_date`,
      [req.userId, subj.value, title, description, eventType, `${date}T12:00:00Z`, timeLabel]
    );
    res.status(201).json(mapEvent(inserted.rows[0]));
  })
);

router.patch(
  '/events/:id',
  asyncRoute(async (req, res) => {
    if (!isUuid(req.params.id)) return badRequest(res, 'Invalid event ID.');

    const existing = await pool.query(
      `${EVENT_SELECT} WHERE id = $1 AND user_id = $2`,
      [req.params.id, req.userId]
    );
    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Event not found.' });
    }
    const current = existing.rows[0];

    const title = req.body.title !== undefined ? String(req.body.title).trim() : current.title;
    const description =
      req.body.description !== undefined ? String(req.body.description).trim() : current.description;
    const eventType = req.body.eventType !== undefined ? req.body.eventType : current.event_type;
    const date = req.body.date !== undefined ? req.body.date : current.event_date;
    const timeLabel =
      req.body.timeLabel !== undefined
        ? String(req.body.timeLabel).trim() || 'All day'
        : current.time_label;

    if (!title || title.length > 100) {
      return badRequest(res, 'Event title is required (max 100 characters).');
    }
    if (!VALID_EVENT_TYPES.has(eventType)) {
      return badRequest(res, 'Invalid event type.');
    }
    if (!date || !DATE_REGEX.test(date)) {
      return badRequest(res, 'Event date must use YYYY-MM-DD format.');
    }

    const subjInput = req.body.subjectId !== undefined ? req.body.subjectId : current.subject_id;
    const subj = await validateSubjectOwnership(req.userId, subjInput);
    if (!subj.ok) return badRequest(res, subj.error);

    const updated = await pool.query(
      `UPDATE calendar_events
       SET subject_id = $1, title = $2, description = $3, event_type = $4,
           start_time = $5, time_label = $6
       WHERE id = $7 AND user_id = $8
       RETURNING id, subject_id, title, description, event_type, time_label,
                 to_char(start_time AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS event_date`,
      [subj.value, title, description, eventType, `${date}T12:00:00Z`, timeLabel, req.params.id, req.userId]
    );
    res.json(mapEvent(updated.rows[0]));
  })
);

router.delete(
  '/events/:id',
  asyncRoute(async (req, res) => {
    if (!isUuid(req.params.id)) return badRequest(res, 'Invalid event ID.');
    const result = await pool.query(
      'DELETE FROM calendar_events WHERE id = $1 AND user_id = $2 RETURNING id',
      [req.params.id, req.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Event not found.' });
    }
    res.json({ deletedId: result.rows[0].id });
  })
);

export default router;
