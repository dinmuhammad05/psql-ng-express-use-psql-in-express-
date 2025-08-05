import { Pool } from "pg";

const pool = new Pool({
    connectionString: "postgres://postgres:53531@127.0.0.1/n23test",
});

const connectDb = async () => {
    try {
        await pool.connect();
        console.log("connecting to db");
    } catch (error) {
        console.log("error on connecting to DB", error.message);
    }
};

export { pool, connectDb};