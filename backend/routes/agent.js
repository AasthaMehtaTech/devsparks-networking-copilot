import express from 'express';
import { AgentOrchestrator } from '../agent/orchestrator.js';

export const agentRouter = express.Router();
const orchestrator = new AgentOrchestrator();

agentRouter.post('/chat', async (req, res) => {
  try {
    const { message, userId, context } = req.body;
    const response = await orchestrator.processMessage(message, userId, context);
    res.json(response);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

agentRouter.post('/recommend', async (req, res) => {
  try {
    const { userId, profile } = req.body;
    const recommendations = await orchestrator.generateRecommendations(userId, profile);
    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
