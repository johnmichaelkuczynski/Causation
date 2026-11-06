# Coolify deployment

## Required settings before the first start

- Node.js: 22.
- Install command: `npm ci --include=dev`
- Build command: `npm run build`
- Start command: `npm run start`
- Application/internal port: `5000`
- Health check: HTTP GET `/healthz`, port `5000`
- Allow at least 60 seconds for startup and initial database connection.

Keep development dependencies installed for this version: the production bundle
currently imports Vite and its plugins through the shared server utilities.
Do not run `npm prune --omit=dev`.

## Runtime environment

Set these securely in Coolify before starting:

- `NODE_ENV=production`
- `PORT=5000`
- `DATABASE_URL`: the **full Neon PostgreSQL connection string**, including
  username, password, host, database name, and `sslmode=require`. Prefer the
  pooled connection URL from Neon. A password alone is not a connection string.
- `SESSION_SECRET`: a long random secret.

Production reads **DATABASE_URL**, not NEON_DATABASE_URL. Replit development
uses its separately saved Neon secret because Replit manages DATABASE_URL there.
Do not copy Replit's managed DATABASE_URL into Coolify.

Secrets must be entered separately in Coolify; they are not part of the Git
repository. Do not put real credentials in this file or commit an `.env` file.

## Database

The selected Neon database already has the application's schema. Do **not**
create a different database for this transfer. Starting the app checks that every
application table and column exists, without modifying the schema.

To verify database permissions before launch:

```sh
NODE_ENV=production npm run db:verify
```

This checks all mapped tables and columns and exercises insert, read, update,
and delete inside a rolled-back transaction. It does not migrate old records.
PostgreSQL sequence counters may advance during the test.

For future intentional schema changes only, after reviewing the changes and
backing up the database:

```sh
NODE_ENV=production npm run db:push
```

Do not add schema pushes to every startup or build.

## Other features

Database connectivity does not validate external AI services. Supply the keys
for the providers you use: OPENAI_API_KEY, ANTHROPIC_API_KEY, DEEPSEEK_API_KEY,
PERPLEXITY_API_KEY; Azure audio uses AZURE_SPEECH_KEY and AZURE_SPEECH_ENDPOINT.
Speech transcription uses ASSEMBLYAI_API_KEY or GLADIA_API_KEY.
Payments require PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET.

Generated audio files are currently local files. Preserve their directory with
persistent storage if those files must survive replacement of the application.

## Existing public-launch risks

The current app auto-logs visitors into an administrator account and exposes
an unprotected administrator-reset route. Fix these before a public launch.
Express login sessions are currently in memory and will be lost at restart;
multiple replicas do not share them. These behaviors predate the database change.

## Verification boundary

The compiled production server was tested locally with only DATABASE_URL,
SESSION_SECRET, NODE_ENV and PORT as application configuration. Database CRUD,
schema checks, health, the homepage, compiled JavaScript, and database-backed
read endpoints passed. This does not test the remote Coolify host's network,
TLS proxy, external AI providers, payments, or every user journey.
