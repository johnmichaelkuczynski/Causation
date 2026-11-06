---
name: External Neon database
description: User's database ownership requirement and migration boundary.
---
Use the user's own Neon PostgreSQL database, not Replit's managed database.

**Why:** The user explicitly required the app to start using the Neon database they created.

**How to apply:** Keep database changes targeted to external Neon. Do not assume publishing migrates this database. Switching connections does not imply permission to delete or overwrite data or copy existing user records.
