import express from 'express';
import { ProfileService } from '../services/profile.js';

export const profileRouter = express.Router();
const profileService = new ProfileService();

profileRouter.post('/', async (req, res) => {
  try {
    const profile = await profileService.createProfile(req.body);
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

profileRouter.get('/:userId', async (req, res) => {
  try {
    const profile = await profileService.getProfile(req.params.userId);
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
