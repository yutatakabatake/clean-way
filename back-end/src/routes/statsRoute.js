import express from 'express';
import { getUserStats } from '../controllers/statsControllers.js';
import checkAuth from '../middleware/checkAuth.js';

const statsRouter = express.Router();

statsRouter.get('/stats/:id', checkAuth, getUserStats);

export default statsRouter;