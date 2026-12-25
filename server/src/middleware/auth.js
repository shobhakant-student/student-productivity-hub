import { pool } from '../config/db.js';
import { getSessionTokenFromRequest, verifySessionToken } from '../utils/auth.js';

// Authentication gatekeeper: verifies HttpOnly signed session cookie and attaches req.userId.
export async function requireAuth(req, res, next) {
  try {
    const token = getSessionTokenFromRequest(req);
    const payload = verifySessionToken(token);
    if (!payload) {
      return res.status(401).json({ error: 'Please log in to continue.' });
    }

    const result = await pool.query('SELECT id FROM users WHERE id = $1 LIMIT 1', [
      payload.userId,
    ]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Session is no longer valid. Please log in again.' });
    }

    req.userId = result.rows[0].id;
    return next();
  } catch (error) {
    return next(error);
  }
}
