import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { agentRouter } from './routes/agent.js';
import { profileRouter } from './routes/profile.js';
import { networkingRouter } from './routes/networking.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/agent', agentRouter);
app.use('/api/profile', profileRouter);
app.use('/api/networking', networkingRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'DevSparks Networking Copilot' });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});
