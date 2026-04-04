import query, { getClient } from "../db.js";

export async function getUserStats(userId) {
    const { rows } = await query(`
        SELECT id,
               user_id,
               last_violation_at,
               craving_count,
               resisted_count
        FROM stats
        WHERE user_id = $1`,
        [userId]);

    return rows[0];
}