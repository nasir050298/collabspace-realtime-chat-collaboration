import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import http from 'http';
import { Server } from 'socket.io';
import authRoutes from './routes/authRoutes.js';
import workspaceRoutes from './routes/workspaceRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import { setupSockets } from './sockets/index.js';

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

const io = new Server(server, { cors: { origin: [FRONTEND_URL, 'http://localhost:5174'], credentials: true } });
setupSockets(io);

app.use(cors({ origin: [FRONTEND_URL, 'http://localhost:5174'], credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));

app.get('/api/health', (req, res) => res.json({ success: true, message: 'CollabSpace API is running' }));
app.use('/api/auth', authRoutes);
app.use('/api/workspaces', workspaceRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(res.statusCode === 200 ? 500 : res.statusCode).json({ success: false, message: err.message || 'Server error' });
});

server.listen(PORT, () => console.log(`CollabSpace backend running on http://localhost:${PORT}`));
