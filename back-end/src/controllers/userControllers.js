import { validationResult } from "express-validator";
import * as userServices from "../services/userServices.js";
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";

const saltRounds = 10;

export async function getUser(req, res) {
    try {
        const userData = req.body;
        if (!userData) {
            return res.status(400).json({ message: "No data provided" });
        }
        const user = await userServices.getUser(userData);
        res.status(200).json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function createUser(req, res) {
    try {
        const result = validationResult(req);
        if (!result.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array().map(err => ({
                    field: err.path,
                    message: err.msg
                }))
            });
        }

        const { email, password } = req.body;

        const password_hash = await bcrypt.hash(password, saltRounds);
        const userData = { email: email, password: password_hash };

        const newUser = await userServices.createUser(userData);

        const token = jwt.sign(
            { email }, 'SECRET_KEY', { expiresIn: '24h' }
        );
        res.status(201).json({
            token: token,
            user: {
                id: newUser.id,
                email: newUser.email,
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function loginUser(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "No data provided" });
        }

        const user = await userServices.getUser({ email: email, password: password });
        if (!user) {
            return res.status(400).json([
                {
                    message: "This user does not exist"
                }
            ]);
        }

        console.log(user);

        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(400).json([
                {
                    message: "Password is incorrect"
                }
            ]);
        }

        const token = jwt.sign(
            { email }, "SECRET_KEY", { expiresIn: 60 }
        );

        res.status(200).json({
            token: token,
            user: {
                id: user.id,
                email: user.email
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}