import express from 'express';
import { getUserStats } from '../controllers/statsControllers.js';

const statsRouter = express.Router();

statsRouter.get('/stats/:id', getUserStats);

export default statsRouter;