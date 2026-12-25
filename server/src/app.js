import cors from 'cors';
import express from 'express';
import { checkDatabaseConnection } from './config/db.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import apiRouter from './routes/api.js';
import authRouter from './routes/auth.js';

// Factory function makes automated API testing super clean (starts on ephemeral port!).
export function createApp() {
  const app = express();
  const CLIENT_URL = (process.env.CLIENT_URL || 'http://localhost:5173').replace(/\/$/, '');

  // Trust cloud hosting HTTPS proxy headers (needed for Secure cookies on Render, etc.).
  app.set('trust proxy', 1);

  app.use(cors({ origin: CLIENT_URL, credentials: true }));
  app.use(express.json({ limit: '1mb' }));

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

  app.use('/api/auth', authRouter);
  app.use('/api', apiRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
