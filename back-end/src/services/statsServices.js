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

export async function addCravingCount(userId) {
    const { rows } = await query(`
        UPDATE stats
        SET craving_count = craving_count + 1
        WHERE user_id = $1
        RETURNING id, user_id, last_violation_at, craving_count, resisted_count`,
        [userId]);

    return rows[0];
}

export async function addResistedCount(userId) {
    const { rows } = await query(`
        UPDATE stats
        SET resisted_count = resisted_count + 1
        WHERE user_id = $1
        RETURNING id, user_id, last_violation_at, craving_count, resisted_count`,
        [userId]);

    return rows[0];
}

export async function resetRecord(userId) {
    const { rows } = await query(`
        UPDATE stats
        SET last_violation_at = NOW()
        WHERE user_id = $1
        RETURNING id, user_id, last_violation_at, craving_count, resisted_count`,
        [userId]);

    return rows[0];
}