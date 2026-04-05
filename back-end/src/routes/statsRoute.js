import express from 'express';
import { getUserStats, addCravingCount, addResistedCount, resetRecord } from '../controllers/statsControllers.js';
import checkAuth from '../middleware/checkAuth.js';

const statsRouter = express.Router();

statsRouter.get('/stats', checkAuth, getUserStats);
statsRouter.put('/stats/craving', checkAuth, addCravingCount);
statsRouter.put('/stats/resisted', checkAuth, addResistedCount);
statsRouter.put('/stats/reset', checkAuth, resetRecord)

export default statsRouter;