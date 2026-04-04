import 'dotenv/config';
import { Pool } from 'pg';

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
});

pool.on('error', (err) => {
    console.error('Unexpected error on idle client', err);
});

const query = async (text, params) => await pool.query(text, params);

// ★ トランザクションなどで「コネクションを保持」したい時用
const getClient = async () => await pool.connect();

export { getClient };
export default query;