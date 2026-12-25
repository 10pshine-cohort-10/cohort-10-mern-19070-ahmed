import express from 'express';
import healthRoutes from './routes/health.routes';

const app = express();

app.use(express.json());
app.use('/health', healthRoutes);

import authRoutes from './routes/auth.routes';

// baqi middlewares aur healthRoutes ke neechay:
app.use('/api/auth', authRoutes);

export default app;