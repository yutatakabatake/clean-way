import * as userServices from "../services/userServices.js";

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