import express from 'express';
import { body } from "express-validator";
import { getUser, createUser } from '../controllers/userControllers.js';

const userRouter = express.Router();

userRouter.get('/user', getUser);
userRouter.post('/user/register',
    body('email').isEmail().notEmpty().escape(),
    body('password').isLength({ min: 6 }).notEmpty().escape(),
    createUser
);

export default userRouter;