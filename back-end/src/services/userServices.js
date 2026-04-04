import query from "../db.js";

export async function getUser(userData) {
    const { email, password } = userData;
    const { rows } = await query(`
        SELECT id, email, password_hash
        FROM users
        WHERE email = $1`,
        [email]);

    return rows[0];
}

export async function createUser(userData) {
    const { email, password } = userData;
    const { rows } = await query(`
        INSERT INTO users (email, password_hash)
        VALUES ($1, $2)
        RETURNING id, email, password_hash`,
        [email, password]
    );

    return rows[0];
}