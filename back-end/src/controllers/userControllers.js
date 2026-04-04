import { validationResult } from "express-validator";
import * as userServices from "../services/userServices.js";
import bcrypt from 'bcrypt';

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

        const email = req.body.email;
        const password = req.body.password;

        const password_hash = await bcrypt.hash(password, saltRounds);
        const userData = { email: email, password: password_hash };

        const newUser = await userServices.createUser(userData);
        res.status(201).json(newUser);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}