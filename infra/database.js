import { Pool } from "pg";

const { DATABASE_URL, POSTGRES_SSL } = process.env;

const pool = new Pool({
  ...(DATABASE_URL
    ? { connectionString: DATABASE_URL }
    : {
        host: process.env.POSTGRES_HOST,
        port: process.env.POSTGRES_PORT,
        user: process.env.POSTGRES_USER,
        password: process.env.POSTGRES_PASSWORD,
        database: process.env.POSTGRES_DB,
      }),
  ssl: DATABASE_URL || POSTGRES_SSL === "true" ? true : false,
});

export function query(text, values) {
  return pool.query(text, values);
}
