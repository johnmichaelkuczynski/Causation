import { randomUUID } from "node:crypto";
import { pool, verifyDatabase } from "../server/db";

async function main() {
  await verifyDatabase();
  console.log("PASS: Neon connection and all application tables/columns.");
  const client = await pool.connect();
  const marker = `database-verification-${randomUUID()}`;
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL statement_timeout = '10s'");
    const inserted = await client.query(
      "INSERT INTO chat_messages (message, response, model, session_key) VALUES ($1, $2, $3, $4) RETURNING id",
      [marker, "verification", "openai", marker],
    );
    const id = inserted.rows[0].id;
    const read = await client.query("SELECT message FROM chat_messages WHERE id = $1", [id]);
    if (read.rows[0]?.message !== marker) throw new Error("Read check failed");
    const updated = await client.query("UPDATE chat_messages SET response = $1 WHERE id = $2 RETURNING response", ["verified", id]);
    if (updated.rows[0]?.response !== "verified") throw new Error("Update check failed");
    const deleted = await client.query("DELETE FROM chat_messages WHERE id = $1 RETURNING id", [id]);
    if (deleted.rowCount !== 1) throw new Error("Delete check failed");
    console.log("PASS: INSERT, SELECT, UPDATE and DELETE in a rolled-back transaction.");
  } finally {
    await client.query("ROLLBACK");
    client.release();
  }
}

main().catch((error) => {
  const codes: Record<string, string> = {
    "28P01": "Database credentials were rejected.",
    "42P01": "A required table is missing. Apply the schema to the intended Neon database.",
    "42703": "A required column is missing. Apply the schema to the intended Neon database.",
    "42501": "Database role lacks required permissions.",
  };
  console.error(codes[error?.code] ?? "Database verification failed. Check the Neon connection URL, SSL settings and network access.");
  process.exitCode = 1;
}).finally(() => pool.end());
