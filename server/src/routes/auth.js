import express from 'express';
import { pool } from '../config/db.js';
import { requireAuth } from '../middleware/auth.js';
import {
  clearSessionCookie,
  hashPassword,
  setSessionCookie,
  verifyPassword,
} from '../utils/auth.js';
import { mapUser } from '../utils/mappers.js';

const router = express.Router();
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function asyncRoute(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

// POST /api/auth/register — creates a new private student account + starter subjects.
router.post(
  '/register',
  asyncRoute(async (req, res) => {
    const fullName = String(req.body.fullName ?? '').trim();
    const email = String(req.body.email ?? '').trim().toLowerCase();
    const password = String(req.body.password ?? '');
    const courseOrClass = String(req.body.courseOrClass ?? '').trim().slice(0, 100);

    if (!fullName || fullName.length > 60) {
      return res.status(400).json({ error: 'Please enter your full name (max 60 characters).' });
    }
    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters long.' });
    }

    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const passwordHash = await hashPassword(password);
    const client = await pool.connect();

    try {
      await client.query('BEGIN');
      const userRes = await client.query(
        `INSERT INTO users (full_name, email, password_hash, course_or_class, daily_task_goal)
         VALUES ($1, $2, $3, $4, 4)
         RETURNING id, full_name, email, course_or_class, daily_task_goal, theme_preference`,
        [fullName, email, passwordHash, courseOrClass]
      );
      const user = userRes.rows[0];

      // Give every brand-new student 4 calm starter subjects they can keep or edit!
      const starterSubjects = [
        ['Maths', '#4F46E5'],
        ['Science', '#0D9488'],
        ['Coding', '#2563EB'],
        ['English', '#D97706'],
      ];
      for (const [name, colorHex] of starterSubjects) {
        await client.query(
          'INSERT INTO subjects (user_id, name, color_hex) VALUES ($1, $2, $3)',
          [user.id, name, colorHex]
        );
      }

      await client.query('COMMIT');
      setSessionCookie(res, user.id);
      return res.status(201).json({ user: mapUser(user, 0) });
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  })
);

// POST /api/auth/login — verifies email + password safely (generic error stops email guessing!).
router.post(
  '/login',
  asyncRoute(async (req, res) => {
    const email = String(req.body.email ?? '').trim().toLowerCase();
    const password = String(req.body.password ?? '');

    if (!EMAIL_REGEX.test(email) || !password) {
      return res.status(400).json({ error: 'Please enter both email and password.' });
    }

    const result = await pool.query(
      `SELECT id, full_name, email, password_hash, course_or_class, daily_task_goal, theme_preference
       FROM users WHERE email = $1 LIMIT 1`,
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const user = result.rows[0];
    const isValid = await verifyPassword(password, user.password_hash);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    setSessionCookie(res, user.id);
    return res.json({ user: mapUser(user, 0) });
  })
);

// POST /api/auth/logout
router.post('/logout', (_req, res) => {
  clearSessionCookie(res);
  res.json({ ok: true });
});

// GET /api/auth/me — checks whether the current browser has a valid login session.
router.get(
  '/me',
  requireAuth,
  asyncRoute(async (req, res) => {
    const result = await pool.query(
      `SELECT id, full_name, email, course_or_class, daily_task_goal, theme_preference
       FROM users WHERE id = $1`,
      [req.userId]
    );
    res.json({ user: mapUser(result.rows[0], 0) });
  })
);

// POST /api/auth/change-password — requires valid current password!
router.post(
  '/change-password',
  requireAuth,
  asyncRoute(async (req, res) => {
    const currentPassword = String(req.body.currentPassword ?? '');
    const newPassword = String(req.body.newPassword ?? '');

    if (!currentPassword) {
      return res.status(400).json({ error: 'Please enter your current password.' });
    }
    if (newPassword.length < 8) {
      return res.status(400).json({ error: 'New password must be at least 8 characters long.' });
    }

    const result = await pool.query(
      'SELECT password_hash FROM users WHERE id = $1 LIMIT 1',
      [req.userId]
    );
    const valid = await verifyPassword(currentPassword, result.rows[0].password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Current password is incorrect.' });
    }

    const nextHash = await hashPassword(newPassword);
    await pool.query('UPDATE users SET password_hash = $1 WHERE id = $2', [
      nextHash,
      req.userId,
    ]);
    res.json({ ok: true, message: 'Password updated successfully!' });
  })
);

export default router;
