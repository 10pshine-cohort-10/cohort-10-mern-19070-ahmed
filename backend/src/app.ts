import express from 'express';
import pinoHttp from 'pino-http';
import healthRoutes from './routes/health.routes';
import authRoutes from './routes/auth.routes';
import notesRoutes from './routes/notes.routes';
import { logger } from './utils/logger';
import { errorMiddleware } from './middlewares/error.middleware';

const app = express();

app.use(express.json());
app.use(pinoHttp({ logger }));

app.use('/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);

// Global error handler (hamesha routes ke baad rakhna hai)
app.use(errorMiddleware);

export default app;