import query from "../db.js";

export async function getUser(userData) {
    const { email, password } = userData;
    const { rows } = await query(`
        SELECT id, email, password_hash
        FROM users
        WHERE email = $1`,
        [email]);

    return rows;
}