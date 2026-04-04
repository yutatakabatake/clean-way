import express from 'express';
import { getUserStats, addCravingCount } from '../controllers/statsControllers.js';
import checkAuth from '../middleware/checkAuth.js';

const statsRouter = express.Router();

statsRouter.get('/stats', checkAuth, getUserStats);
statsRouter.post('/stats/craving', checkAuth, addCravingCount);

export default statsRouter;