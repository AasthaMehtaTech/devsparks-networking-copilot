import express from 'express';
import { NetworkingService } from '../services/networking.js';

export const networkingRouter = express.Router();
const networkingService = new NetworkingService();

networkingRouter.get('/history/:userId', async (req, res) => {
  try {
    const history = await networkingService.getHistory(req.params.userId);
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

networkingRouter.post('/connection', async (req, res) => {
  try {
    const connection = await networkingService.recordConnection(req.body);
    res.json(connection);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
