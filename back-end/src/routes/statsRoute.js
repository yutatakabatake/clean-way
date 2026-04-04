import express from 'express';
import { getUserStats, addCravingCount, addResistedCount } from '../controllers/statsControllers.js';
import checkAuth from '../middleware/checkAuth.js';

const statsRouter = express.Router();

statsRouter.get('/stats', checkAuth, getUserStats);
statsRouter.post('/stats/craving', checkAuth, addCravingCount);
statsRouter.post('/stats/resisted', checkAuth, addResistedCount);

export default statsRouter;