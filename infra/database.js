import { Client } from "pg";

// Runs one query on its own connection and closes the connection afterwards.
export async function query(queryConfig) {
  const client = new Client(connectionConfig(process.env));

  await client.connect();
  try {
    return await client.query(queryConfig);
  } finally {
    await client.end();
  }
}

// Builds the connection settings from the environment. A valid DATABASE_URL
// (postgres:// or postgresql://) takes precedence over the POSTGRES_*
// variables. With DATABASE_URL, SSL is on and verifies the server certificate
// unless the URL's sslmode says otherwise, for example ?sslmode=disable.
export function connectionConfig(env) {
  if (isPostgresUrl(env.DATABASE_URL)) {
    return { connectionString: env.DATABASE_URL, ssl: true };
  }

  if (env.DATABASE_URL) {
    console.warn(
      "DATABASE_URL is not a valid postgres:// URL; using the POSTGRES_* variables.",
    );
  }

  return {
    host: env.POSTGRES_HOST,
    port: env.POSTGRES_PORT,
    user: env.POSTGRES_USER,
    password: env.POSTGRES_PASSWORD,
    database: env.POSTGRES_DB,
  };
}

function isPostgresUrl(value) {
  const protocol = URL.parse(value ?? "")?.protocol;
  return protocol === "postgres:" || protocol === "postgresql:";
}
