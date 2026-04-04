import express from 'express';
import { body } from "express-validator";
import { createUser, loginUser } from '../controllers/userControllers.js';

const userRouter = express.Router();

userRouter.post('/user/register',
    body('email').isEmail().notEmpty().escape(),
    body('password').isLength({ min: 6 }).notEmpty().escape(),
    createUser
);
userRouter.post('/user/login', loginUser);

export default userRouter;