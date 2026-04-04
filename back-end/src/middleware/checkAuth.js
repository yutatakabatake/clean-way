import jwt from "jsonwebtoken";

function checkAuth(req, res, next) {

    const token = req.header("x-auth-token");

    if (!token) {
        res.status(400).json([
            {
                message: "No permission"
            }
        ])
    } else {
        try {
            jwt.verify(token, "ACCESS_SECRET_KEY");
            next();
        } catch (error) {
            return res.status(400).json([
                {
                    message: "Unmatch token"
                }
            ]);
        }

    }
}

export default checkAuth