// Coolify uses DATABASE_URL. Replit owns that name in its development
// workspace, so only development may use the separately saved Neon secret.
export const databaseUrl = process.env.NODE_ENV === "production"
  ? process.env.DATABASE_URL
  : process.env.NEON_DATABASE_URL || process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL must contain the full PostgreSQL connection string.");
}
