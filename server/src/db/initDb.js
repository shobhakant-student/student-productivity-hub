import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pool } from '../config/db.js';

const currentDir = dirname(fileURLToPath(import.meta.url));
const schemaPath = join(currentDir, 'schema.sql');

async function initializeDatabase() {
  if (!pool) {
    console.error('ERROR: DATABASE_URL is missing. Copy server/.env.example to server/.env and add your PostgreSQL URL first.');
    process.exit(1);
  }

  try {
    const sql = await readFile(schemaPath, 'utf8');
    await pool.query(sql);
    console.log('SUCCESS: All Student Productivity Hub tables and indexes are ready!');
  } catch (error) {
    console.error('ERROR initializing database:', error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

initializeDatabase();
