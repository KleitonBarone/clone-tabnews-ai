import { query } from "../../../../infra/database.js";

// Reports the current time and the state of the database.
export async function GET() {
  const updatedAt = new Date().toISOString();

  const result = await query(`
    SELECT
      current_setting('server_version') AS version,
      current_setting('max_connections')::int AS max_connections,
      (
        SELECT count(*)::int
        FROM pg_stat_activity
        WHERE datname = current_database()
      ) AS opened_connections;
  `);

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: result.rows[0],
    },
  });
}
