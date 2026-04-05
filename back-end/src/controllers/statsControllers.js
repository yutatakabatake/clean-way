import * as statsServices from "../services/statsServices.js";

export async function getUserStats(req, res) {
    try {
        const userId = req.user.id;
        const userStats = await statsServices.getUserStats(userId);
        res.status(201).json(userStats);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function addCravingCount(req, res) {
    try {
        const userId = req.user.id;
        const updatedStats = await statsServices.addCravingCount(userId);
        res.status(201).json(updatedStats);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function addResistedCount(req, res) {
    try {
        const userId = req.user.id;
        const updatedStats = await statsServices.addResistedCount(userId);
        res.status(201).json(updatedStats);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function resetRecord(req, res) {
    try {
        const userId = req.user.id;
        const updatedStats = await statsServices.resetRecord(userId);
        res.status(201).json(updatedStats);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}