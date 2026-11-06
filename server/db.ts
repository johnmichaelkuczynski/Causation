import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";
import { is, Table } from "drizzle-orm";
import { getTableConfig } from "drizzle-orm/pg-core";
import { databaseUrl } from "./database-config";

neonConfig.webSocketConstructor = ws;

export const pool = new Pool({
  connectionString: databaseUrl,
  connectionTimeoutMillis: 10000,
  idleTimeoutMillis: 30000,
  max: 10,
});
pool.on("error", () => console.error("An idle Neon database connection failed."));
export const db = drizzle({ client: pool, schema });

// Check the actual tables and columns, not just whether the server accepts SQL.
// No schema changes are performed at startup.
export async function verifyDatabase() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN READ ONLY");
    await client.query("SET LOCAL statement_timeout = '10s'");
    for (const table of Object.values(schema)) {
      if (!is(table, Table)) continue;
      const config = getTableConfig(table);
      const quote = (name: string) => `"${name.replaceAll('"', '""')}"`;
      await client.query(
        `SELECT ${config.columns.map(column => quote(column.name)).join(", ")} FROM ${quote(config.schema ?? "public")}.${quote(config.name)} LIMIT 0`,
      );
    }
    await client.query("COMMIT");
  } finally {
    await client.query("ROLLBACK").catch(() => {});
    client.release();
  }
}
