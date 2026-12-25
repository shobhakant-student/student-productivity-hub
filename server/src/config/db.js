import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

// A Pool keeps reusable database connections open so API requests stay fast.
const useSsl =
  process.env.DATABASE_SSL === 'true' ||
  (process.env.DATABASE_URL || '').includes('sslmode=require');

export const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ...(useSsl ? { ssl: { rejectUnauthorized: false } } : {}),
    })
  : null;

export async function checkDatabaseConnection() {
  if (!pool) {
    return { ok: false, message: 'DATABASE_URL is not set in server/.env yet.' };
  }

  try {
    const result = await pool.query('SELECT NOW() AS server_time');
    return { ok: true, serverTime: result.rows[0].server_time };
  } catch (error) {
    return { ok: false, message: error.message };
  }
}
