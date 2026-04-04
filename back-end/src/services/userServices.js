import query, { getClient } from "../db.js";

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

    // 1. トランザクションのために専用のクライアントを確保
    const client = await getClient();

    try {
        // 2. トランザクション開始
        await client.query('BEGIN');

        // 3. usersテーブルへ挿入
        const { rows } = await client.query(
            `INSERT INTO users (email, password_hash)
             VALUES ($1, $2)
             RETURNING id, email`,
            [email, password]
        );
        const newUser = rows[0];

        // 4. statsテーブルへ初期レコード挿入（同じclientを使う！）
        await client.query(
            `INSERT INTO stats (user_id, last_violation_at)
             VALUES ($1, NOW())`,
            [newUser.id]
        );

        // 5. すべて成功したらコミット
        await client.query('COMMIT');

        return newUser;

    } catch (error) {
        // 6. どこかでエラーが起きたらロールバック（最初からなかったことにする）
        await client.query('ROLLBACK');
        throw error; // controller側でエラーハンドリングさせるために再スロー
    } finally {
        // 7. 成功・失敗に関わらず、必ずクライアントをプールに返却する（超重要）
        client.release();
    }
}