import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { checkDatabaseConnection } from './config/db.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import apiRouter from './routes/api.js';
import authRouter from './routes/auth.js';

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// Allow only our frontend origin AND allow HttpOnly session cookies (credentials: true).
app.use(cors({ origin: CLIENT_URL, credentials: true }));

// Automatically parse incoming JSON request bodies into req.body.
app.use(express.json({ limit: '1mb' }));

// Health check route — quick way to verify both server and PostgreSQL status!
app.get('/api/health', async (_req, res) => {
  const dbStatus = await checkDatabaseConnection();
  res.status(200).json({
    status: 'ok',
    service: 'student-productivity-hub-api',
    database: dbStatus.ok ? 'connected' : 'not_connected',
    ...(dbStatus.ok
      ? { databaseTime: dbStatus.serverTime }
      : { databaseHint: dbStatus.message }),
  });
});

// Auth routes (register, login, logout, me, change-password)
app.use('/api/auth', authRouter);

// Protected REST API routes backed by PostgreSQL!
app.use('/api', apiRouter);

// Unknown routes & centralized error handling
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Student Productivity Hub API running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});
