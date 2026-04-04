import { validationResult } from "express-validator";
import * as userServices from "../services/userServices.js";
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
import Redis from 'ioredis';

const saltRounds = 10;
const COOKIE_OPTIONS = {
    httpOnly: true, // JSからアクセス不可
    secure: process.env.NODE_ENV === "production", // HTTPSのみ
    sameSite: "lax", // CSRF対策
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7日間
};
const redis = new Redis();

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
            { email }, 'ACCESS_SECRET_KEY', { expiresIn: '24h' }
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

        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(400).json([
                {
                    message: "Password is incorrect"
                }
            ]);
        }

        const payload = { id: user.id, email: user.email };
        // short life
        const accessToken = jwt.sign(
            payload,
            "ACCESS_SECRET_KEY",
            { expiresIn: '15m' }
        );
        // long life
        const refreshToken = jwt.sign(
            payload,
            "REFRESH_SECRET_KEY",
            { expiresIn: '7d' }
        );

        // RedisにRTまたはセッション状態を保存する処理をここに挟む
        await redis.set(
            `refresh_token:${user.id}`,
            refreshToken,
            "EX",
            7 * 24 * 60 * 60
        );

        // レスポンス設定
        // RTはHttpOnly Cookieへ
        res.cookie("refreshToken", refreshToken, COOKIE_OPTIONS);

        res.status(200).json({
            accessToken: accessToken,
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

export async function refreshAccessToken(req, res) {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({ message: "No refresh token provided" });
    }

    try {
        // Refresh Tokenを検証
        const decoded = jwt.verify(refreshToken, "REFRESH_SECRET_KEY");

        // Redis上のRT有効性チェック
        const storedToken = await redis.get(`refresh_token:${decoded.id}`);
        if (storedToken !== refreshToken) throw new Error('Invalid Token');

        //  有効なら、新しい Access Token を発行
        const newAccessToken = jwt.sign(
            { id: decoded.id, email: decoded.email },
            "ACCESS_SECRET_KEY",
            { expiresIn: '15m' }
        );

        res.json({ accessToken: newAccessToken });
    } catch (error) {
        console.error(error);
        return res.status(403).json({ message: "Invalid refresh token" });

    }
}