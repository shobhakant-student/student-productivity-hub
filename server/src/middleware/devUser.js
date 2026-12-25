import { pool } from '../config/db.js';

export const DEV_USER_EMAIL = 'student@example.com';

// Temporary Stage-B middleware: attaches our single local student account to req.userId.
// In Phase 5, we will replace this file with real Login / Authentication middleware!
export async function attachDevUser(req, res, next) {
  try {
    if (!pool) {
      return res.status(503).json({
        error: 'Database is not configured. Check server/.env.',
      });
    }

    const result = await pool.query(
      'SELECT id FROM users WHERE email = $1 LIMIT 1',
      [DEV_USER_EMAIL]
    );

    if (result.rows.length === 0) {
      return res.status(503).json({
        error: 'Local starter user not found. Run "npm run db:seed" inside server/.',
      });
    }

    req.userId = result.rows[0].id;
    return next();
  } catch (error) {
    return next(error);
  }
}
