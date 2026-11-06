import { defineConfig } from "drizzle-kit";
import { databaseUrl } from "./server/database-config";

export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
});
