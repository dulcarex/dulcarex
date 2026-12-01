# Dulcamara Rex — personal site and public media archive

## Local development

```bash
npm install
npx vercel@latest dev
```

Use the URL printed by Vercel. Do not use `vite` directly: the `/api/*` endpoints require Vercel's local server.

## Environment variables

Configure these in `.env.local` locally and in Vercel Project Settings → Environment Variables for deployment:

- `DATABASE_URL`: Neon pooled PostgreSQL connection string
- `SESSION_SECRET`: long random secret (`openssl rand -hex 32`)
- `ARCHIVE_PASSWORD`: owner-only password used to manage the archive
- `TMDB_READ_ACCESS_TOKEN`: TMDB API Read Access Token

Keep `.env.local` private and never commit it.

## Visibility and permissions

The archive is publicly viewable. Visitors can browse the collection, search TMDB, and view each entry's ratings and comments. Only the owner can sign in to add, edit, or delete entries. Public GET endpoints do not expose database credentials; all writes remain server-side and authenticated.

## Database

Run `database/schema.sql` in the Neon SQL Editor before starting the app.

## TMDB

This product uses the TMDB API but is not endorsed or certified by TMDB.
