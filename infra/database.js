import { Client } from "pg";

// Runs one query on its own connection and closes the connection afterwards.
// The connection settings come from the POSTGRES_* environment variables.
export async function query(queryConfig) {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });

  await client.connect();
  try {
    return await client.query(queryConfig);
  } finally {
    await client.end();
  }
}
