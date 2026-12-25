import { pool } from '../config/db.js';
import { DEV_USER_EMAIL } from '../middleware/devUser.js';

function getRelativeDate(daysFromToday) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

async function seedDatabase() {
  if (!pool) {
    console.error('ERROR: DATABASE_URL is missing in server/.env.');
    process.exit(1);
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Create default local student user if not already present (idempotent!).
    const userRes = await client.query(
      `INSERT INTO users (full_name, email, password_hash, course_or_class, daily_task_goal)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (email) DO UPDATE SET email = EXCLUDED.email
       RETURNING id`,
      [
        'Shobhakant Pandey',
        DEV_USER_EMAIL,
        'LOCAL_DEV_NO_LOGIN_YET',
        'Self-Learner • Full-Stack Web Dev',
        4,
      ]
    );
    const userId = userRes.rows[0].id;

    // 2. Seed starter subjects only if this student has zero subjects yet.
    const existingSubjects = await client.query(
      'SELECT COUNT(*)::int AS count FROM subjects WHERE user_id = $1',
      [userId]
    );

    if (existingSubjects.rows[0].count === 0) {
      const subjectDefs = [
        ['Maths', '#4F46E5'],
        ['Science', '#0D9488'],
        ['Coding', '#2563EB'],
        ['English', '#D97706'],
      ];

      const subjectIds = {};
      for (const [name, colorHex] of subjectDefs) {
        const res = await client.query(
          `INSERT INTO subjects (user_id, name, color_hex)
           VALUES ($1, $2, $3)
           RETURNING id`,
          [userId, name, colorHex]
        );
        subjectIds[name] = res.rows[0].id;
      }

      const today = getRelativeDate(0);
      const yesterday = getRelativeDate(-1);
      const twoDaysAgo = getRelativeDate(-2);

      // 3. Seed starter tasks
      const taskDefs = [
        ['Maths', 'Solve Algebra Exercise 4.2', 'Complete questions 1 to 10 in notebook.', 'high', 'pending', today, null],
        ['Coding', 'Review React useState notes', 'Practice building one small counter and toggle.', 'medium', 'completed', today, `${today}T12:00:00Z`],
        ['Science', 'Draw plant cell diagram', 'Label nucleus, cell wall, and mitochondria.', 'medium', 'completed', today, `${today}T12:00:00Z`],
        ['English', 'Draft essay outline on Time Management', 'Write intro hook + 3 main bullet points.', 'low', 'pending', getRelativeDate(1), null],
        ['Maths', 'Revise Quadratic Formula sheet', 'Memorize discriminant rules for unit test.', 'high', 'pending', getRelativeDate(2), null],
        ['Coding', 'Save full-stack checkpoint to Git', 'Practice clean commit messages.', 'low', 'completed', yesterday, `${yesterday}T12:00:00Z`],
        ['Science', 'Read Chemistry Chapter 2 summary', 'Highlight key definitions before lab.', 'medium', 'completed', twoDaysAgo, `${twoDaysAgo}T12:00:00Z`],
      ];

      for (const [subj, title, desc, priority, status, dueDate, completedAt] of taskDefs) {
        await client.query(
          `INSERT INTO tasks (user_id, subject_id, title, description, priority, status, due_date, completed_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
          [userId, subjectIds[subj], title, desc, priority, status, dueDate, completedAt]
        );
      }

      // 4. Seed starter notes (with optional chapter labels!)
      const noteDefs = [
        ['Maths', 'Ch 4: Quadratics', 'Quadratic Formula Sheet', 'x = (-b ± √(b² - 4ac)) / 2a. Discriminant D = b² - 4ac tells root nature.', true],
        ['Coding', 'React Basics', 'React Props vs State', 'Props come from parent (read-only). State is local memory that updates the screen.', true],
        ['Science', 'Laws of Motion', 'Newton’s Three Laws', '1st: Inertia. 2nd: F = m × a. 3rd: Every action has an equal and opposite reaction.', false],
        ['English', 'Writing Skills', 'Essay Structure Template', 'Hook → Thesis → 3 Body Paragraphs (Claim + Example) → Short Conclusion.', false],
      ];

      for (const [subj, chapter, title, content, isPinned] of noteDefs) {
        await client.query(
          `INSERT INTO notes (user_id, subject_id, chapter, title, content, is_pinned)
           VALUES ($1, $2, $3, $4, $5, $6)`,
          [userId, subjectIds[subj], chapter, title, content, isPinned]
        );
      }

      // 5. Seed starter calendar events
      const eventDefs = [
        ['Maths', 'Maths Unit Test (Ch 3 & 4)', 'exam', getRelativeDate(3), '9:00 AM', 'Chapters 3 and 4'],
        ['Coding', 'Mini Project Milestone Check', 'assignment', getRelativeDate(5), '6:00 PM', 'Review Express API endpoints'],
        ['Science', 'Biology Lab Preparation', 'study', getRelativeDate(7), '4:30 PM', 'Bring lab manual'],
        ['English', 'Time Management Essay Due', 'assignment', getRelativeDate(9), '11:59 PM', 'Final polished draft'],
      ];

      for (const [subj, title, eventType, date, timeLabel, description] of eventDefs) {
        await client.query(
          `INSERT INTO calendar_events (user_id, subject_id, title, event_type, start_time, time_label, description)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [userId, subjectIds[subj], title, eventType, `${date}T12:00:00Z`, timeLabel, description]
        );
      }

      console.log('SUCCESS: Seeded local student profile, 4 subjects, 7 tasks, 4 notes, and 4 events!');
    } else {
      console.log('INFO: Database already has starter data — skipped duplicate seeding.');
    }

    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('ERROR seeding database:', error.message);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

seedDatabase();
