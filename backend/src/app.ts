import express from 'express';
import healthRoutes from './routes/health.routes';
import authRoutes from './routes/auth.routes';
import notesRoutes from './routes/notes.routes';

const app = express();

app.use(express.json());
app.use('/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);


export default app;
