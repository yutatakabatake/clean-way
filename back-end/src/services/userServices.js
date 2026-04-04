import query from "../db.js";

export async function getUser(userData) {
    const { email, id, password } = userData;
    const { rows } = await query(`
        SELECT id, email, password_hash
        FROM users
        WHERE id = $1`,
        [id]);

    return rows;
}