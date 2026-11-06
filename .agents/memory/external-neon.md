---
name: External Neon database
description: User's database ownership requirement and migration boundary.
---
Use the user's own Neon PostgreSQL database, not Replit's managed database.

**Why:** The user explicitly required the app to start using the Neon database they created.

**How to apply:** Keep database changes targeted to external Neon. Do not assume publishing migrates this database. Switching connections does not imply permission to delete or overwrite data or copy existing user records.

The user is moving this app to Coolify and requires it to work before transfer, without relying on adjustments after deployment.

**Why:** The user explicitly stated there will be no tweaking on Coolify.

**How to apply:** Verify the compiled production server independently of Replit-specific environment variables and document all settings required before the first Coolify start. Never claim the remote Coolify deployment is verified solely from local tests.

Production must use the name DATABASE_URL for the full Neon connection string.

**Why:** The user explicitly required DATABASE_URL, not NEON_DATABASE_URL, for Coolify.

**How to apply:** Do not rename the production variable. Replit's managed development DATABASE_URL must not accidentally redirect Neon tests to the old database.
